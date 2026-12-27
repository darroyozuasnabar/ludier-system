"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRight, MessageCircle, Pause, Play, RefreshCw } from "lucide-react";
import WhatsAppLink from "@/components/public/WhatsAppLink";
import Escena3D, { type Medidas, type Vista } from "./Escena3D";

const ETAPAS = ["Trazo", "Columnas", "Pórticos", "Cubierta", "Cerramientos"];
const VISTAS: { id: Vista; nombre: string }[] = [
  { id: "exterior", nombre: "Exterior" },
  { id: "interior", nombre: "Por dentro" },
  { id: "planta", nombre: "Desde arriba" },
];
const limitar = (v: number) => Math.min(1, Math.max(0, v));

const foco = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400";
const boton = `min-h-10 rounded-sm px-3 text-sm font-semibold text-white aria-pressed:bg-white aria-pressed:text-black ${foco}`;
const barra = "pointer-events-auto flex gap-1 rounded-sm bg-black/60 p-1 backdrop-blur";

export default function ConstructorNave() {
  const [medidas, setMedidas] = useState<Medidas>({ ancho: 20, largo: 40, altura: 7 });
  const [alcance, setAlcance] = useState("Nave nueva");
  const [distrito, setDistrito] = useState("");
  const [vista, setVista] = useState<Vista>("exterior");
  const [atardecer, setAtardecer] = useState(false);
  const [estructura, setEstructura] = useState(false);
  const [meta, setMeta] = useState(4);
  const [t, setT] = useState(0);
  const [reinicio, setReinicio] = useState({ desde: 0, id: 0 });
  const [animando, setAnimando] = useState(true);

  // En celular el 3D se carga solo si el usuario lo pide: consume mucho procesador.
  const [ver3D, setVer3D] = useState(false);
  useEffect(() => {
    if (window.matchMedia("(min-width: 1024px)").matches) setVer3D(true);
  }, []);

  const irAEtapa = (i: number) => {
    setVer3D(true);
    setMeta(i);
    setReinicio((r) => ({ desde: Math.max(0, i - 1), id: r.id + 1 }));
    setAnimando(true);
    // Para ver la estructura mientras se arma, se vuelve a la vista exterior.
    if (i < 4) setVista("exterior");
  };
  const armarDeNuevo = () => {
    setMeta(4);
    setVista("exterior");
    setReinicio((r) => ({ desde: 0, id: r.id + 1 }));
    setAnimando(true);
  };
  const cambiar = (clave: keyof Medidas, valor: number) => {
    setMedidas((m) => ({ ...m, [clave]: valor }));
    setMeta(4);
  };

  const area = medidas.ancho * medidas.largo;
  const mensaje = [
    "Hola LUDIER, quiero cotizar una nave industrial.",
    `Alcance: ${alcance}`,
    `Ancho: ${medidas.ancho} m | Largo: ${medidas.largo} m | Altura libre: ${medidas.altura} m`,
    `Área aproximada: ${area} m²`,
    distrito.trim() && `Distrito: ${distrito.trim()}`,
  ].filter(Boolean).join("\n");
  const etapaActual = Math.ceil(t - 0.001);

  const controles: { clave: keyof Medidas; nombre: string; min: number; max: number; step: number }[] = [
    { clave: "ancho", nombre: "Ancho", min: 10, max: 40, step: 1 },
    { clave: "largo", nombre: "Largo", min: 15, max: 80, step: 5 },
    { clave: "altura", nombre: "Altura libre", min: 4, max: 12, step: 0.5 },
  ];

  return (
    <section id="cotizar-nave" aria-labelledby="titulo-armador" className="scroll-mt-24 overflow-hidden rounded-sm bg-white text-[#202328]">
      <div className="grid lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="relative flex min-w-0 flex-col">
          <div className="relative min-h-[420px] flex-1 sm:min-h-[560px]">
            {ver3D ? (
              <>
              <Escena3D medidas={medidas} meta={meta} reinicio={reinicio} vista={vista} atardecer={atardecer} estructura={estructura} animando={animando} onAvance={setT} />
              <div className="pointer-events-none absolute inset-x-2 top-2 flex flex-wrap justify-between gap-2">
                <div className={barra} role="group" aria-label="Punto de vista">
                  {VISTAS.map((v) => <button key={v.id} type="button" className={boton} aria-pressed={vista === v.id} onClick={() => setVista(v.id)}>{v.nombre}</button>)}
                </div>
                <div className={barra}>
                  <button type="button" className={boton} aria-pressed={estructura} onClick={() => setEstructura(!estructura)}>Ver estructura</button>
                  <button type="button" className={boton} onClick={() => setAtardecer(!atardecer)}>{atardecer ? "De día" : "Atardecer"}</button>
                </div>
              </div>
              <div className="pointer-events-none absolute bottom-2 left-2 right-2 flex items-end justify-between gap-2">
                <p className="rounded-sm bg-black/60 px-2 py-1 text-xs text-white">Arrastra para girar · Modelo referencial, no es un diseño estructural</p>
                <div className={barra}>
                  <button type="button" className={boton} onClick={() => setAnimando(!animando)} aria-label={animando ? "Pausar animación" : "Reproducir animación"}>{animando ? <Pause aria-hidden size={18} /> : <Play aria-hidden size={18} />}</button>
                  <button type="button" className={boton} onClick={armarDeNuevo} aria-label="Armar de nuevo"><RefreshCw aria-hidden size={18} /></button>
                </div>
              </div>
              </>
            ) : (
              <>
                <Image src="/img/navesIndustriales.jpg" alt="Estructura metálica de nave industrial" fill sizes="(min-width: 1024px) 1px, 100vw" className="object-cover lg:hidden" priority />
                <div className="absolute inset-0 grid place-items-center bg-black/40 lg:hidden">
                  <button type="button" onClick={() => setVer3D(true)} className={`min-h-12 rounded-sm bg-white px-5 text-sm font-semibold text-black ${foco}`}>
                    Ver modelo 3D
                  </button>
                </div>
              </>
            )}
          </div>

          <ol className="grid grid-cols-5 border-t border-gray-200">
            {ETAPAS.map((nombre, i) => (
              <li key={nombre}>
                <button type="button" onClick={() => irAEtapa(i)} aria-current={etapaActual === i ? "step" : undefined}
                  className={`relative min-h-14 w-full px-0 text-[10px] font-semibold tracking-tight text-gray-500 hover:text-black aria-[current=step]:text-black sm:text-sm sm:tracking-normal ${foco}`}>
                  <span aria-hidden className="absolute left-0 top-0 h-[3px] bg-[#ff6128]" style={{ width: `${i === 0 ? 100 : limitar(t - (i - 1)) * 100}%` }} />
                  {nombre}
                </button>
              </li>
            ))}
          </ol>
        </div>

        <form action="/contacto" className="flex flex-col gap-5 border-t border-gray-200 p-6 lg:border-l lg:border-t-0">
          <h2 id="titulo-armador" className="text-xl font-semibold" style={{ fontFamily: "var(--font-display, Oswald, sans-serif)" }}>Arma tu nave industrial</h2>
          <input type="hidden" name="servicio" value="Naves industriales" />
          <input type="hidden" name="from" value="ficha-naves-industriales" />

          {controles.map((c) => (
            <label key={c.clave} className="block">
              <span className="flex justify-between text-sm text-gray-600">
                {c.nombre}
                <strong className="text-[#202328]">{medidas[c.clave]} m</strong>
              </span>
              <input type="range" name={c.clave} min={c.min} max={c.max} step={c.step} value={medidas[c.clave]}
                onChange={(e) => cambiar(c.clave, Number(e.target.value))}
                className={`mt-1 h-8 w-full accent-[#ff6128] ${foco}`} />
            </label>
          ))}

          <div className="grid grid-cols-2 gap-3 text-sm">
            <label className="block text-gray-600">Alcance
              <select name="proyecto" value={alcance} onChange={(e) => setAlcance(e.target.value)} className={`mt-1 min-h-11 w-full rounded-sm border border-gray-300 bg-white px-2 ${foco}`}>
                <option value="Nave nueva">Nave nueva</option>
                <option value="Ampliación de nave existente">Ampliación</option>
              </select>
            </label>
            <label className="block text-gray-600">Distrito
              <input name="distrito" value={distrito} onChange={(e) => setDistrito(e.target.value)} placeholder="Ej. Lurín" maxLength={40} className={`mt-1 min-h-11 w-full rounded-sm border border-gray-300 bg-white px-2 placeholder:text-gray-500 ${foco}`} />
            </label>
          </div>

          <p className="border-y border-gray-200 py-3 text-sm text-gray-600">
            {alcance === "Nave nueva" ? "Área en planta" : "Área a ampliar"}
            <span className="block text-2xl font-semibold">{area} m²</span>
          </p>

          <div className="grid gap-3">
            <WhatsAppLink href={`https://wa.me/51965391256?text=${encodeURIComponent(mensaje)}`}
              location="cotizador_nave" page="naves-industriales"
              className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-sm bg-[#ff6128] px-4 font-semibold text-black transition-colors hover:bg-[#ff7d4d] ${foco}`}>
              <MessageCircle aria-hidden size={18} /> Enviar por WhatsApp
            </WhatsAppLink>
            <button type="submit" className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-sm border border-gray-300 px-4 font-semibold hover:bg-gray-100 ${foco}`}>
              Ir al formulario <ArrowRight aria-hidden size={18} />
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}