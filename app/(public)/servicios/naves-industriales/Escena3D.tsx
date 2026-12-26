"use client";

import { useEffect, useRef, useState } from "react";

export type Medidas = { ancho: number; largo: number; altura: number };
export type Vista = "exterior" | "interior" | "planta";
export type Escena = {
  medidas: Medidas;
  meta: number; // etapa a la que se quiere llegar (0 a 4)
  reinicio: { desde: number; id: number };
  vista: Vista;
  atardecer: boolean;
  estructura: boolean; // cerramientos translúcidos
  animando: boolean;
};

type Props = Escena & { onAvance: (t: number) => void };

const limitar = (v: number) => Math.min(1, Math.max(0, v));
const suave = (v: number) => v * v * (3 - 2 * v);

export default function Escena3D(props: Props) {
  const caja = useRef<HTMLDivElement>(null);
  const actual = useRef(props);
  const [error, setError] = useState(false);
  actual.current = props;

  useEffect(() => {
    const contenedor = caja.current;
    if (!contenedor) return;
    let cancelado = false;
    let limpiar = () => {};

    // Three.js se descarga aparte, así no retrasa la carga del texto de la página.
    // @ts-expect-error Three.js is resolved by the installed package at build time.
    import("three").then((THREE) => {
      if (cancelado) return;
      let renderer: any;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true });
      } catch {
        setError(true);
        return;
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      contenedor.appendChild(renderer.domElement);
      renderer.domElement.style.display = "block";

      const escena = new THREE.Scene();
      const camara = new THREE.PerspectiveCamera(38, 1, 0.5, 2000);

      // ───── Cielo ─────
      const cielo = (colores: string[]) => {
        const c = document.createElement("canvas");
        c.width = 4;
        c.height = 512;
        const g = c.getContext("2d")!;
        const d = g.createLinearGradient(0, 0, 0, 512);
        colores.forEach((color, i) => d.addColorStop(i / (colores.length - 1), color));
        g.fillStyle = d;
        g.fillRect(0, 0, 4, 512);
        const textura = new THREE.CanvasTexture(c);
        textura.colorSpace = THREE.SRGBColorSpace;
        return textura;
      };
      const cieloDia = cielo(["#3f78b5", "#8fb8da", "#dfe7ea", "#d8d2c4"]);
      const cieloTarde = cielo(["#17233f", "#4a4a72", "#d97f55", "#f2b27a"]);
      escena.fog = new THREE.Fog("#d8d2c4", 140, 520);

      const hemisferio = new THREE.HemisphereLight("#ffffff", "#8a7a66", 1);
      const sol = new THREE.DirectionalLight("#ffffff", 2.5);
      sol.castShadow = true;
      sol.shadow.mapSize.set(2048, 2048);
      sol.shadow.bias = -0.0004;
      sol.shadow.normalBias = 0.04;
      escena.add(hemisferio, sol);

      const material = (color: string, rugosidad = 0.7, metal = 0.1, extra: object = {}) =>
        new THREE.MeshStandardMaterial({ color, roughness: rugosidad, metalness: metal, ...extra });

      const acero = material("#3d4650", 0.45, 0.6);
      const galvanizado = material("#a9b1b8", 0.4, 0.7);
      const calaminaTecho = material("#b9c0c6", 0.38, 0.65, { side: THREE.DoubleSide });
      const calaminaMuro = material("#e7e3da", 0.6, 0.25, { side: THREE.DoubleSide });
      const franja = material("#d9541e", 0.55, 0.25, { side: THREE.DoubleSide });
      const portonMat = material("#3d4650", 0.5, 0.5, { side: THREE.DoubleSide });
      const concreto = material("#b5b1a8", 0.92, 0);
      const asfalto = material("#57585a", 0.96, 0);
      const tierra = material("#c2b39a", 1, 0);
      const amarillo = material("#e8b423", 0.7, 0);
      const blanco = material("#eceae4", 0.45, 0.2);
      const naranja = material("#e4571e", 0.45, 0.2);
      const negro = material("#1b1d20", 0.8, 0.1);
      const vidrio = material("#22384a", 0.1, 0.9);
      const carton = material("#b48a5a", 0.9, 0);
      const lampara = material("#fff4dc", 0.5, 0, { emissive: "#ffd79a", emissiveIntensity: 1 });
      const cerro = material("#9c8b74", 1, 0);
      const cladding = [calaminaTecho, calaminaMuro, franja, portonMat];

      const cubo = new THREE.BoxGeometry(1, 1, 1);
      const rueda = new THREE.CylinderGeometry(0.55, 0.55, 0.4, 20);
      rueda.rotateZ(Math.PI / 2);

      type Padre = { add: (obj: any) => unknown };
      type Mat = any;
      const bloque = (padre: Padre, mat: Mat, sx: number, sy: number, sz: number, x: number, y: number, z: number) => {
        const m = new THREE.Mesh(cubo, mat);
        m.scale.set(sx, sy, sz);
        m.position.set(x, y, z);
        m.castShadow = true;
        m.receiveShadow = true;
        padre.add(m);
        return m;
      };

      // Perfil H de 1 m, se estira según la pieza.
      const h = new THREE.Shape();
      [[-0.15, -0.17], [0.15, -0.17], [0.15, -0.12], [0.025, -0.12], [0.025, 0.12], [0.15, 0.12], [0.15, 0.17], [-0.15, 0.17], [-0.15, 0.12], [-0.025, 0.12], [-0.025, -0.12], [-0.15, -0.12]]
        .forEach(([x, y], i) => (i ? h.lineTo(x, y) : h.moveTo(x, y)));
      const perfil = new THREE.ExtrudeGeometry(h, { depth: 1, bevelEnabled: false });

      // Plancha con canales trapezoidales (calamina). Las ondas corren en el eje Y local.
      const plancha = (ancho: number, alto: number, relieve = 0.07) => {
        const paso = 0.6;
        const n = Math.max(1, Math.round(ancho / paso));
        const g = new THREE.PlaneGeometry(ancho, alto, n * 6, 1);
        const p = g.attributes.position;
        for (let i = 0; i < p.count; i++) {
          const fase = (((p.getX(i) + ancho / 2) / (ancho / n)) % 1 + 1) % 1;
          p.setZ(i, fase > 0.1 && fase < 0.45 ? relieve : 0);
        }
        const plana = g.toNonIndexed();
        g.dispose();
        plana.computeVertexNormals();
        return plana;
      };

      // ───── Entorno fijo ─────
      const suelo = new THREE.Mesh(new THREE.CircleGeometry(900, 64), tierra);
      suelo.rotation.x = -Math.PI / 2;
      suelo.position.y = -0.16;
      suelo.receiveShadow = true;
      escena.add(suelo);
      // Cerros de fondo.
      const cono = new THREE.ConeGeometry(1, 1, 7);
      for (let i = 0; i < 26; i++) {
        const a = (i / 26) * Math.PI * 2;
        const r = 400 + ((i * 47) % 90);
        const m = new THREE.Mesh(cono, cerro);
        const alto = 12 + ((i * 29) % 22);
        m.scale.set(70 + ((i * 17) % 50), alto, 70);
        m.position.set(Math.cos(a) * r, alto / 2 - 2, Math.sin(a) * r);
        m.rotation.y = i;
        escena.add(m);
      }

      // ───── Nave (se reconstruye al cambiar las medidas) ─────
      let nave = new THREE.Group();
      let piezas: { etapa: number; orden: number; aplicar: (k: number) => void }[] = [];
      let propias: { dispose: () => void }[] = [];
      let texturas: { dispose: () => void }[] = [];
      let focos: any[] = [];
      let cotas: any[] = [];

      const etiqueta = (texto: string, x: number, y: number, z: number) => {
        const c = document.createElement("canvas");
        c.width = 256;
        c.height = 96;
        const g = c.getContext("2d")!;
        g.fillStyle = "rgba(20,23,26,0.9)";
        g.fillRect(8, 12, 240, 72);
        g.fillStyle = "#fff";
        g.font = "600 42px system-ui, sans-serif";
        g.textAlign = "center";
        g.textBaseline = "middle";
        g.fillText(texto, 128, 50);
        const mapa = new THREE.CanvasTexture(c);
        mapa.colorSpace = THREE.SRGBColorSpace;
        const mat = new THREE.SpriteMaterial({ map: mapa, depthTest: false, toneMapped: false, fog: false, sizeAttenuation: false });
        texturas.push(mapa, mat);
        const s = new THREE.Sprite(mat);
        s.position.set(x, y, z);
        s.scale.set(0.095, 0.036, 1);
        s.renderOrder = 10;
        nave.add(s);
        cotas.push(s);
      };

      const construir = ({ ancho, largo, altura }: Medidas) => {
        escena.remove(nave);
        propias.forEach((g) => g.dispose());
        texturas.forEach((t) => t.dispose());
        focos.forEach((f) => f.dispose());
        nave = new THREE.Group();
        piezas = [];
        propias = [];
        texturas = [];
        focos = [];
        cotas = [];
        escena.add(nave);

        const a = ancho / 2;
        const l = largo / 2;
        const subida = a * 0.15;
        const cumbrera = altura + subida;
        const tramos = Math.max(2, Math.round(largo / 6));
        const paso = largo / tramos;
        const z = (i: number) => -l + paso * i;
        const faldon = Math.hypot(a, subida);
        const inclinacion = Math.atan2(subida, a);

        const registrar = (etapa: number, orden: number, aplicar: (k: number) => void) => piezas.push({ etapa, orden, aplicar });

        // Pieza de perfil H que crece desde un extremo hacia el otro.
        const viga = (desde: [number, number, number], hasta: [number, number, number], etapa: number, orden: number, grosor = 1) => {
          const m = new THREE.Mesh(perfil, acero);
          m.position.set(...desde);
          m.lookAt(new THREE.Vector3(...hasta));
          m.castShadow = true;
          m.receiveShadow = true;
          const len = new THREE.Vector3(...desde).distanceTo(new THREE.Vector3(...hasta));
          nave.add(m);
          registrar(etapa, orden, (k) => {
            m.visible = k > 0;
            m.scale.set(grosor, grosor, Math.max(0.001, len * k));
          });
        };

        // Panel que baja o sube hasta su sitio.
        const panel = (ancho_: number, alto: number, mat: Mat, etapa: number, orden: number, colocar: (g: any) => void, desdeY = 0) => {
          const geo = plancha(ancho_, alto);
          propias.push(geo);
          const m = new THREE.Mesh(geo, mat);
          m.castShadow = true;
          m.receiveShadow = true;
          const g = new THREE.Group();
          g.add(m);
          colocar(g);
          const y = g.position.y;
          nave.add(g);
          registrar(etapa, orden, (k) => {
            g.visible = k > 0;
            g.position.y = y + (1 - suave(k)) * desdeY;
          });
        };

        // Losa, patio y señalización.
        bloque(nave, concreto, ancho + 1.2, 0.3, largo + 1.2, 0, -0.1, 0);
        bloque(nave, asfalto, ancho + 16, 0.1, largo + 40, 0, -0.14, -8);
        for (const x of [-a - 3, a + 3]) bloque(nave, amarillo, 0.14, 0.02, largo + 24, x, -0.08, -6);
        for (let x = -a; x <= a; x += 3.2) bloque(nave, blanco, 0.1, 0.02, 4.5, x, -0.08, l + 6);

        // Columnas, pórticos y correas.
        for (let i = 0; i <= tramos; i++) {
          const o = i / tramos;
          for (const x of [-a, a]) {
            const placa = bloque(nave, galvanizado, 0.6, 0.06, 0.6, x, 0.08, z(i));
            registrar(1, o, (k) => (placa.visible = k > 0));
            viga([x, 0, z(i)], [x, altura, z(i)], 1, o, 1.15);
            viga([x, altura, z(i)], [0, cumbrera, z(i)], 2, o);
          }
        }
        for (let i = 0; i < tramos; i++) {
          const o = i / tramos;
          for (const x of [-a, a]) viga([x, altura, z(i)], [x, altura, z(i + 1)], 2, o, 0.7);
          viga([0, cumbrera, z(i)], [0, cumbrera, z(i + 1)], 2, o, 0.7);
          if (i === 0 || i === tramos - 1) {
            for (const x of [-a, a]) {
              viga([x, 0.2, z(i)], [x, altura, z(i + 1)], 2, o, 0.22);
              viga([x, altura, z(i)], [x, 0.2, z(i + 1)], 2, o, 0.22);
            }
          }
          for (const lado of [-1, 1]) {
            for (const k of [0.25, 0.5, 0.75]) {
              const x = lado * a * (1 - k);
              const y = altura + subida * k - 0.02;
              viga([x, y, z(i)], [x, y, z(i + 1)], 3, o, 0.35);
            }
            // Cubierta, con un lucernario por tramo alterno.
            const colocarTecho = (desde: number, hasta: number) => (g: {
              position: { set: (x: number, y: number, z: number) => void };
              rotation: { z: number };
              children: { rotation: { set: (x: number, y: number, z: number) => void } }[];
            }) => {
              const k = (desde + hasta) / 2;
              g.position.set(lado * a * (1 - k), altura + subida * k + 0.24, z(i) + paso / 2);
              g.rotation.z = -lado * inclinacion;
              g.children[0].rotation.set(-Math.PI / 2, 0, Math.PI / 2);
            };
            // El ancho local de la plancha va a lo largo de la nave; el alto, sobre la pendiente.
            panel(paso, faldon + 0.25, calaminaTecho, 3, o, colocarTecho(0, 1), 5);
            if (i % 2 === 1) {
              const luz = bloque(nave, vidrio, faldon * 0.5, 0.05, 1.1, lado * a * 0.5, altura + subida * 0.5 + 0.34, z(i) + paso / 2);
              luz.rotation.z = -lado * inclinacion;
              registrar(3, o + 0.2, (k) => (luz.visible = k >= 1));
            }
            // Muros laterales: zócalo, calamina y franja de color.
            const x = lado * (a + 0.22);
            const zocalo = bloque(nave, concreto, 0.3, 1.1, paso, lado * (a + 0.12), 0.55, z(i) + paso / 2);
            registrar(4, o, (k) => (zocalo.visible = k > 0));
            const girarMuro = (y: number) => (g: {
              position: { set: (x: number, y: number, z: number) => void };
              rotation: { y: number };
            }) => {
              g.position.set(x, y, z(i) + paso / 2);
              g.rotation.y = (lado * Math.PI) / 2;
            };
            panel(paso, altura - 1.8, calaminaMuro, 4, o, girarMuro(1.1 + (altura - 1.8) / 2), -altura);
            panel(paso, 0.7, franja, 4, o + 0.15, girarMuro(altura - 0.35), -altura);
          }
        }

        // Fachadas.
        const vano = Math.min(5.5, ancho * 0.4);
        const altoVano = Math.min(5, altura * 0.75);
        for (const [zf, frente] of [[-l - 0.22, true], [l + 0.22, false]] as const) {
          const tira = (x0: number, x1: number, y0: number) => {
            const w = x1 - x0;
            panel(w, altura - y0, calaminaMuro, 4, 0.5, (g) => {
              g.position.set((x0 + x1) / 2, y0 + (altura - y0) / 2, zf);
              g.rotation.y = frente ? Math.PI : 0;
            }, -altura);
          };
          if (frente) {
            tira(-a, -vano / 2, 0);
            tira(vano / 2, a, 0);
            tira(-vano / 2, vano / 2, altoVano);
            // Portón enrollable a medio abrir y marco.
            panel(altoVano * 0.3, vano, portonMat, 4, 0.8, (g) => {
              g.position.set(0, altoVano * 0.85, zf - 0.1);
              g.children[0].rotation.z = Math.PI / 2;
              g.children[0].rotation.y = Math.PI;
            }, 3);
            for (const x of [-vano / 2, vano / 2]) {
              const m = bloque(nave, naranja, 0.22, altoVano, 0.22, x, altoVano / 2, zf - 0.12);
              registrar(4, 0.7, (k) => (m.visible = k >= 1));
              const bolardo = bloque(nave, amarillo, 0.25, 1, 0.25, x * 1.2, 0.5, zf - 1);
              registrar(4, 0.7, (k) => (bolardo.visible = k >= 1));
            }
          } else {
            tira(-a, a, 0);
          }
          const tri = new THREE.Shape([new THREE.Vector2(-a, altura), new THREE.Vector2(a, altura), new THREE.Vector2(0, cumbrera + 0.15)]);
          const geo = new THREE.ShapeGeometry(tri);
          propias.push(geo);
          const t = new THREE.Mesh(geo, calaminaMuro);
          t.position.z = zf;
          t.castShadow = true;
          nave.add(t);
          registrar(4, 0.8, (k) => (t.visible = k >= 1));
        }
        const cumbre = bloque(nave, franja, 0.6, 0.14, largo + 0.3, 0, cumbrera + 0.33, 0);
        registrar(3, 1, (k) => (cumbre.visible = k >= 1));

        // Interior: racks, carga y luminarias.
        const interior = new THREE.Group();
        nave.add(interior);
        registrar(4, 0, (k) => (interior.visible = k > 0));
        const nivel = Math.min(1.7, (altura - 1) / 3);
        for (const x of [-a + 1.3, a - 1.3]) {
          for (let zr = -l + 3; zr <= l - 3; zr += 3) {
            for (const dz of [-1.4, 1.4]) for (const dx of [-0.5, 0.5]) bloque(interior, naranja, 0.08, nivel * 3, 0.08, x + dx, (nivel * 3) / 2, zr + dz);
            for (let n = 0; n < 3; n++) {
              bloque(interior, galvanizado, 1.1, 0.08, 2.8, x, nivel * n + 0.25, zr);
              for (const dz of [-0.65, 0.65]) if ((Math.round(zr) + n + (dz > 0 ? 1 : 0)) % 4) bloque(interior, carton, 0.9, nivel * 0.6, 1, x, nivel * n + 0.3 + nivel * 0.3, zr + dz);
            }
          }
        }
        for (const x of [-1.8, 1.8]) bloque(interior, amarillo, 0.1, 0.02, largo - 2, x, 0.07, 0);
        for (let i = 0; i < tramos; i++) {
          bloque(interior, lampara, 0.7, 0.15, 0.7, 0, altura - 0.2, z(i) + paso / 2);
        }
        for (const zf of [-l * 0.6, 0, l * 0.6]) {
          const p = new THREE.PointLight("#ffd9a0", 0, 28, 1.6);
          p.position.set(0, altura - 1, zf);
          interior.add(p);
          focos.push(p);
        }

        // Camión y personas con casco, como referencia de escala.
        const camion = new THREE.Group();
        camion.position.set(-a * 0.45, 0, -l - 7);
        nave.add(camion);
        bloque(camion, blanco, 2.5, 2.5, 4.8, 0, 2.55, 0.5);
        bloque(camion, naranja, 2.52, 0.35, 4.82, 0, 1.75, 0.5);
        bloque(camion, negro, 1.6, 0.3, 7.4, 0, 1.05, -0.4);
        bloque(camion, naranja, 2.4, 2.1, 1.8, 0, 2, -3.1);
        bloque(camion, vidrio, 2.2, 0.8, 0.05, 0, 2.55, -4.03);
        for (const x of [-1.21, 1.21]) bloque(camion, vidrio, 0.05, 0.75, 0.9, x, 2.55, -3.4);
        for (const x of [-1.15, 1.15]) for (const zr of [-3.1, 0.8, 2.1]) {
          const r = new THREE.Mesh(rueda, negro);
          r.position.set(x, 0.55, zr);
          r.castShadow = true;
          camion.add(r);
        }
        for (const [x, zp] of [[vano / 2 + 1, -l - 2.5], [vano / 2 + 1.9, -l - 3], [-vano / 2 - 1.5, -l - 1.8]]) {
          bloque(nave, negro, 0.34, 0.8, 0.24, x, 0.4, zp);
          bloque(nave, naranja, 0.48, 0.68, 0.3, x, 1.14, zp);
          bloque(nave, carton, 0.26, 0.24, 0.26, x, 1.62, zp);
          bloque(nave, amarillo, 0.34, 0.14, 0.34, x, 1.8, zp);
        }

        etiqueta(`${ancho} m`, 0, cumbrera + 1.6, -l);
        etiqueta(`${largo} m`, a + 3.5, 0.8, 0);
        etiqueta(`${altura} m`, a + 1.5, altura / 2 + 0.5, -l - 1);

        const alcance = Math.max(a, l) + 18;
        Object.assign(sol.shadow.camera, { left: -alcance, right: alcance, top: alcance, bottom: -alcance, near: 1, far: alcance * 6 });
        sol.shadow.camera.updateProjectionMatrix();
      };

      // ───── Cámara ─────
      const orbita = { giro: -2.45, altura: 0.27 };
      const mira = new THREE.Vector3();
      const ojo = new THREE.Vector3();
      let vistaPrevia: Vista | null = null;
      let paseo = 0;
      let arrastre: { x: number; y: number } | null = null;
      const lienzo = renderer.domElement;
      lienzo.style.touchAction = "pan-y";
      lienzo.style.cursor = "grab";
      const bajar = (e: PointerEvent) => {
        arrastre = { x: e.clientX, y: e.clientY };
        lienzo.setPointerCapture(e.pointerId);
      };
      const mover = (e: PointerEvent) => {
        if (!arrastre) return;
        orbita.giro -= (e.clientX - arrastre.x) * 0.007;
        orbita.altura = Math.min(1.1, Math.max(0.06, orbita.altura + (e.clientY - arrastre.y) * 0.004));
        arrastre = { x: e.clientX, y: e.clientY };
      };
      const soltar = () => (arrastre = null);
      lienzo.addEventListener("pointerdown", bajar);
      lienzo.addEventListener("pointermove", mover);
      lienzo.addEventListener("pointerup", soltar);
      lienzo.addEventListener("pointercancel", soltar);

      const ajustar = () => {
        const { clientWidth: w, clientHeight: hh } = contenedor;
        if (!w || !hh) return;
        renderer.setSize(w, hh);
        camara.aspect = w / hh;
        camara.updateProjectionMatrix();
      };
      const tamano = new ResizeObserver(ajustar);
      tamano.observe(contenedor);
      ajustar();

      let visible = false;
      const observador = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.1 });
      observador.observe(contenedor);

      const reducido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let t = 0;
      let clave = "";
      let reinicio = 0;
      let avisado = -1;
      let antes = performance.now();
      let atardecerPrevio: boolean | null = null;

      renderer.setAnimationLoop((ahora: number) => {
        const dt = Math.min(0.05, Math.max(0, (ahora - antes) / 1000));
        antes = ahora;
        if (!visible) return;
        const p = actual.current;
        const { ancho, largo, altura } = p.medidas;
        const a = ancho / 2;
        const l = largo / 2;

        const nueva = `${ancho}-${largo}-${altura}`;
        if (nueva !== clave) {
          if (clave) t = 4;
          clave = nueva;
          construir(p.medidas);
        }
        if (p.reinicio.id !== reinicio) {
          reinicio = p.reinicio.id;
          t = p.reinicio.desde;
        }
        if (reducido) t = p.meta;
        else if (p.animando) t = Math.min(p.meta, t + dt * 0.65);
        if (Math.abs(t - avisado) > 0.03 || (t === p.meta && avisado !== t)) {
          avisado = t;
          p.onAvance(t);
        }
        for (const pieza of piezas) pieza.aplicar(limitar(limitar(t - (pieza.etapa - 1)) * 1.6 - pieza.orden * 0.6));

        if (p.atardecer !== atardecerPrevio) {
          atardecerPrevio = p.atardecer;
          const tarde = p.atardecer;
          escena.background = tarde ? cieloTarde : cieloDia;
          escena.fog!.color.set(tarde ? "#e3a478" : "#d8d2c4");
          sol.color.set(tarde ? "#ffb070" : "#fff6e8");
          sol.intensity = tarde ? 3.2 : 2.7;
          sol.position.set(tarde ? -90 : 45, tarde ? 38 : 80, -60);
          hemisferio.color.set(tarde ? "#8f8fc4" : "#dcebff");
          hemisferio.intensity = tarde ? 1.3 : 1.15;
          lampara.emissiveIntensity = tarde ? 2.5 : 0.8;
          renderer.toneMappingExposure = tarde ? 1.2 : 1;
        }
        focos.forEach((f) => (f.intensity = p.atardecer ? 45 : 18));
        for (const m of cladding) {
          if (m.transparent !== p.estructura) {
            m.transparent = p.estructura;
            m.depthWrite = !p.estructura;
            m.opacity = p.estructura ? 0.18 : 1;
            m.needsUpdate = true;
          }
        }
        cotas.forEach((c) => (c.visible = p.vista !== "interior" && t >= 1));

        if (p.vista !== vistaPrevia) {
          vistaPrevia = p.vista;
          if (p.vista === "exterior") Object.assign(orbita, { giro: -2.45, altura: 0.27 });
          if (p.vista === "planta") Object.assign(orbita, { giro: -Math.PI / 2, altura: 1.1 });
          paseo = 0;
        }

        const destino = new THREE.Vector3();
        const centro = new THREE.Vector3();
        if (p.vista === "interior") {
          if (p.animando && !reducido) paseo += dt;
          const giro = Math.sin(paseo * 0.25) * 0.35;
          destino.set(0, Math.min(2.8, altura * 0.55), -l + 2);
          centro.set(giro * a * 2, altura * 0.45, l);
          camara.fov = 68;
        } else {
          if (p.animando && !reducido && !arrastre && p.vista === "exterior") orbita.giro += dt * 0.06;
          const radio = Math.hypot(a, l, altura);
          const estrecho = camara.aspect < 1.4 ? 1.4 / camara.aspect : 1;
          const d = (radio * 1.9 + 12) * Math.min(estrecho, 1.6);
          destino.set(
            Math.cos(orbita.giro) * Math.cos(orbita.altura) * d,
            Math.sin(orbita.altura) * d + 1,
            Math.sin(orbita.giro) * Math.cos(orbita.altura) * d,
          );
          centro.set(0, altura * 0.35, -2);
          camara.fov = 38;
        }
        camara.updateProjectionMatrix();
        const k = reducido || arrastre || ojo.lengthSq() === 0 ? 1 : 1 - Math.exp(-dt * 4);
        ojo.lerp(destino, k);
        mira.lerp(centro, k);
        camara.position.copy(ojo);
        camara.lookAt(mira);
        renderer.render(escena, camara);
      });

      limpiar = () => {
        renderer.setAnimationLoop(null);
        tamano.disconnect();
        observador.disconnect();
        escena.traverse((o: unknown) => {
          const m = o as { geometry?: { dispose: () => void }; material?: unknown };
          m.geometry?.dispose();
          const mats = Array.isArray(m.material) ? m.material : m.material ? [m.material] : [];
          mats.forEach((x: { dispose: () => void }) => x.dispose());
        });
        texturas.forEach((x) => x.dispose());
        cieloDia.dispose();
        cieloTarde.dispose();
        renderer.dispose();
        lienzo.remove();
      };
    }).catch(() => setError(true));

    return () => {
      cancelado = true;
      limpiar();
    };
  }, []);

  const { ancho, largo, altura } = props.medidas;
  return (
    <div ref={caja} role="img" aria-label={`Modelo 3D de una nave industrial de estructura metálica de ${ancho} por ${largo} metros y ${altura} metros de altura libre`} className="absolute inset-0 bg-[#8fb8da]">
      {error && <p className="absolute inset-0 grid place-items-center p-6 text-center text-sm text-[#202328]">Tu navegador no puede mostrar el modelo 3D. Igual puedes elegir las medidas y enviarlas.</p>}
    </div>
  );
}