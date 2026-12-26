"use client";

import { type ReactNode, useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, MessageCircle, Pause, Play, RefreshCw, RotateCcw, RotateCw } from "lucide-react";

type P3 = [number, number, number];
type Medidas = { ancho: number; largo: number; altura: number };

const VW = 900;
const VH = 560;
const INCLINACION = 0.42; // ángulo de la cámara (rad)
const PENDIENTE = 0.15; // pendiente del techo del esquema
const ETAPAS = ["Trazo", "Columnas", "Pórticos", "Cubierta", "Cerramientos"];

const limitar = (v: number) => Math.min(1, Math.max(0, v));
const mezclar = (a: P3, b: P3, k: number): P3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const r1 = (n: number) => Math.round(n * 10) / 10;

function girar([x, y, z]: P3, angulo: number) {
  const gx = x * Math.cos(angulo) - z * Math.sin(angulo);
  const gz = x * Math.sin(angulo) + z * Math.cos(angulo);
  return {
    x: gx,
    y: y * Math.cos(INCLINACION) + gz * Math.sin(INCLINACION),
    fondo: gz * Math.cos(INCLINACION) - y * Math.sin(INCLINACION),
  };
}

// Encuadre válido para cualquier ángulo: la nave no "salta" de tamaño al girar.
function encuadrar({ ancho, largo, altura }: Medidas) {
  const a = ancho / 2;
  const l = largo / 2;
  const cumbrera = altura + a * PENDIENTE;
  const puntos: P3[] = [
    [-a, 0, -l - 10], [a, 0, -l - 10], [-a, 0, l], [a, 0, l],
    [-a, altura, -l], [a, altura, -l], [-a, altura, l], [a, altura, l],
    [0, cumbrera, -l], [0, cumbrera, l],
  ];
  const distancia = Math.hypot(a, l) * 4.5;
  let maxX = 1, minY = 0, maxY = 1;
  for (let g = 0; g < 24; g++) {
    for (const p of puntos) {
      const q = girar(p, (g * Math.PI) / 12);
      const f = distancia / (distancia + q.fondo);
      maxX = Math.max(maxX, Math.abs(q.x * f));
      minY = Math.min(minY, q.y * f);
      maxY = Math.max(maxY, q.y * f);
    }
  }
  const escala = Math.min((VW * 0.47) / maxX, (VH * 0.86) / (maxY - minY));
  return { distancia, escala, centroY: VH / 2 + ((maxY + minY) / 2) * escala };
}

function dibujar(medidas: Medidas, angulo: number, t: number, zoomCotas: number) {
  const { ancho, largo, altura } = medidas;
  const { distancia, escala, centroY } = encuadrar(medidas);
  const a = ancho / 2;
  const l = largo / 2;
  const cumbrera = altura + a * PENDIENTE;
  const tramos = Math.max(2, Math.round(largo / 6));
  const z = (i: number) => -l + (largo * i) / tramos;

  const ver = (p: P3) => {
    const q = girar(p, angulo);
    const f = distancia / (distancia + q.fondo);
    return { x: r1(VW / 2 + q.x * f * escala), y: r1(centroY - q.y * f * escala), fondo: q.fondo };
  };

  // Avance de cada pieza dentro de su etapa, escalonado de adelante hacia atrás.
  const avance = (etapa: number, orden: number) => limitar(limitar(t - (etapa - 1)) * 1.6 - orden * 0.6);

  const piezas: { fondo: number; nodo: ReactNode }[] = [];
  const chispas: ReactNode[] = [];

  const barra = (clave: string, desde: P3, hasta: P3, k: number, grosor: number, color = "#e8ebef") => {
    if (k <= 0) return;
    const fin = mezclar(desde, hasta, k);
    const p = ver(desde);
    const q = ver(fin);
    const soldando = k < 1;
    piezas.push({
      fondo: (p.fondo + q.fondo) / 2,
      nodo: <line key={clave} x1={p.x} y1={p.y} x2={q.x} y2={q.y} stroke={soldando ? "#ff6128" : color} strokeWidth={grosor} strokeLinecap="round" />,
    });
    if (soldando) chispas.push(<circle key={clave} cx={q.x} cy={q.y} r={7} fill="url(#chispa)" />);
  };

  const cara = (clave: string, puntos: P3[], color: string, opacidad: number) => {
    if (opacidad <= 0) return;
    const v = puntos.map(ver);
    piezas.push({
      fondo: v.reduce((s, p) => s + p.fondo, 0) / v.length,
      nodo: <polygon key={clave} points={v.map((p) => `${p.x},${p.y}`).join(" ")} fill={color} fillOpacity={r1(opacidad * 10) / 10} stroke={color} strokeOpacity={opacidad * 0.8} strokeWidth={0.8} strokeLinejoin="round" />,
    });
  };

  for (let i = 0; i <= tramos; i++) {
    const o = i / tramos;
    for (const x of [-a, a]) barra(`col${i}${x}`, [x, 0, z(i)], [x, altura, z(i)], avance(1, o), 3.4);
    for (const x of [-a, a]) barra(`vig${i}${x}`, [x, altura, z(i)], [0, cumbrera, z(i)], avance(2, o), 3.4);
    barra(`ten${i}`, [-a, altura, z(i)], [a, altura, z(i)], avance(2, o), 1, "#8d96a0");
  }

  for (let i = 0; i < tramos; i++) {
    const o = i / tramos;
    for (const x of [-a, a]) barra(`ale${i}${x}`, [x, altura, z(i)], [x, altura, z(i + 1)], avance(2, o), 2);
    barra(`cum${i}`, [0, cumbrera, z(i)], [0, cumbrera, z(i + 1)], avance(2, o), 2);

    // Arriostres en los tramos extremos.
    if (i === 0 || i === tramos - 1) {
      for (const x of [-a, a]) {
        barra(`x1${i}${x}`, [x, 0, z(i)], [x, altura, z(i + 1)], avance(2, o), 1, "#ff9a70");
        barra(`x2${i}${x}`, [x, altura, z(i)], [x, 0, z(i + 1)], avance(2, o), 1, "#ff9a70");
      }
    }

    for (const lado of [-1, 1]) {
      for (const k of [0.33, 0.66]) {
        const desde = mezclar([lado * a, altura, z(i)], [0, cumbrera, z(i)], k);
        const hasta: P3 = [desde[0], desde[1], z(i + 1)];
        barra(`cor${i}${lado}${k}`, desde, hasta, avance(3, o), 0.9, "#aab2bc");
      }
      cara(`tec${i}${lado}`, [[lado * a, altura, z(i)], [0, cumbrera, z(i)], [0, cumbrera, z(i + 1)], [lado * a, altura, z(i + 1)]], "#ff6128", avance(3, o) * 0.42);

      const h = altura * avance(4, o);
      if (h > 0) cara(`mur${i}${lado}`, [[lado * a, 0, z(i)], [lado * a, h, z(i)], [lado * a, h, z(i + 1)], [lado * a, 0, z(i + 1)]], "#8fa3b8", 0.24);
    }
  }

  // Tímpanos: el frontal deja libre el vano del portón.
  const k = avance(4, 0.5);
  if (k > 0) {
    const vano = Math.min(5, ancho * 0.35) / 2;
    const alto = Math.min(4.5, altura * 0.75);
    cara("atras", [[-a, 0, l], [a, 0, l], [a, altura * k, l], [0, cumbrera * k, l], [-a, altura * k, l]], "#8fa3b8", 0.3);
    cara("frente", [[-a, 0, -l], [-vano, 0, -l], [-vano, alto * k, -l], [vano, alto * k, -l], [vano, 0, -l], [a, 0, -l], [a, altura * k, -l], [0, cumbrera * k, -l], [-a, altura * k, -l]], "#8fa3b8", 0.3);
  }

  // Camión y persona como referencia de escala.
  const caja = (clave: string, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, color: string) => {
    const caras: P3[][] = [
      [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]],
      [[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]],
      [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]],
      [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]],
      [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]],
    ];
    caras.forEach((c, i) => cara(`${clave}${i}`, c, color, 0.55));
  };
  caja("carga", -1.25, 1.25, 1, 3.4, -l - 7.5, -l - 3, "#c7cbd1");
  caja("cabina", -1.2, 1.2, 0.6, 2.6, -l - 9.6, -l - 7.8, "#ff6128");
  const xp = Math.min(a - 1, 3.5);
  barra("persona", [xp, 0, -l - 3], [xp, 1.45, -l - 3], 1, 3, "#ffd2bf");
  const cabeza = ver([xp, 1.75, -l - 3]);
  piezas.push({ fondo: cabeza.fondo, nodo: <circle key="cabeza" cx={cabeza.x} cy={cabeza.y} r={r1(Math.max(2, 0.22 * escala))} fill="#ffd2bf" /> });

  piezas.sort((p, q) => q.fondo - p.fondo);

  // Suelo, huella y cotas.
  const linea = (clave: string, desde: P3, hasta: P3, color: string, extra?: object) => {
    const p = ver(desde);
    const q = ver(hasta);
    return <line key={clave} x1={p.x} y1={p.y} x2={q.x} y2={q.y} stroke={color} {...extra} />;
  };
  const suelo: ReactNode[] = [];
  const gx = Math.ceil((a + 5) / 5) * 5;
  const gz = Math.ceil((l + 10) / 5) * 5;
  for (let x = -gx; x <= gx; x += 5) suelo.push(linea(`gx${x}`, [x, 0, -gz], [x, 0, gz], "#ffffff", { strokeOpacity: 0.07 }));
  for (let v = -gz; v <= gz; v += 5) suelo.push(linea(`gz${v}`, [-gx, 0, v], [gx, 0, v], "#ffffff", { strokeOpacity: 0.07 }));
  const esquinas: P3[] = [[-a, 0, -l], [a, 0, -l], [a, 0, l], [-a, 0, l]];
  esquinas.forEach((p, i) => suelo.push(linea(`h${i}`, p, esquinas[(i + 1) % 4], "#ff6128", { strokeDasharray: "7 5", strokeWidth: 1.5 })));

  const cota = (clave: string, punto: P3, texto: string) => {
    const p = ver(punto);
    return (
      <g key={clave} transform={`translate(${p.x} ${p.y}) scale(${zoomCotas})`}>
        <rect x={-31} y={-12} width={62} height={24} rx={3} fill="#0f1215" stroke="#ff6128" strokeOpacity={0.7} />
        <text textAnchor="middle" y={4.5} fill="#fff" fontSize={13} fontFamily="ui-monospace, monospace" fontWeight={700}>{texto}</text>
      </g>
    );
  };
  // Las cotas se colocan en los lados más cercanos a la cámara.
  const xc = ver([a, 0, 0]).fondo < ver([-a, 0, 0]).fondo ? a : -a;
  const zc = ver([0, 0, l]).fondo < ver([0, 0, -l]).fondo ? l : -l;
  const cotas = [
    cota("ca", [0, 0, zc * 1.04 + Math.sign(zc)], `${ancho} m`),
    cota("cl", [xc * 1.04 + Math.sign(xc) * 1.5, 0, 0], `${largo} m`),
    cota("ch", [xc, altura / 2, -zc], `${altura} m`),
  ];

  return (
    <>
      {suelo}
      {piezas.map((p) => p.nodo)}
      {chispas}
      {cotas}
    </>
  );
}

const foco = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400";
const boton = `grid size-11 place-items-center rounded-sm border border-white/20 bg-black/50 text-white transition-colors hover:border-[#ff6128] ${foco}`;

export default function ConstructorNave() {
  const [medidas, setMedidas] = useState<Medidas>({ ancho: 20, largo: 40, altura: 7 });
  const [alcance, setAlcance] = useState("Nave nueva");
  const [distrito, setDistrito] = useState("");
  const [vista, setVista] = useState({ t: 0, angulo: 0.65 });
  const [meta, setMeta] = useState(4);
  const [animando, setAnimando] = useState(true);
  const [visible, setVisible] = useState(false);
  const [zoomCotas, setZoomCotas] = useState(1);
  const escena = useRef<HTMLDivElement>(null);
  const arrastre = useRef<number | null>(null);
  const sinMovimiento = useRef(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      sinMovimiento.current = true;
      setAnimando(false);
      setVista((v) => ({ ...v, t: 4 }));
    }
    const el = escena.current;
    if (!el) return;
    // En pantallas angostas las cotas se agrandan para que se puedan leer.
    const tamano = new ResizeObserver(([e]) => setZoomCotas(e.contentRect.width < 520 ? 1.8 : 1));
    tamano.observe(el);
    const observador = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.2 });
    observador.observe(el);
    return () => {
      observador.disconnect();
      tamano.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!visible || !animando) return;
    let cuadro = 0;
    let antes = performance.now();
    const paso = (ahora: number) => {
      const dt = Math.min(0.05, (ahora - antes) / 1000);
      antes = ahora;
      setVista((v) => ({
        t: Math.min(meta, v.t + dt * 0.7),
        angulo: arrastre.current === null ? v.angulo + dt * 0.09 : v.angulo,
      }));
      cuadro = requestAnimationFrame(paso);
    };
    cuadro = requestAnimationFrame(paso);
    return () => cancelAnimationFrame(cuadro);
  }, [visible, animando, meta]);

  const irAEtapa = (i: number) => {
    setMeta(i);
    const quieto = sinMovimiento.current;
    setVista((v) => ({ ...v, t: quieto ? i : Math.max(0, i - 1) }));
    if (!quieto) setAnimando(true);
  };
  const rotar = (d: number) => setVista((v) => ({ ...v, angulo: v.angulo + d }));
  const cambiar = (clave: keyof Medidas, valor: number) => {
    setMedidas((m) => ({ ...m, [clave]: valor }));
    setMeta(4);
    setVista((v) => ({ ...v, t: 4 }));
  };

  const dibujo = useMemo(() => dibujar(medidas, vista.angulo, vista.t, zoomCotas), [medidas, vista, zoomCotas]);
  const area = medidas.ancho * medidas.largo;
  const mensaje = [
    "Hola LUDIER, quiero cotizar una nave industrial.",
    `Alcance: ${alcance}`,
    `Ancho: ${medidas.ancho} m | Largo: ${medidas.largo} m | Altura libre: ${medidas.altura} m`,
    `Área aproximada: ${area} m²`,
    distrito.trim() && `Distrito: ${distrito.trim()}`,
  ].filter(Boolean).join("\n");
  const etapaActual = Math.ceil(vista.t - 0.001);

  const controles: { clave: keyof Medidas; nombre: string; min: number; max: number; step: number }[] = [
    { clave: "ancho", nombre: "Ancho", min: 10, max: 40, step: 1 },
    { clave: "largo", nombre: "Largo", min: 15, max: 80, step: 5 },
    { clave: "altura", nombre: "Altura libre", min: 4, max: 12, step: 0.5 },
  ];

  return (
    <section id="cotizar-nave" aria-labelledby="titulo-armador" className="scroll-mt-24 overflow-hidden rounded-lg border border-white/15 bg-[#0f1215] shadow-2xl shadow-black/50">
      <div className="grid lg:grid-cols-[minmax(0,1fr)_340px]">
        <div ref={escena} className="relative flex min-w-0 flex-col">
          <div className="relative flex-1 bg-[radial-gradient(ellipse_at_50%_60%,#2a323b_0%,#0f1215_70%)]">
            <svg
              viewBox={`0 0 ${VW} ${VH}`}
              role="img"
              aria-label={`Esquema 3D de una nave industrial de estructura metálica de ${medidas.ancho} por ${medidas.largo} metros y ${medidas.altura} metros de altura libre`}
              className="h-full min-h-[280px] w-full cursor-grab touch-pan-y select-none active:cursor-grabbing"
              onPointerDown={(e) => { arrastre.current = e.clientX; e.currentTarget.setPointerCapture(e.pointerId); }}
              onPointerMove={(e) => {
                if (arrastre.current === null) return;
                const d = e.clientX - arrastre.current;
                arrastre.current = e.clientX;
                rotar(d * 0.008);
              }}
              onPointerUp={() => { arrastre.current = null; }}
              onPointerCancel={() => { arrastre.current = null; }}
            >
              <defs>
                <radialGradient id="chispa">
                  <stop offset="0%" stopColor="#fff" />
                  <stop offset="35%" stopColor="#ffb08f" />
                  <stop offset="100%" stopColor="#ff6128" stopOpacity="0" />
                </radialGradient>
              </defs>
              {dibujo}
            </svg>

            <div className="absolute right-3 top-3 flex gap-2">
              <button type="button" className={boton} onClick={() => rotar(-0.4)} aria-label="Girar a la izquierda"><RotateCcw aria-hidden size={18} /></button>
              <button type="button" className={boton} onClick={() => rotar(0.4)} aria-label="Girar a la derecha"><RotateCw aria-hidden size={18} /></button>
              <button type="button" className={boton} onClick={() => setAnimando(!animando)} aria-label={animando ? "Pausar animación" : "Reproducir animación"}>
                {animando ? <Pause aria-hidden size={18} /> : <Play aria-hidden size={18} />}
              </button>
              <button type="button" className={boton} onClick={() => { setMeta(4); setVista((v) => ({ ...v, t: sinMovimiento.current ? 4 : 0 })); if (!sinMovimiento.current) setAnimando(true); }} aria-label="Armar de nuevo"><RefreshCw aria-hidden size={18} /></button>
            </div>
            <p className="pointer-events-none absolute bottom-2 left-3 right-3 text-xs text-gray-400">Arrastra para girar · Esquema referencial, no es un diseño estructural</p>
          </div>

          <ol className="grid grid-cols-5 border-t border-white/10">
            {ETAPAS.map((nombre, i) => (
              <li key={nombre}>
                <button type="button" onClick={() => irAEtapa(i)} aria-current={etapaActual === i ? "step" : undefined}
                  className={`relative min-h-14 w-full px-0 text-[10px] font-semibold tracking-tight text-gray-400 hover:text-white aria-[current=step]:text-white sm:text-sm sm:tracking-normal ${foco}`}>
                  <span aria-hidden className="absolute left-0 top-0 h-[3px] bg-[#ff6128]" style={{ width: `${i === 0 ? 100 : limitar(vista.t - (i - 1)) * 100}%` }} />
                  <span aria-hidden className="block font-mono text-[10px] text-orange-400">0{i + 1}</span>
                  {nombre}
                </button>
              </li>
            ))}
          </ol>
        </div>

        <form action="/contacto" className="flex flex-col gap-5 border-t border-white/10 bg-[#171b1f] p-6 lg:border-l lg:border-t-0">
          <h2 id="titulo-armador" className="text-2xl font-semibold uppercase tracking-tight" style={{ fontFamily: "var(--font-display, Oswald, sans-serif)" }}>Arma tu nave industrial</h2>
          <input type="hidden" name="servicio" value="Naves industriales" />
          <input type="hidden" name="from" value="ficha-naves-industriales" />

          {controles.map((c) => (
            <label key={c.clave} className="block">
              <span className="flex justify-between text-sm text-gray-300">
                {c.nombre}
                <strong className="font-mono text-white">{medidas[c.clave]} m</strong>
              </span>
              <input type="range" name={c.clave} min={c.min} max={c.max} step={c.step} value={medidas[c.clave]}
                onChange={(e) => cambiar(c.clave, Number(e.target.value))}
                className={`mt-1 h-8 w-full accent-[#ff6128] ${foco}`} />
            </label>
          ))}

          <div className="grid grid-cols-2 gap-3 text-sm">
            <label className="block text-gray-300">Alcance
              <select name="proyecto" value={alcance} onChange={(e) => setAlcance(e.target.value)} className={`mt-1 min-h-11 w-full rounded-sm border border-white/20 bg-[#0f1215] px-2 text-white ${foco}`}>
                <option value="Nave nueva">Nave nueva</option>
                <option value="Ampliación de nave existente">Ampliación</option>
              </select>
            </label>
            <label className="block text-gray-300">Distrito
              <input name="distrito" value={distrito} onChange={(e) => setDistrito(e.target.value)} placeholder="Ej. Lurín" maxLength={40} className={`mt-1 min-h-11 w-full rounded-sm border border-white/20 bg-[#0f1215] px-2 text-white placeholder:text-gray-500 ${foco}`} />
            </label>
          </div>

          <p className="border-y border-white/10 py-3 text-sm text-gray-300">
            {alcance === "Nave nueva" ? "Área en planta" : "Área a ampliar"}
            <span className="block font-mono text-4xl font-bold text-[#ff6128]">{area} m²</span>
          </p>

          <div className="grid gap-3">
            <a href={`https://wa.me/51965391256?text=${encodeURIComponent(mensaje)}`} target="_blank" rel="noopener noreferrer"
              className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-sm bg-[#ff6128] px-4 font-bold text-black transition-colors hover:bg-[#ff7d4d] ${foco}`}>
              <MessageCircle aria-hidden size={18} /> Enviar por WhatsApp
            </a>
            <button type="submit" className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-sm border border-white/25 px-4 font-semibold text-white hover:bg-white/10 ${foco}`}>
              Ir al formulario <ArrowRight aria-hidden size={18} />
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}