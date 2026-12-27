// components/public/BlogPostClient.tsx
"use client";

import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  Calendar,
  Clock,
  User,
  Share2,
  ArrowRight,
  PhoneCall,
  MessageCircle,
} from "lucide-react";
import type { BlogPost } from "@/lib/blog-posts";
import WhatsAppLink from "@/components/public/WhatsAppLink";
import GaleriaReferencia from "@/components/public/GaleriaReferencia";
import CotizacionRapida from "@/components/public/CotizacionRapida";

const FONT_DISPLAY = 'var(--font-display, Oswald, ui-sans-serif, sans-serif)';
const FONT_BODY = 'var(--font-body, Inter, ui-sans-serif, system-ui, sans-serif)';
const FONT_MONO = 'var(--font-mono, "JetBrains Mono", ui-monospace, monospace)';

type ObraDeGuia = {
  servicio: string;
  ficha: string;
  proyecto: string;
  obra: string;
  foto: string;
  detalle: string;
  datos: string;
  encuadre?: string;
};

const obrasPorGuia: Record<string, ObraDeGuia> = {
  "barandas-metalicas-balcones-guia": {
    servicio: "Barandas para balcones", ficha: "barandas-pasamanos",
    proyecto: "qantua", obra: "Barandas de balcón en Qantua",
    foto: "/img/proyectos/qantua/11-barandas-balcones-fachada-terminada-qantua-fase-1.png",
    detalle: "Barandas instaladas en los balcones de la fachada de Qantua, en el Cercado de Lima.",
    datos: "Para cotizar tus barandas, indica los metros lineales, el acabado y el distrito de la obra.",
  },
  "escaleras-metalicas-edificios-guia": {
    servicio: "Escaleras metálicas", ficha: "escaleras-metalicas",
    proyecto: "qantua", obra: "Escaleras de emergencia en Qantua",
    foto: "/img/proyectos/qantua/27-escaleras-de-emergencia_acabado.jpg",
    detalle: "Acabado de las escaleras de emergencia del proyecto Qantua.",
    datos: "Indica el uso de la escalera, el desnivel entre pisos y el espacio disponible para la instalación.",
  },
  "cercos-perimetrales-industrial-guia": {
    servicio: "Cercos para obras", ficha: "cercos-perimetrales-para-obras",
    proyecto: "qantua", obra: "Cerco de obra en el Cercado de Lima",
    foto: "/img/proyectos/qantua/12-cerco-perimetrico-aluzinc-qantua.png",
    detalle: "Cerramiento perimetral de Aluzinc del proyecto Qantua.",
    datos: "Para cotizar el cerramiento, indica la longitud del perímetro, la altura y los accesos que deben quedar libres.",
  },
  "chutes-metalicos-construccion-guia": {
    servicio: "Chutes metálicos", ficha: "chutes-metalicos-para-construccion",
    proyecto: "catalina-tower", obra: "Evacuación de escombros en Catalina Tower",
    foto: "/img/proyectos/catalina-tower/catalina-tower-chute-metalico-lima-ludier.jpg",
    encuadre: "50% 15%",
    detalle: "Chute metálico de evacuación de escombros instalado en Catalina Tower, en La Victoria.",
    datos: "Indica el número de pisos, el distrito y la fecha en que necesitas empezar a evacuar escombros.",
  },
};

const mensajesWhatsApp: Record<string, string> = {
  "barandas-metalicas-balcones-guia": "Hola LUDIER, quiero cotizar barandas. Metros lineales: ___, acabado: ___, distrito: ___.",
  "escaleras-metalicas-edificios-guia": "Hola LUDIER, quiero cotizar una escalera. Uso: ___, altura a subir: ___, distrito: ___.",
  "cercos-perimetrales-industrial-guia": "Hola LUDIER, quiero cotizar un cerco. Largo: ___, altura: ___, distrito: ___.",
  "chutes-metalicos-construccion-guia": "Hola LUDIER, quiero cotizar un chute. Número de pisos: ___, fecha de inicio: ___, distrito: ___.",
};

export default function BlogPostClient({
  post,
  relacionados,
  portonesGuide,
}: {
  post: BlogPost;
  relacionados: BlogPost[];
  portonesGuide?: {
    headings: { id: string; title: string }[];
    inlineAnchor?: string;
  };
}) {
  const obra = obrasPorGuia[post.slug];
  const servicio = obra?.servicio ?? (portonesGuide ? "Portones metálicos" : undefined);
  const formulario = servicio
    ? `/contacto?servicio=${encodeURIComponent(servicio)}&from=blog-${post.slug}-final`
    : "/contacto";
  const whatsappUrl = `https://wa.me/51965391256?text=${encodeURIComponent(
    portonesGuide
      ? "Hola LUDIER, quiero cotizar un portón. El ancho es ___, el alto es ___ y el distrito es ___."
      : obra
        ? mensajesWhatsApp[post.slug]
        : `Hola LUDIER, leí el artículo "${post.titulo}" y quiero cotizar un proyecto similar.`
  )}`;
  // FIX SEO PORTONES: dividir solo en un h2 de nivel superior para insertar un CTA React medible.
  const splitAt = portonesGuide?.inlineAnchor
    ? post.contenido.indexOf(`<h2 id="${portonesGuide.inlineAnchor}">`) : -1;
  // FIX GALERIA PORTONES: separar el HTML en un h2 completo, después de Tipos.
  const isPortones = post.slug === "portones-metalicos-tipos-precios-guia";
  const galleryAt = isPortones
    ? post.contenido.search(/<h2\b[^>]*>\s*Materiales y acabados\s*<\/h2>/i) : -1;
  const firstBlockEnd = splitAt >= 0 ? splitAt : post.contenido.length;
  const galleryAfterTypes = galleryAt >= 0 && galleryAt < firstBlockEnd;
  const comparisonRows = [
    ["Corredizo estándar", "Deslizamiento lateral", "Revisión anual y pintura", "Desde S/ 380/m²", "Accesos con espacio lateral"],
    ["Corredizo galvanizado", "Deslizamiento lateral", "Revisión anual", "Desde S/ 520/m²", "Fachadas expuestas a humedad"],
    ["Basculante", "Apertura vertical", "Revisión anual; semestral con motor", "Desde S/ 450/m²", "Cocheras sin espacio lateral"],
    ["Abatible", "Apertura de hojas", "Revisión anual; semestral con motor", "Según evaluación", "Accesos con espacio de apertura"],
    ["Seccional", "Paneles hacia el techo", "Revisión anual; semestral con motor", "Desde S/ 650/m²", "Cocheras y edificios"],
    ["Automatización (adicional)", "Motor y control de acceso", "Revisión semestral", "Desde S/ 2,500 por motor", "Portones compatibles, previa evaluación"],
  ];

  return (
    <div className="min-h-screen bg-[#F7F7F4]" style={{ fontFamily: FONT_BODY }}>
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#14161A] py-24 lg:py-32">
        <div className="absolute inset-0 opacity-[0.06] bg-[url('/img/grid-pattern.svg')] bg-repeat" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(115deg, #C7CBD1 0px, #C7CBD1 1px, transparent 1px, transparent 64px)",
          }}
        />
        <div
          className="absolute -left-32 top-1/2 h-[600px] w-[600px] -translate-y-1/2 rounded-full opacity-[0.08]"
          style={{ background: "radial-gradient(circle, #FF5A1F 0%, transparent 70%)" }}
        />
        <div
          className="absolute top-0 left-0 right-0 h-[4px]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(135deg, #FF5A1F 0px, #FF5A1F 14px, #14161A 14px, #14161A 28px)",
          }}
        />

        <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm text-[#8A8F96] hover:text-[#FF5A1F] transition-colors mb-8 group"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            Volver al blog
          </Link>

          <div className="max-w-3xl">
            <span
              className="inline-block text-xs font-medium uppercase tracking-[0.2em] text-[#8A8F96] px-3 py-1 border border-[#3A3F45]"
              style={{ fontFamily: FONT_MONO }}
            >
              {post.categoria}
            </span>
            <h1
              className="mt-6 text-4xl font-semibold text-white sm:text-5xl lg:text-6xl"
              style={{ fontFamily: FONT_DISPLAY }}
            >
              {post.titulo}
            </h1>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#8A8F96]">
              <span className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4" />
                {post.fecha}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4" />
                {post.tiempoLectura} de lectura
              </span>
              {post.autor && (
                <span className="flex items-center gap-1.5">
                  <User className="h-4 w-4" />
                  {post.autor}
                </span>
              )}
            </div>
            {/* FIX SEO PORTONES: siguiente paso visible antes de la imagen y del texto largo. */}
            {portonesGuide && (
              <div className="mt-6 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap">
                <a href="#comparativa-portones" className="inline-flex min-h-11 items-center rounded-sm border border-white/30 px-5 py-3 text-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                  Comparar tipos y precios
                </a>
                <WhatsAppLink href={whatsappUrl} location="blog-portones-hero" page={`blog-${post.slug}`} className="inline-flex min-h-11 items-center gap-2 rounded-sm bg-[#FF5A1F] px-5 py-3 text-sm font-semibold text-[#14161A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                  <MessageCircle className="h-4 w-4" aria-hidden /> Cotizar con mis medidas
                </WhatsAppLink>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CONTENIDO */}
      <section className="py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Imagen destacada */}
          {/* FIX SEO PORTONES: índice derivado de h2 y resumen comercial antes de la destacada. */}
          {portonesGuide && (
            <div className="mb-12 min-w-0 space-y-8">
              <nav aria-label="Índice del artículo" className="rounded-sm border border-[#E3E1D8] bg-white p-5 sm:p-6">
                <h2 className="text-xl font-semibold text-[#1E2126]" style={{ fontFamily: FONT_DISPLAY }}>En esta guía de portones metálicos</h2>
                <ul className="mt-3 grid gap-x-6 sm:grid-cols-2">
                  {[
                    ...portonesGuide.headings.filter((h) => /Tipos|Cuánto cuesta/.test(h.title)),
                    ...portonesGuide.headings.filter((h) => !/Tipos|Cuánto cuesta/.test(h.title)),
                  ].map((heading) => (
                    <li key={heading.id} className="min-w-0">
                      <a href={`#${heading.id}`} className="inline-flex min-h-11 items-center py-2 text-sm text-[#565C63] underline underline-offset-4 hover:text-[#1E2126] focus-visible:outline-2 focus-visible:outline-[#FF5A1F]">{heading.title}</a>
                    </li>
                  ))}
                </ul>
              </nav>
              <section id="comparativa-portones" aria-labelledby="titulo-comparativa" className="min-w-0 scroll-mt-24">
                <h2 id="titulo-comparativa" className="text-2xl font-semibold text-[#1E2126]" style={{ fontFamily: FONT_DISPLAY }}>Tipos de portones: comparación rápida</h2>
                <p id="nota-precios-portones" className="mt-3 text-sm leading-relaxed text-[#565C63]">
                  Referencias de precios de 2026 recogidas en este artículo; no son un tarifario vigente ni una cotización. La automatización es adicional. El importe final depende de las medidas, el acabado y el montaje.
                </p>
                <div className="mt-5 max-w-full overflow-x-auto rounded-sm border border-[#E3E1D8]" role="region" aria-label="Tabla comparativa de portones, desplazamiento horizontal" tabIndex={0}>
                  <table aria-describedby="nota-precios-portones" className="w-full min-w-[760px] border-collapse bg-white text-left text-sm">
                    <caption className="sr-only">Comparativa de configuraciones de portones y automatización</caption>
                    <thead className="bg-[#EFEEE8] text-[#1E2126]">
                      <tr>{["Tipo o configuración", "Uso", "Mantenimiento", "Precio orientativo", "Ideal para"].map((label) => <th key={label} scope="col" className="border-b border-[#E3E1D8] p-3 font-semibold">{label}</th>)}</tr>
                    </thead>
                    <tbody>{comparisonRows.map(([type, ...cells]) => (
                      <tr key={type} className="border-b border-[#E3E1D8] last:border-b-0">
                        <th scope="row" className="p-3 font-medium text-[#1E2126]">{type}</th>
                        {cells.map((cell, i) => <td key={i} className="p-3 text-[#565C63]">{cell}</td>)}
                      </tr>
                    ))}</tbody>
                  </table>
                </div>
                <p className="mt-4 text-sm text-[#565C63]">
                  Para fabricación e instalación, consulta nuestra ficha de{" "}
                  <Link href="/servicios/puertas-portones" className="font-semibold text-[#1E2126] underline underline-offset-4">portones metálicos en Lima</Link>.
                </p>
              </section>
            </div>
          )}
          {obra ? (
            <section aria-label="Obra realizada por Ludier" className="mb-12 grid overflow-hidden rounded-sm border border-[#D4D2C9] bg-white sm:grid-cols-2">
              <div className="relative aspect-[4/3] sm:aspect-auto">
                <Image src={obra.foto} alt={obra.detalle} fill sizes="(min-width: 900px) 400px, (min-width: 640px) 45vw, 100vw" className="object-cover" style={{ objectPosition: obra.encuadre }} />
              </div>
              <div className="p-6 sm:p-8">
                <h2 className="text-2xl font-semibold text-[#1E2126]" style={{ fontFamily: FONT_DISPLAY }}>{obra.obra}</h2>
                <Link href={`/proyectos/${obra.proyecto}`} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline underline-offset-4">Ver la obra <ArrowRight size={15} aria-hidden /></Link>
                <p className="mt-2 text-sm leading-relaxed text-[#494D52]">{obra.datos}</p>
                <Link href={`/servicios/${obra.ficha}`} className="mt-4 inline-flex min-h-11 items-center rounded-sm bg-[#202328] px-4 py-2 text-sm font-semibold text-white">Ver servicio de {obra.servicio.toLowerCase()}</Link>
                <div className="mt-2 flex flex-col items-start">
                  <WhatsAppLink href={whatsappUrl} location={`blog-arriba-${post.slug}`} page={`blog-${post.slug}`} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-sm bg-[#25D366] px-5 py-3 text-base font-semibold text-[#14161A]">
                    <MessageCircle className="h-5 w-5" aria-hidden /> Cotizar por WhatsApp
                  </WhatsAppLink>
                  <Link href="/servicios/empresas-estructuras-metalicas" className="inline-flex min-h-11 items-center text-sm underline underline-offset-4">¿Es para una obra? Servicio para constructoras</Link>
                </div>
              </div>
            </section>
          ) : <div className="relative aspect-[16/9] rounded-xl overflow-hidden border border-[#E3E1D8] bg-[#14161A] shadow-xl mb-12">
            {/* FIX MOBILE F3A-AJUSTE: priorizar la destacada situada inmediatamente después del hero. */}
            <Image src={post.imagen} alt={post.titulo} fill priority={true} sizes="(min-width: 1024px) 800px, 100vw" className="w-full h-full object-cover" />
          </div>}

          {/* Contenido HTML */}
          <div
            className="article-content max-w-none"
            dangerouslySetInnerHTML={{ __html: post.contenido.slice(0, galleryAfterTypes ? galleryAt : firstBlockEnd) }}
            style={{ fontFamily: FONT_BODY }}
          />
          {galleryAfterTypes && (
            <>
              <GaleriaReferencia />
              <div
                className="article-content max-w-none"
                dangerouslySetInnerHTML={{ __html: post.contenido.slice(galleryAt, firstBlockEnd) }}
                style={{ fontFamily: FONT_BODY }}
              />
            </>
          )}
          {portonesGuide && splitAt >= 0 && (
            <>
              {/* FIX SEO PORTONES: CTA contextual dentro de la lectura, con tracking existente. */}
              <aside aria-label="Cotizar portón metálico" className="my-10 rounded-sm bg-[#FF5A1F] p-6 text-[#14161A] sm:p-8">
                <h2 className="text-2xl font-semibold" style={{ fontFamily: FONT_DISPLAY }}>¿Qué portón necesita tu obra?</h2>
                <p className="mt-3 leading-relaxed">Envíanos el ancho y alto del vano, la ubicación y si necesitas automatización. Te ayudamos a definir la solución para cotizar.</p>
                <div className="mt-5 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap">
                  <WhatsAppLink href={whatsappUrl} location="blog-portones-inline" page={`blog-${post.slug}`} className="inline-flex min-h-11 items-center gap-2 bg-[#14161A] px-5 py-3 text-sm font-semibold text-white">
                    <MessageCircle className="h-4 w-4" aria-hidden /> Enviar medidas por WhatsApp
                  </WhatsAppLink>
                  <Link href="/contacto?servicio=Portones%20met%C3%A1licos&from=blog-portones-inline" className="inline-flex min-h-11 items-center py-2 text-sm font-semibold underline underline-offset-4">Prefiero el formulario</Link>
                </div>
              </aside>
              <div className="article-content max-w-none" dangerouslySetInnerHTML={{ __html: post.contenido.slice(splitAt) }} style={{ fontFamily: FONT_BODY }} />
            </>
          )}

          {/* FIX GALERIA PORTONES: fallback al final del texto si cambia el encabezado de Materiales. */}
          {isPortones && !galleryAfterTypes && <GaleriaReferencia />}

          {/* CTA INLINE - WhatsApp */}
          {!portonesGuide && <div className="mt-10 p-6 bg-[#FFF3EC] border-l-4 border-[#FF5A1F] rounded-r-lg shadow-sm">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <div className="flex-1">
                <p className="text-[#1E2126] font-semibold text-lg" style={{ fontFamily: FONT_DISPLAY }}>
                  ¿Necesitas cotizar un proyecto similar?
                </p>
                <p className="text-sm text-[#565C63] mt-1">
                  Habla con un asesor por WhatsApp y recibe una cotización en menos de 24 horas.
                </p>
              </div>
              <WhatsAppLink
                href={whatsappUrl}
                location="inline_cta"
                page={`blog-${post.slug}`}
                className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white px-6 py-3 rounded-lg font-semibold text-sm hover:bg-[#1FB855] transition-colors whitespace-nowrap shadow-md shadow-[#25D366]/20"
              >
                <MessageCircle className="h-4 w-4" /> Cotizar por WhatsApp
              </WhatsAppLink>
            </div>
          </div>

          }
          {/* Compartir */}
          <div className="my-12 flex flex-wrap items-center gap-4 border-t border-[#E3E1D8] pt-8">
            <span className="text-sm font-medium text-[#8B8F86]">
              Comparte este artículo
            </span>
            <button
              onClick={() => {
                if (navigator.share) {
                  navigator.share({
                    title: post.titulo,
                    url: window.location.href,
                  });
                }
              }}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium bg-white border border-[#E3E1D8] rounded-lg text-[#565C63] hover:text-[#FF5A1F] hover:border-[#FF5A1F]/30 transition-all"
            >
              <Share2 className="h-4 w-4" />
              Compartir
            </button>
            <Link
              href="/blog"
              className="ml-auto inline-flex items-center gap-2 text-sm font-medium text-[#FF5A1F] hover:underline"
            >
              <ArrowLeft className="h-4 w-4" /> Ver más artículos
            </Link>
          </div>
        </div>
      </section>

      {/* ARTÍCULOS RELACIONADOS */}
      {relacionados.length > 0 && (
        <section className="bg-white py-16 border-t border-[#E3E1D8]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2
              className="text-2xl font-semibold text-[#1E2126] mb-8"
              style={{ fontFamily: FONT_DISPLAY }}
            >
              Artículos relacionados
            </h2>
            <div className="grid gap-6 md:grid-cols-3">
              {relacionados.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/blog/${rel.slug}`}
                  className="group block bg-[#F7F7F4] border border-[#E3E1D8] rounded-sm overflow-hidden transition-all hover:border-[#FF5A1F]/40 hover:shadow-lg hover:-translate-y-1"
                >
                  <div className="relative h-40 overflow-hidden bg-[#14161A]">
                    {/* FIX MOBILE F3A: thumbnail relacionado; Image permanece dentro del Link. */}
                    <Image
                      src={rel.imagen}
                      alt={rel.titulo}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <span
                      className="text-[10px] font-medium text-[#FF5A1F] uppercase tracking-wider"
                      style={{ fontFamily: FONT_MONO }}
                    >
                      {rel.categoria}
                    </span>
                    <h3
                      className="mt-2 text-base font-semibold text-[#1E2126] group-hover:text-[#FF5A1F] transition-colors line-clamp-2"
                      style={{ fontFamily: FONT_DISPLAY }}
                    >
                      {rel.titulo}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {servicio && (
        <CotizacionRapida
          key={post.slug}
          servicio={servicio}
          origen={`blog-${post.slug}-rapido`}
          foto={obra?.foto ?? post.imagen}
          fotoAlt={obra?.detalle ?? post.titulo}
          encuadre={obra?.encuadre}
          whatsappUrl={whatsappUrl}
          page={`blog-${post.slug}`}
        />
      )}

      {/* CTA FINAL: las guías de servicio ya cierran con el bloque de WhatsApp. */}
      {!servicio && (
      <section className="bg-white py-16 lg:py-24 border-t border-[#E3E1D8]">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-[#FF5A1F]/5 to-[#FF7A44]/5 border border-[#FF5A1F]/10 rounded-2xl p-8 md:p-12 shadow-sm">
            <div className="max-w-2xl mx-auto">
              <div className="inline-flex items-center gap-2 bg-[#FF5A1F]/10 px-4 py-1.5 rounded-full mb-4">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF5A1F] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FF5A1F]" />
                </span>
                <span className="text-xs font-medium text-[#FF5A1F] uppercase tracking-wider">
                  ¿Te ayudó este artículo?
                </span>
              </div>
              <h2
                className="text-3xl font-semibold text-[#1E2126]"
                style={{ fontFamily: FONT_DISPLAY }}
              >
                {portonesGuide ? "Cotiza el portón de tu proyecto" : "Cotiza tu proyecto ahora"}
              </h2>
              <p className="mt-3 text-[#565C63] max-w-xl mx-auto">
                {portonesGuide ? "Comparte las medidas del acceso, el distrito y el tipo de apertura para solicitar una propuesta." : "Cuéntanos tu idea y te ayudaremos a encontrar la mejor solución metalmecánica."}
              </p>
              <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link
                  href={formulario}
                  className="inline-flex items-center gap-2 bg-[#FF5A1F] px-8 py-4 text-sm font-semibold uppercase tracking-wide text-white shadow-lg shadow-[#FF5A1F]/20 transition-all hover:bg-[#FF7A44] hover:shadow-[#FF5A1F]/40 hover:-translate-y-1 rounded-lg w-full sm:w-auto justify-center"
                >
                  <PhoneCall className="h-4 w-4" />
                  Cotizar ahora
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <WhatsAppLink
                  href={whatsappUrl}
                  location={portonesGuide ? "blog-portones-final" : "final_cta"}
                  page={`blog-${post.slug}`}
                  className="inline-flex items-center gap-2 bg-[#25D366] px-8 py-4 text-sm font-semibold uppercase tracking-wide text-white shadow-lg shadow-[#25D366]/20 transition-all hover:bg-[#1FB855] hover:shadow-[#25D366]/40 hover:-translate-y-1 rounded-lg w-full sm:w-auto justify-center"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </WhatsAppLink>
              </div>
            </div>
          </div>
        </div>
      </section>
      )}

      {/* FIX MOBILE F3B: reglas limitadas al HTML del artículo, sin plugin typography. */}
      <style jsx global>{`
        .article-content {
          color: #1E2126 !important;
        }
        /* FIX SEO PORTONES: anclas visibles bajo el header fijo. */
        [id^="portones-seccion-"] {
          scroll-margin-top: 6rem;
        }
        .article-content h2 {
          font-family: var(--font-display, Oswald, ui-sans-serif, sans-serif) !important;
          font-size: 2rem !important;
          font-weight: 600 !important;
          margin-top: 2.5rem !important;
          margin-bottom: 1rem !important;
          color: #1E2126 !important;
          letter-spacing: -0.02em !important;
        }
        .article-content h3 {
          font-family: var(--font-display, Oswald, ui-sans-serif, sans-serif) !important;
          font-size: 1.5rem !important;
          font-weight: 600 !important;
          margin-top: 2rem !important;
          margin-bottom: 0.75rem !important;
          color: #1E2126 !important;
        }
        .article-content p {
          color: #565C63 !important;
          line-height: 1.8 !important;
          margin-bottom: 1.25rem !important;
        }
        .article-content ul {
          list-style: none !important;
          padding-left: 0 !important;
          margin: 1.5rem 0 !important;
        }
        .article-content ul li {
          padding-left: 1.75rem !important;
          position: relative !important;
          margin-bottom: 0.75rem !important;
          line-height: 1.6 !important;
          color: #565C63 !important;
        }
        .article-content ul li::before {
          content: "—" !important;
          position: absolute !important;
          left: 0 !important;
          color: #FF5A1F !important;
          font-weight: 600 !important;
        }
        .article-content strong {
          color: #1E2126 !important;
          font-weight: 600 !important;
        }
        .article-content a {
          color: #FF5A1F !important;
          text-decoration: none !important;
          transition: color 0.2s !important;
        }
        .article-content a:hover {
          text-decoration: underline !important;
        }
        .article-content blockquote {
          border-left: 4px solid #FF5A1F !important;
          padding-left: 1.5rem !important;
          margin: 1.5rem 0 !important;
          color: #565C63 !important;
          font-style: italic !important;
        }
        .article-content {
          min-width: 0;
          overflow-wrap: anywhere;
          word-break: break-word;
        }
        .article-content img {
          max-width: 100%;
          height: auto;
          border-radius: 0.125rem;
          margin: 1.5rem auto;
        }
        .article-content pre {
          max-width: 100%;
          overflow-x: auto;
          overflow-wrap: normal;
          word-break: normal;
          background: #14161A;
          color: #F7F7F4;
          padding: 1rem;
          border-radius: 0.125rem;
          font-family: var(--font-mono, monospace);
          font-size: 0.875rem;
          line-height: 1.5;
        }
        .article-content code {
          font-family: var(--font-mono, monospace);
          font-size: 0.875em;
          background: #EFEEE8;
          padding: 0.125rem 0.375rem;
          border-radius: 2px;
        }
        .article-content pre code {
          background: transparent;
          padding: 0;
        }
        .article-content table {
          display: block;
          width: 100%;
          max-width: 100%;
          overflow-x: auto;
          white-space: nowrap;
          border-collapse: collapse;
          margin: 1.5rem 0;
          font-size: 0.875rem;
        }
        .article-content th,
        .article-content td {
          padding: 0.5rem 0.75rem;
          border: 1px solid #E3E1D8;
          text-align: left;
        }
        .article-content th {
          background: #EFEEE8;
          font-weight: 600;
          color: #1E2126;
        }
        .article-content blockquote {
          padding: 0.5rem 1rem;
          background: #FFF8F3;
        }
        .article-content ol {
          list-style: decimal;
          padding-left: 1.5rem;
          margin: 1rem 0;
        }
        .article-content ol li {
          margin: 0.5rem 0;
          line-height: 1.7;
        }
        .article-content h4 {
          font-family: var(--font-display, Oswald, sans-serif);
          color: #1E2126;
          font-size: 1.25rem;
          margin: 2rem 0 1rem;
          line-height: 1.3;
        }
        .article-content h2,
        .article-content h3 {
          line-height: 1.3;
        }
        @media (min-width: 768px) {
          .article-content table {
            display: table;
            white-space: normal;
          }
        }
        @media (max-width: 640px) {
          .article-content h2 {
            font-size: 1.5rem !important;
          }
          .article-content h3 {
            font-size: 1.25rem !important;
          }
        }
      `}</style>
    </div>
  );
}
