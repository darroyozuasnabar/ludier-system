"use client";

import { useState } from "react";
import Image from "next/image";
import { MessageCircle } from "lucide-react";
import WhatsAppLink from "@/components/public/WhatsAppLink";
import { getLandingPath, trackEvent } from "@/lib/analytics";

const campo =
  "mt-1 w-full rounded-sm border border-[#C9C6BB] bg-white px-3 py-3 text-base text-[#1E2126] focus-visible:outline-2 focus-visible:outline-[#FF5A1F]";

type Props = {
  servicio: string;
  origen: string;
  foto: string;
  fotoAlt: string;
  encuadre?: string;
  whatsappUrl: string;
  page: string;
};

export default function CotizacionRapida({ servicio, origen, foto, fotoAlt, encuadre, whatsappUrl, page }: Props) {
  const [estado, setEstado] = useState<"listo" | "enviando" | "enviado">("listo");
  const [error, setError] = useState("");

  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (estado === "enviando") return;
    const datos = new FormData(e.currentTarget);
    const leadId = crypto.randomUUID();
    const source = {
      landingPath: getLandingPath().slice(0, 500),
      currentPath: window.location.pathname.slice(0, 500),
      ctaSource: origen.slice(0, 100),
    };
    const evento = { leadId, source: source.landingPath, ctaSource: source.ctaSource, currentPath: source.currentPath };
    setEstado("enviando");
    setError("");
    trackEvent("form_submit", { ...evento, form_name: "cotizacion_rapida" });
    try {
      const res = await fetch("/api/contacto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: String(datos.get("nombre")).trim(),
          telefono: String(datos.get("telefono")).trim(),
          mensaje: String(datos.get("mensaje")).trim(),
          email: "",
          asunto: `Cotización: ${servicio}`.slice(0, 100),
          leadId,
          source,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success !== true) {
        throw new Error(data.errors?.[0]?.message || data.error || "No pudimos enviar tu consulta.");
      }
      trackEvent("generate_lead", { ...evento, value: 0, currency: "PEN" });
      setEstado("enviado");
    } catch (err) {
      trackEvent("form_error", { leadId });
      setError(err instanceof Error ? err.message : "No pudimos enviar tu consulta.");
      setEstado("listo");
    }
  }

  return (
    <section aria-labelledby="titulo-cotizar" className="border-t border-[#E3E1D8] bg-[#14161A] py-12">
      <div className="mx-auto grid max-w-4xl items-center gap-8 px-4 sm:px-6 md:grid-cols-2">
        <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
          <Image src={foto} alt={fotoAlt} fill sizes="(min-width: 768px) 420px, 100vw" className="object-cover" style={{ objectPosition: encuadre }} />
        </div>
        <div className="text-white">
          <h2 id="titulo-cotizar" className="text-3xl font-semibold text-white">
            Cotiza tus {servicio.toLowerCase()} por WhatsApp
          </h2>
          <p className="mt-3 leading-relaxed text-[#D4D2C9]">
            Mándanos una foto del lugar, las medidas aproximadas y tu distrito. Seguimos los detalles contigo por el chat.
          </p>
          <WhatsAppLink href={whatsappUrl} location={`blog-bloque-${page}`} page={page} className="mt-5 flex min-h-14 w-full items-center justify-center gap-3 rounded-sm bg-[#25D366] px-6 py-4 text-lg font-semibold text-[#14161A]">
            <MessageCircle className="h-6 w-6" aria-hidden /> Escribir por WhatsApp
          </WhatsAppLink>
        </div>
      </div>
      <details className="mx-auto mt-8 max-w-xl px-4 sm:px-6">
        <summary className="min-h-11 cursor-pointer text-center text-sm text-[#D4D2C9] underline underline-offset-4">
          ¿Sin WhatsApp? Déjanos tu celular
        </summary>
        <div className="mt-4 rounded-sm bg-[#F7F7F4] p-5">
        {estado === "enviado" ? (
          <p role="status" className="mt-4 text-[#1E2126]">Recibimos tu consulta. Te contactaremos al celular que dejaste.</p>
        ) : (
          <form onSubmit={enviar} className="mt-4 space-y-4">
            <label className="block text-sm font-semibold text-[#1E2126]">
              Nombre
              <input name="nombre" required minLength={2} maxLength={100} autoComplete="name" className={campo} />
            </label>
            <label className="block text-sm font-semibold text-[#1E2126]">
              Celular
              <input name="telefono" type="tel" required minLength={9} maxLength={20} autoComplete="tel" className={campo} />
            </label>
            <label className="block text-sm font-semibold text-[#1E2126]">
              ¿Qué necesitas?
              <textarea name="mensaje" required minLength={10} maxLength={2000} rows={3} placeholder="Medidas aproximadas y distrito" className={campo} />
            </label>
            {error && <p role="alert" className="text-sm text-[#A32D0B]">{error}</p>}
            <button type="submit" disabled={estado === "enviando"} className="min-h-11 w-full rounded-sm bg-[#FF5A1F] px-5 py-3 font-semibold text-[#14161A] disabled:opacity-60">
              {estado === "enviando" ? "Enviando…" : "Pedir cotización"}
            </button>
            <p className="text-xs text-[#565C63]">
              Usaremos tus datos para responder esta consulta. <a href="/privacidad" className="underline">Política de privacidad</a>.
            </p>
          </form>
        )}
        </div>
      </details>
    </section>
  );
}
