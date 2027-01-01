// app/(public)/proyectos/[slug]/page.tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { proyectosData } from "@/lib/proyectos-data";
import { getGaleriaProyecto } from "@/lib/proyectos-galeria";
import ProyectoDetalleClient from "./ProyectoDetalleClient";

const SITE_URL = "https://grupoludier.com";

// 1. Pre-renderizado estático
export function generateStaticParams() {
  return proyectosData.map((proyecto) => ({
    slug: proyecto.slug,
  }));
}

// 2. SEO Dinámico (Metadata e Inyección Local)
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const proyecto = proyectosData.find((p) => p.slug === slug);

  if (!proyecto) {
    return { title: { absolute: "Proyecto no encontrado | LUDIER" } };
  }

  const url = `${SITE_URL}/proyectos/${proyecto.slug}`;
  const cotizado = proyecto.estado === "cotizado";
  
  // Extraemos el distrito principal para el SEO
  const distrito = proyecto.ubicacion.split(",")[0]; 
  const titulo = proyecto.seo?.titulo ?? `${proyecto.titulo} en ${distrito} | LUDIER`;
  const descripcion = proyecto.seo?.descripcion ?? (cotizado
    ? proyecto.resultado
    : `Conoce el proyecto ${proyecto.titulo} ejecutado por LUDIER en ${proyecto.ubicacion}. ${proyecto.resultado.substring(0, 120)}...`);

  return {
    // FIX SEO F2: preservar el título y evitar la marca duplicada del template global.
    title: { absolute: titulo },
    description: descripcion,
    alternates: { canonical: url },
    openGraph: {
      title: titulo,
      description: proyecto.seo?.descripcion ?? (!cotizado && proyecto.cliente
        ? `Proyecto de carpintería metálica ejecutado para ${proyecto.cliente} en ${proyecto.ubicacion}.`
        : proyecto.resultado),
      url,
      type: "article",
      images: [{ url: proyecto.imagen, alt: proyecto.alt ?? proyecto.titulo }],
    },
    ...(proyecto.seo && {
      twitter: {
        card: "summary_large_image" as const,
        title: titulo,
        description: descripcion,
        images: [proyecto.imagen],
      },
    }),
  };
}

// 3. Renderizado del Componente
export default async function ProyectoDetallePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const proyecto = proyectosData.find((p) => p.slug === slug);

  if (!proyecto) {
    notFound();
  }

  // Medios reales de 560 Place; no se publican documentos ni datos de la cotización.
  const galeria = proyecto.slug === "560-place" ? getGaleriaProyecto(proyecto.slug) : null;

  // Inyección de JSON-LD (Datos estructurados para Google)
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: proyecto.titulo,
    description: proyecto.resultado,
    image: `${SITE_URL}${proyecto.imagen}`,
    locationCreated: {
      "@type": "Place",
      name: proyecto.ubicacion,
    },
    creator: {
      "@type": "Organization",
      name: "Construcciones Generales LUDIER E.I.R.L.",
      url: SITE_URL,
    },
    ...(galeria && {
      image: galeria.fotos.map((foto) => ({
        "@type": "ImageObject",
        contentUrl: `${SITE_URL}${foto.src}`,
        name: foto.titulo,
        caption: foto.descripcion,
      })),
      hasPart: galeria.videos.map((video) => ({
        "@type": "VideoObject",
        name: video.titulo,
        description: video.descripcion,
        contentUrl: `${SITE_URL}${video.src}`,
        thumbnailUrl: `${SITE_URL}${video.poster}`,
        duration: video.duracionISO,
      })),
    }),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <ProyectoDetalleClient proyecto={proyecto} />
    </>
  );
}
