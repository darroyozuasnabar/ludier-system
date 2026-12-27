import Image from "next/image";
import { MessageCircle } from "lucide-react";
import WhatsAppLink from "@/components/public/WhatsAppLink";

type Props = {
  servicio: string;
  foto: string;
  fotoAlt: string;
  encuadre?: string;
  whatsappUrl: string;
  page: string;
};

export default function CotizacionRapida({ servicio, foto, fotoAlt, encuadre, whatsappUrl, page }: Props) {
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
    </section>
  );
}
