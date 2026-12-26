"use client";

import Image from "next/image";
import { useState } from "react";

const elementos = [
  { nombre: "Pórticos", punto: { left: "33%", top: "39%" }, texto: "Los pórticos forman la estructura principal. El ancho entre apoyos y la altura libre determinan cómo se podrá usar el espacio interior." },
  { nombre: "Cubierta", punto: { left: "64%", top: "35%" }, texto: "Sobre la estructura superior se instala la cobertura. Indica si la nave necesita iluminación natural, ventilación o continuidad con un techo existente." },
  { nombre: "Accesos", punto: { left: "79%", top: "61%" }, texto: "La posición de los accesos condiciona los cerramientos. Identifica por dónde entrarán vehículos, materiales o equipos, y qué vanos deben quedar libres." },
];

export default function ExplorarNave() {
  const [activo, seleccionar] = useState(0);
  return (
    <figure className="overflow-hidden rounded-sm border border-white/20 bg-[#24282c]">
      <div className="relative overflow-hidden">
        <Image src="/img/navesIndustriales.jpg" alt="Estructura de acero de una nave industrial abierta, con columnas y vigas de cubierta visibles" width={739} height={415} preload sizes="(min-width: 1024px) 55vw, 100vw" className="h-auto w-full" />
        {elementos.map((item, i) => (
          <button key={item.nombre} type="button" onClick={() => seleccionar(i)} aria-label={item.nombre} aria-pressed={activo === i} style={item.punto}
            className="absolute grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-white bg-black/80 font-mono text-sm font-bold text-white shadow-lg outline-offset-2 transition-transform hover:scale-110 aria-pressed:bg-[#ff6128] aria-pressed:text-black motion-reduce:transition-none">
            0{i + 1}
          </button>
        ))}
      </div>
      <figcaption className="p-5 sm:p-6">
        <div className="flex flex-wrap gap-x-4 border-b border-white/20">
          {elementos.map((item, i) => <button key={item.nombre} type="button" onClick={() => seleccionar(i)} aria-pressed={activo === i} className="min-h-11 border-b-2 border-transparent text-sm font-semibold text-gray-300 aria-pressed:border-orange-400 aria-pressed:text-white">{item.nombre}</button>)}
        </div>
        <p aria-live="polite" className="mt-4 min-h-16 text-sm leading-relaxed text-gray-200">{elementos[activo].texto}</p>
      </figcaption>
    </figure>
  );
}
