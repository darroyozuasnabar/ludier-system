import type { ReactNode } from "react";
import Image from "next/image";
import type { Proyecto } from "@/lib/proyectos-data";
import { MARCAS_PORTADAS } from "@/lib/proyectos-portadas";

type Props = {
  proyecto: Pick<Proyecto, "slug" | "titulo" | "imagen" | "alt">;
  sizes: string;
  className?: string;
  imageClassName?: string;
  eager?: boolean;
  children?: ReactNode;
};

// Composición de interfaz: conserva la fotografía y el archivo original del logo.
export default function ProyectoPortada({
  proyecto,
  sizes,
  className = "",
  imageClassName = "",
  eager = false,
  children,
}: Props) {
  const marca = MARCAS_PORTADAS[proyecto.slug];

  return (
    <div className={`relative overflow-hidden bg-[#14161A] ${className}`}>
      <Image
        src={proyecto.imagen}
        alt={proyecto.alt ?? proyecto.titulo}
        fill
        sizes={sizes}
        {...(eager ? { fetchPriority: "high" as const, loading: "eager" as const } : {})}
        className={`object-cover ${imageClassName}`}
        style={{ objectPosition: marca?.encuadre ?? "center" }}
      />
      {children}
      {marca && !marca.integrada && (
        <div
          className={`pointer-events-none absolute bottom-3 right-3 flex h-12 w-28 items-center justify-center rounded-sm border px-2.5 py-2 shadow-lg backdrop-blur-sm sm:bottom-4 sm:right-4 sm:h-14 sm:w-32 ${
            marca.fondo === "claro"
              ? "border-white/60 bg-white/95"
              : "border-white/20 bg-[#14161A]/95"
          }`}
        >
          <Image
            src={marca.logo}
            alt={`Logo de ${marca.nombre}`}
            width={120}
            height={48}
            sizes="120px"
            className="h-full w-full object-contain"
          />
        </div>
      )}
    </div>
  );
}
