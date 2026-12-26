"use client";

import Image from "next/image";
import { useState } from "react";

const elementos = [
  { nombre: "Pórticos", punto: { left: "33%", top: "39%" }, texto: "Los pórticos forman la estructura principal de la nave industrial. El ancho entre apoyos y la altura libre determinan cómo se podrá usar el espacio interior." },
  { nombre: "Cubierta", punto: { left: "64%", top: "35%" }, texto: "Sobre la estructura superior se instala la cobertura metálica. Indica si la nave necesita iluminación natural, ventilación o continuidad con un techo existente." },
  { nombre: "Accesos", punto: { left: "79%", top: "61%" }, texto: "La posición de los accesos condiciona los cerramientos. Identifica por dónde entrarán vehículos, materiales o equipos, y qué vanos deben quedar libres." },
];

const foco = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400";

export default function ExplorarNave() {
  const [activo, seleccionar] = useState(0);

  return (
    <figure className="overflow-hidden rounded-lg border border-white/15 bg-[#22262b] shadow-2xl shadow-black/40">
      <div className="relative">
        <Image
          src="/img/navesIndustriales.jpg"
          alt="Estructura metálica de nave industrial con columnas y vigas de cubierta"
          width={739}
          height={415}
          preload
          sizes="(min-width: 1024px) 55vw, 100vw"
          className="h-auto w-full"
        />
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

        {elementos.map((item, i) => (
          <button
            key={item.nombre}
            type="button"
            onClick={() => seleccionar(i)}
            aria-label={`Ver ${item.nombre.toLowerCase()} en la foto`}
            aria-pressed={activo === i}
            style={item.punto}
            className={`group absolute grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center ${foco}`}
          >
            {activo === i && (
              <span aria-hidden className="absolute inset-1 rounded-full bg-[#ff6128]/60 motion-safe:animate-ping" />
            )}
            <span className="relative grid size-9 place-items-center rounded-full border-2 border-white bg-black/75 font-mono text-xs font-bold text-white shadow-lg transition-transform group-hover:scale-110 group-aria-pressed:bg-[#ff6128] group-aria-pressed:text-black motion-reduce:transition-none">
              0{i + 1}
            </span>
          </button>
        ))}
      </div>

      <figcaption>
        <div className="grid grid-cols-3 border-y border-white/10">
          {elementos.map((item, i) => (
            <button
              key={item.nombre}
              type="button"
              onClick={() => seleccionar(i)}
              aria-pressed={activo === i}
              className={`min-h-12 border-b-2 border-transparent text-sm font-semibold text-gray-400 transition-colors hover:bg-white/5 hover:text-white aria-pressed:border-[#ff6128] aria-pressed:bg-white/5 aria-pressed:text-white ${foco} focus-visible:-outline-offset-2`}
            >
              <span aria-hidden className="mr-2 font-mono text-xs text-orange-400">0{i + 1}</span>
              {item.nombre}
            </button>
          ))}
        </div>

        {/* Los tres textos quedan en el HTML y ocupan la misma celda: sin saltos de altura. */}
        <div aria-live="polite" className="grid p-5 sm:p-6">
          {elementos.map((item, i) => (
            <p
              key={item.nombre}
              className={`col-start-1 row-start-1 text-sm leading-relaxed text-gray-200 ${activo === i ? "visible" : "invisible"}`}
            >
              {item.texto}
            </p>
          ))}
        </div>
      </figcaption>
    </figure>
  );
}