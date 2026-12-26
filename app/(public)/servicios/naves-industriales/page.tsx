import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { SERVICIOS_SEO, buildServiceJsonLd } from "@/lib/servicios-seo";
import ExplorarNave from "./ExplorarNave";

const slug = "naves-industriales";
const seo = SERVICIOS_SEO[slug];
const base = "https://grupoludier.com";
const url = `${base}/servicios/${slug}`;

export const metadata: Metadata = {
  title: { absolute: seo.metaTitle }, description: seo.metaDescription,
  alternates: { canonical: url },
  openGraph: { type: "website", locale: "es_PE", title: seo.metaTitle, description: seo.metaDescription, url, images: [{ url: seo.ogImage, alt: "Estructura metálica de nave industrial" }] },
  twitter: { card: "summary_large_image", title: seo.metaTitle, description: seo.metaDescription, images: [seo.ogImage] },
};

// Una sola fuente para las migas visibles y las del JSON-LD.
const migas = [
  { nombre: "Inicio", href: "/" },
  { nombre: "Servicios", href: "/servicios" },
  { nombre: "Estructuras metálicas", href: "/servicios/estructuras-metalicas" },
  { nombre: "Naves industriales", href: `/servicios/${slug}` },
];

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: migas.map((m, i) => ({ "@type": "ListItem", position: i + 1, name: m.nombre, item: `${base}${m.href}` })),
};

const datos = [
  { titulo: "Ubicación y uso", texto: "Distrito de la obra y si será almacén, taller o planta." },
  { titulo: "Medidas", texto: "Ancho, largo y altura libre que necesitas." },
  { titulo: "Planos o metrados", texto: "Indica si ya los tienes y en qué etapa están." },
  { titulo: "Plazo y accesos", texto: "Fecha prevista de montaje y condiciones de ingreso a la obra." },
];

const preguntas = [
  { p: "¿Puedo cotizar si todavía no tengo planos?", r: "Puedes enviar tu consulta con el distrito, el uso y las medidas aproximadas, e indicar que aún no cuentas con planos." },
  { p: "¿Se puede ampliar una nave que ya está en funcionamiento?", r: "Requiere revisar las uniones con la estructura existente, los accesos que deben seguir operativos y los horarios disponibles para el montaje." },
  { p: "¿Qué se fabrica en taller y qué se instala en obra?", r: "Se define al revisar tus planos y las condiciones del terreno." },
];

const foco = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-500";

export default function NavesIndustriales() {
  return (
    <article className="bg-[#f6f5f0] text-[#202328]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([buildServiceJsonLd(slug), breadcrumbJsonLd]) }} />

      <header className="relative overflow-hidden bg-[#171b1f] text-white">
        <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.05] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:56px_56px]" />
        <div className="relative mx-auto max-w-7xl px-5 pb-14 pt-28 sm:px-8 lg:pb-20">
          <nav aria-label="Ruta de navegación" className="mb-8 text-sm text-gray-400">
            <ol className="flex flex-wrap gap-2">
              {migas.map((m, i) => (
                <li key={m.href} className="flex gap-2">
                  {i > 0 && <span aria-hidden>/</span>}
                  {i < migas.length - 1
                    ? <Link href={m.href} className={`hover:text-white ${foco}`}>{m.nombre}</Link>
                    : <span aria-current="page" className="text-white">{m.nombre}</span>}
                </li>
              ))}
            </ol>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-[4fr_5fr]">
            <div>
              <h1 className="max-w-xl text-balance text-4xl font-semibold leading-[1.04] tracking-tight sm:text-5xl xl:text-6xl">Naves industriales de estructura metálica en Lima</h1>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-gray-300">Fabricación y montaje para almacenes, talleres y plantas. Revisamos tus planos y las condiciones del terreno para definir qué se fabrica en taller y qué se instala en obra.</p>
              <a href="#cotizar-nave" className={`group mt-8 inline-flex min-h-12 items-center gap-3 rounded-sm bg-[#ff6128] px-6 font-semibold text-black transition-colors hover:bg-[#ff7d4d] ${foco}`}>
                Preparar mi cotización <ArrowRight aria-hidden size={18} className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
              </a>
            </div>
            <ExplorarNave />
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[5fr_4fr] lg:gap-20 lg:py-20">
        <section aria-labelledby="titulo-alcance">
          <h2 id="titulo-alcance" className="text-3xl font-semibold tracking-tight">¿Nave industrial nueva o ampliación?</h2>
          <h3 className="mt-7 text-xl font-semibold">Fabricación de una nave desde cero</h3>
          <p className="mt-2 leading-relaxed text-gray-700">En un almacén, la distribución de racks y los recorridos de carga ayudan a definir dónde conviene dejar espacios libres. En un taller o una planta, señala la ubicación de maquinaria, ingresos y zonas de operación. Estos datos permiten revisar el alcance de pórticos, cubierta y cerramientos en tus planos.</p>
          <h3 className="mt-6 text-xl font-semibold">Ampliación de una nave existente</h3>
          <p className="mt-2 leading-relaxed text-gray-700">Comparte el plano de la nave actual, las medidas del área que quieres incorporar y los horarios disponibles para el montaje. Las uniones con la estructura existente y los accesos que deben seguir operativos requieren una revisión específica.</p>
          <p className="mt-6 border-l-2 border-orange-600 pl-4">Si el trabajo se concentra en la cubierta, consulta la ficha de <Link href="/servicios/estructuras-metalicas-para-techos" className="font-semibold underline underline-offset-4">techos y coberturas metálicas</Link>.</p>
        </section>

        <section id="cotizar-nave" aria-labelledby="titulo-cotizar" className="scroll-mt-24 self-start border-t-4 border-[#ff6128] bg-white p-6 shadow-lg shadow-black/5 sm:p-8 lg:sticky lg:top-24">
          <h2 id="titulo-cotizar" className="text-2xl font-semibold">Cotiza tu nave industrial</h2>
          <p className="my-4 leading-relaxed text-gray-700">Elige el alcance y continúa al formulario. Incluye el distrito, ancho, largo, altura libre y fecha prevista. Si cuentas con planos o metrados, indícalo en tu consulta.</p>
          <form action="/contacto">
            <input type="hidden" name="servicio" value="Naves industriales" />
            <input type="hidden" name="from" value="ficha-naves-industriales" />
            <label htmlFor="alcance-nave" className="block font-semibold">Alcance del proyecto</label>
            <select id="alcance-nave" name="proyecto" className={`mt-2 min-h-12 w-full rounded-sm border border-gray-400 bg-white px-3 ${foco}`}>
              <option>Nave nueva</option>
              <option>Ampliación de nave existente</option>
            </select>
            <button type="submit" className={`mt-5 inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-sm bg-[#202328] px-5 font-semibold text-white transition-colors hover:bg-[#383c42] ${foco}`}>
              Continuar a cotización <ArrowRight aria-hidden size={18} />
            </button>
          </form>
        </section>
      </div>

      <section aria-labelledby="titulo-datos" className="border-y border-[#dcdad2] bg-white">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
          <h2 id="titulo-datos" className="text-3xl font-semibold tracking-tight">Datos para cotizar tu estructura metálica</h2>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {datos.map((d) => (
              <li key={d.titulo} className="border-t-2 border-[#202328] pt-4">
                <h3 className="font-semibold">{d.titulo}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{d.texto}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="titulo-preguntas" className="mx-auto max-w-3xl px-5 py-14 sm:px-8 lg:py-20">
        <h2 id="titulo-preguntas" className="text-3xl font-semibold tracking-tight">Preguntas sobre naves industriales</h2>
        <div className="mt-6 divide-y divide-gray-300 border-y border-gray-300">
          {preguntas.map((q) => (
            <details key={q.p} className="group">
              <summary className={`flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 font-semibold ${foco}`}>
                {q.p}
                <ChevronDown aria-hidden size={18} className="shrink-0 transition-transform group-open:rotate-180" />
              </summary>
              <p className="pb-5 leading-relaxed text-gray-700">{q.r}</p>
            </details>
          ))}
        </div>
      </section>
    </article>
  );
}