import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SERVICIOS_SEO, buildBreadcrumbJsonLd, buildServiceJsonLd } from "@/lib/servicios-seo";
import ExplorarNave from "./ExplorarNave";

const slug = "naves-industriales";
const seo = SERVICIOS_SEO[slug];
const url = "https://grupoludier.com/servicios/naves-industriales";
export const metadata: Metadata = {
  title: { absolute: seo.metaTitle }, description: seo.metaDescription,
  alternates: { canonical: url },
  openGraph: { type: "website", locale: "es_PE", title: seo.metaTitle, description: seo.metaDescription, url, images: [seo.ogImage] },
  twitter: { card: "summary_large_image", title: seo.metaTitle, description: seo.metaDescription, images: [seo.ogImage] },
};

export default function NavesIndustriales() {
  return (
    <article className="bg-[#f6f5f0] text-[#202328]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([buildServiceJsonLd(slug), buildBreadcrumbJsonLd(slug)]) }} />
      <header className="bg-[#171b1f] text-white">
        <div className="mx-auto max-w-7xl px-5 pb-14 pt-28 sm:px-8 lg:pb-20">
          <nav aria-label="Ruta de navegación" className="mb-8 flex flex-wrap gap-2 text-sm text-gray-300"><Link href="/servicios">Servicios</Link> / <Link href="/servicios/estructuras-metalicas">Estructuras metálicas</Link> / Naves industriales</nav>
          <div className="grid items-center gap-8 lg:grid-cols-[4fr_5fr]">
            <div>
              <h1 className="max-w-xl text-4xl font-semibold leading-[1.04] tracking-tight sm:text-5xl xl:text-6xl">Naves industriales de estructura metálica en Lima</h1>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-gray-300">Fabricación y montaje para almacenes, talleres y plantas. Revisamos tus planos y las condiciones del terreno para definir qué se fabrica en taller y qué se instala en obra.</p>
              <a href="#cotizar-nave" className="mt-7 inline-flex items-center gap-3 bg-[#ff6128] px-5 py-3 font-semibold text-black">Preparar mi cotización <ArrowRight size={18} /></a>
            </div>
            <ExplorarNave />
          </div>
        </div>
      </header>
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[5fr_4fr] lg:gap-20 lg:py-20">
        <section>
          <h2 className="text-3xl font-semibold">¿Nave nueva o ampliación?</h2>
          <h3 className="mt-7 text-xl font-semibold">Una nave desde cero</h3>
          <p className="mt-2 leading-relaxed">En un almacén, la distribución de racks y los recorridos de carga ayudan a definir dónde conviene dejar espacios libres. En un taller o una planta, señala la ubicación de maquinaria, ingresos y zonas de operación. Estos datos permiten revisar el alcance de pórticos, cubierta y cerramientos en tus planos.</p>
          <h3 className="mt-6 text-xl font-semibold">Ampliar una instalación existente</h3>
          <p className="mt-2 leading-relaxed">Comparte el plano de la nave actual, las medidas del área que quieres incorporar y los horarios disponibles para el montaje. Las uniones con la estructura existente y los accesos que deben seguir operativos requieren una revisión específica.</p>
          <p className="mt-6 border-l-2 border-orange-600 pl-4">Si el trabajo se concentra en la cubierta, consulta la ficha de <Link href="/servicios/estructuras-metalicas-para-techos" className="font-semibold underline underline-offset-4">techos y coberturas metálicas</Link>.</p>
        </section>
        <section id="cotizar-nave" className="scroll-mt-24 self-start border-t-4 border-[#ff6128] bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-2xl font-semibold">Cotiza tu nave industrial</h2>
          <p className="my-4 leading-relaxed">Elige el alcance y continúa al formulario. Incluye el distrito, ancho, largo, altura libre y fecha prevista. Si cuentas con planos o metrados, indícalo en tu consulta.</p>
          <form action="/contacto">
            <input type="hidden" name="servicio" value="Naves industriales" />
            <input type="hidden" name="from" value="ficha-naves-industriales" />
            <label htmlFor="alcance-nave" className="block font-semibold">Alcance del proyecto</label>
            <select id="alcance-nave" name="proyecto" className="mt-2 min-h-12 w-full border border-gray-400 bg-white px-3"><option>Nave nueva</option><option>Ampliación de nave existente</option></select>
            <button className="mt-5 inline-flex min-h-12 items-center gap-3 bg-[#202328] px-5 font-semibold text-white">Continuar a cotización <ArrowRight size={18} /></button>
          </form>
        </section>
      </div>
    </article>
  );
}
