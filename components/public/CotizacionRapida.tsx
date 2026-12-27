"use client";

import { useState } from "react";
import { getLandingPath, trackEvent } from "@/lib/analytics";

const campo =
  "mt-1 w-full rounded-sm border border-[#C9C6BB] bg-white px-3 py-3 text-base text-[#1E2126] focus-visible:outline-2 focus-visible:outline-[#FF5A1F]";

export default function CotizacionRapida({ servicio, origen }: { servicio: string; origen: string }) {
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
    <section id="cotizar" aria-labelledby="titulo-cotizar" className="scroll-mt-24 border-t border-[#E3E1D8] bg-[#EFEEE8] py-12">
      <div className="mx-auto max-w-xl px-4 sm:px-6">
        <h2 id="titulo-cotizar" className="text-2xl font-semibold text-[#1E2126]">
          Pide tu cotización de {servicio.toLowerCase()}
        </h2>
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
    </section>
  );
}
