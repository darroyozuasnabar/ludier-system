"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { notFound, useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Shield,
  Gauge,
  DoorOpen,
  HardHat,
  Wrench,
  CheckCircle,
  Clock,
  PhoneCall,
  ShieldCheck,
  Users,
  Truck,
  Zap,
  Award,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from "lucide-react";

const FONT_DISPLAY = "var(--font-display, Oswald, ui-sans-serif, sans-serif)";
const FONT_BODY =
  "var(--font-body, Inter, ui-sans-serif, system-ui, sans-serif)";
const FONT_MONO = 'var(--font-mono, "JetBrains Mono", ui-monospace, monospace)';
const SUBSERVICIO_IMAGE_SIZES = "(min-width: 1280px) 390px, (min-width: 1024px) 32vw, (min-width: 768px) 48vw, calc(100vw - 32px)";

const WHATSAPP_INOX_URL = `https://wa.me/51965391256?text=${encodeURIComponent(
  "Hola LUDIER, vengo de la web y quiero cotizar barandas de acero inoxidable para mi obra. ¿Me pueden ayudar?",
)}`;

const WHATSAPP_CHUTES_URL = `https://wa.me/51965391256?text=${encodeURIComponent(
  "Hola LUDIER, vengo de la web y quiero cotizar chutes metálicos para mi obra. ¿Me pueden ayudar?",
)}`;

// Convierte "Estructuras para azotea" → "estructuras-para-azotea"
// para usarlo como id de ancla desde las fichas B2B.
function slugifySubcategoria(nombre: string): string {
  return nombre
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, "-")
    .replace(/[()]/g, "");
}

// ============================================================
// TIPOS
// ============================================================

type SubServicio = {
  nombre: string;
  descripcion: string;
  imagenes: string[];
};

type Categoria = {
  slug: string;
  icon: any;
  title: string;
  description: string;
  subServicios: SubServicio[];
  image: string;
  tag: string;
  beneficios: string[];
};

// ============================================================
// COMPONENTE DE CARRUSEL
// ============================================================

function ImageCarousel({
  imagenes,
  nombre,
  autoplayDelay = 4000,
}: {
  imagenes: string[];
  nombre: string;
  autoplayDelay?: number;
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovering, setIsHovering] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const totalImages = imagenes.length;
  const isMultiple = totalImages > 1;

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % totalImages);
  }, [totalImages]);

  const goToPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + totalImages) % totalImages);
  }, [totalImages]);

  const goToIndex = (index: number) => {
    setCurrentIndex(index);
  };

  useEffect(() => {
    if (!isMultiple || !isPlaying || isHovering) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      return;
    }

    intervalRef.current = setInterval(goToNext, autoplayDelay);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isMultiple, isPlaying, isHovering, goToNext, autoplayDelay]);

  if (!isMultiple) {
    return (
      <div className="relative h-48 overflow-hidden bg-[#14161A]">
        <Image
          src={imagenes[0]}
          alt={nombre}
          fill
          sizes={SUBSERVICIO_IMAGE_SIZES}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      </div>
    );
  }

  return (
    <div
      className="relative h-48 overflow-hidden bg-[#14161A]"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      <div
        className="flex h-full transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {imagenes.map((img, idx) => (
          <div key={idx} className="min-w-full h-full relative flex-shrink-0">
            <Image
              src={img}
              alt={`${nombre} - imagen ${idx + 1}`}
              fill
              sizes={SUBSERVICIO_IMAGE_SIZES}
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          </div>
        ))}
      </div>

      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
        {imagenes.map((_, idx) => (
          <button
            key={idx}
            onClick={() => goToIndex(idx)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              idx === currentIndex
                ? "w-6 bg-[#FF5A1F]"
                : "w-1.5 bg-white/50 hover:bg-white/80"
            }`}
            aria-label={`Ir a imagen ${idx + 1}`}
          />
        ))}
      </div>

      <button
        onClick={(e) => {
          e.stopPropagation();
          goToPrev();
        }}
        className="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-black/50 hover:bg-black/70 flex items-center justify-center text-white transition-all hover:scale-110"
        aria-label="Anterior"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>
      <button
        onClick={(e) => {
          e.stopPropagation();
          goToNext();
        }}
        className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-black/50 hover:bg-black/70 flex items-center justify-center text-white transition-all hover:scale-110"
        aria-label="Siguiente"
      >
        <ChevronRight className="h-4 w-4" />
      </button>

      <div className="absolute top-2 right-2 z-10 bg-black/60 text-white text-[10px] font-medium px-2 py-0.5 rounded-sm">
        {currentIndex + 1} / {totalImages}
      </div>

      <button
        onClick={(e) => {
          e.stopPropagation();
          setIsPlaying(!isPlaying);
        }}
        className="absolute top-2 left-2 z-10 w-7 h-7 rounded-full bg-black/50 hover:bg-black/70 flex items-center justify-center text-white transition-all hover:scale-110"
        aria-label={isPlaying ? "Pausar" : "Reproducir"}
      >
        {isPlaying ? (
          <Pause className="h-3.5 w-3.5" />
        ) : (
          <Play className="h-3.5 w-3.5 ml-0.5" />
        )}
      </button>
    </div>
  );
}

// ============================================================
// DATOS DE CATEGORÍAS
// ============================================================

const categorias: Categoria[] = [
  // ==========================================================
  // 1. ESTRUCTURAS METÁLICAS
  // ==========================================================
  {
    slug: "estructuras-metalicas",
    icon: Building2,
    title: "Estructuras Metálicas",
    description:
      "Como fabricante de estructuras metálicas en Lima, diseñamos e instalamos estructuras para techos, coberturas y azoteas con los más altos estándares de calidad.",
    image: "/img/estructurasMetalicas.png",
    tag: "11 servicios",
    beneficios: [
      "Resistencia estructural certificada",
      "Acabados anticorrosivos de alta durabilidad",
      "Fabricación con acero de primera calidad",
      "Instalación precisa por técnicos especializados",
    ],
    subServicios: [
      {
        nombre: "Estructuras para azotea",
        descripcion:
          "Fabricamos e instalamos estructuras metálicas para azoteas, diseñadas para soportar cargas y condiciones climáticas extremas. Ideales para instalación de tanques, equipos de aire acondicionado, paneles solares y sistemas de telecomunicaciones.",
        imagenes: ["/img/EstructurasAzotea.png"],
      },
      {
        nombre: "Coberturas metálicas",
        descripcion:
          "Coberturas ligeras y resistentes para techos, estacionamientos, patios y áreas de descanso. Diseñadas con perfiles de acero galvanizado que garantizan durabilidad y protección contra la intemperie.",
        imagenes: ["/img/coberturasMetalicas.jpg"],
      },
      {
        nombre: "Techos metálicos",
        descripcion:
          "Techos metálicos con paneles de alta calidad que ofrecen excelente aislación térmica y acústica. Perfectos para naves industriales, centros comerciales y edificios residenciales.",
        imagenes: ["/img/techosMetalicos.jpg", "/img/techosmetálicos_img2.jpg"],
      },
      {
        nombre: "Marquesinas",
        descripcion:
          "Marquesinas metálicas diseñadas para proteger accesos, entradas de vehículos y zonas de carga. Fabricadas con acero estructural y acabado anticorrosivo, garantizando larga vida útil.",
        imagenes: ["/img/Marquesinas_Metalicas.jpg"],
      },
      {
        nombre: "Plataformas metálicas",
        descripcion:
          "Plataformas de trabajo y acceso, fabricadas con perfiles de acero de alta resistencia. Ideales para mantenimiento industrial, pasarelas de acceso, escaleras de servicio y soporte de equipos.",
        imagenes: [
          "/img/Plataformas-metalicas.jpg",
          "/img/Plataformas-metalicas_img2.jpeg",
        ],
      },
      {
        nombre: "Soportes metálicos",
        descripcion:
          "Soportes estructurales para tuberías, ductos, equipos de climatización y sistemas de energía. Diseñados con precisión para garantizar estabilidad y seguridad en cualquier instalación.",
        imagenes: ["/img/SoportesMetalicos.jpg"],
      },
      {
        nombre: "Vigas metálicas",
        descripcion:
          "Vigas de acero estructural para construcciones de gran altura y grandes luces. Fabricadas bajo estrictos controles dimensionales y soldadura certificada.",
        imagenes: ["/img/vigasMetalicas.jpg"],
      },
      {
        nombre: "Estructuras especiales",
        descripcion:
          "Diseñamos soluciones estructurales a medida para proyectos con requisitos particulares: estadios, puentes, pasarelas, pérgolas y elementos arquitectónicos de gran envergadura.",
        imagenes: ["/img/Estructuras_especiales.jpg"],
      },
      {
        nombre: "Estructuras para paneles solares",
        descripcion:
          "Estructuras metálicas diseñadas específicamente para el montaje de paneles solares, optimizando la inclinación y orientación para máxima eficiencia energética.",
        imagenes: ["/img/estructuraPanelesSolares.png"],
      },
      {
        nombre: "Cuartos metálicos para equipos",
        descripcion:
          "Cuartos modulares metálicos para alojar equipos eléctricos, bombas, generadores y sistemas de climatización. Ofrecen protección contra agentes externos y fácil acceso para mantenimiento.",
        imagenes: ["/img/cuartosMetalicos.jpg"],
      },
      {
        nombre: "Jaulas metálicas",
        descripcion:
          "Jaulas de seguridad para almacenamiento de materiales, protección de equipos y resguardo de áreas sensibles. Fabricadas con malla electrosoldada y perfiles de acero de alta resistencia.",
        imagenes: [
          "/img/Jaulas_metálicas.jpg",
          "/img/Jaulas_metálicas_img2.png",
          "/img/Jaulas_metálicas_img3.jpg",
        ],
      },
    ],
  },

  // ==========================================================
  // 2. BARANDAS Y PASAMANOS
  // ==========================================================
  {
    slug: "barandas-pasamanos",
    icon: Shield,
    title: "Barandas y Pasamanos",
    description:
      "Fabricación e instalación de barandas metálicas y de acero inoxidable para balcones, escaleras y terrazas. Resistencia a la intemperie y diseño a medida para proyectos residenciales y comerciales.",
    image: "/img/Barandasmetálicas.png",
    tag: "9 servicios",
    beneficios: [
      "Diseño personalizado según proyecto",
      "Acabados gloss mate, epóxicos y electrostáticos",
      "Instalación con anclajes de alta resistencia",
      "Cumplimiento de normas de seguridad",
    ],
    subServicios: [
      {
        nombre: "Barandas de Acero Inoxidable (Grado 304)",
        descripcion:
          "Fabricación e instalación de barandas de acero inoxidable para proyectos de alta exigencia. Ideales para balcones costeros y zonas de alta humedad. Resistencia superior a la corrosión, acabados brillantes o satinados y cumplimiento de normativas de seguridad. Proveedor para constructoras.",
        imagenes: ["/img/barandaBalcones.jpg"],
      },
      {
        nombre: "Barandas metálicas",
        descripcion:
          "Barandas de seguridad y decorativas fabricadas con acero de alta calidad, ideales para balcones, escaleras, terrazas y pasarelas.",
        imagenes: ["/img/Barandasmetálicas.png"],
      },
      {
        nombre: "Barandas para balcones",
        descripcion:
          "Diseñamos barandas para balcones que combinan seguridad y estética, con acabados de alta calidad y resistencia a la intemperie.",
        imagenes: ["/img/Qantua1_foto2.jpg"],
      },
      {
        nombre: "Barandas de escaleras",
        descripcion:
          "Barandas para escaleras interiores y exteriores, fabricadas con perfiles de acero y acabados profesionales que garantizan durabilidad.",
        imagenes: ["/img/escaleras-de-emergencia.jpg"],
      },
      {
        nombre: "Barandas de azotea",
        descripcion:
          "Barandas de protección para azoteas, diseñadas para cumplir con las normativas de seguridad en alturas, con acabados anticorrosivos.",
        imagenes: ["/img/EstructurasAzotea.png"],
      },
      {
        nombre: "Barandas de seguridad",
        descripcion:
          "Soluciones de barandas de seguridad para áreas industriales, comerciales y residenciales, con diseño robusto y alta resistencia.",
        imagenes: ["/img/BarandasdeSeguridad.png"],
      },
      {
        nombre: "Pasamanos metálicos",
        descripcion:
          "Pasamanos metálicos para escaleras, rampas y pasillos, con diseño ergonómico y acabados de alta calidad.",
        imagenes: ["/img/PasmanosMetalicos.jpg"],
      },
      {
        nombre: "Pasamanos para escaleras de emergencia",
        descripcion:
          "Pasamanos especiales para escaleras de emergencia, diseñados para evacuación rápida y segura.",
        imagenes: ["/img/PasamanosEscaleras_de_Emergencia.webp"],
      },
      {
        nombre: "Pasamanos adosados a muro",
        descripcion:
          "Pasamanos fijados directamente a muros, ideales para rampas, pasillos y áreas de circulación.",
        imagenes: ["/img/PasamanosAdosadosAMuro.jpg"],
      },
    ],
  },

  // ==========================================================
  // 3. ESCALERAS METÁLICAS
  // ==========================================================
  {
    slug: "escaleras-metalicas",
    icon: Gauge,
    title: "Escaleras Metálicas",
    description:
      "Fabricamos soluciones metálicas para acceso, circulación y evacuación, adaptadas a cada proyecto y normativa.",
    image: "/img/escalerasMetalicas.jpg",
    tag: "6 servicios",
    beneficios: [
      "Diseño estructural certificado",
      "Pasamanos y barandas integradas",
      "Acabado profesional con pintura electrostática",
      "Instalación en obra por técnicos especializados",
    ],
    subServicios: [
      {
        nombre: "Escaleras metálicas",
        descripcion:
          "Fabricamos escaleras metálicas para todo tipo de proyectos, con diseño estructural y acabados de alta calidad.",
        imagenes: ["/img/escalerasMetalicas.jpg"],
      },
      {
        nombre: "Escaleras de emergencia",
        descripcion:
          "Escaleras de evacuación diseñadas para cumplir con las normativas de seguridad, con pasamanos integrados.",
        imagenes: ["/img/escaleras-de-emergencia.jpg"],
      },
      {
        nombre: "Escaleras marineras",
        descripcion:
          "Escaleras marineras para acceso a espacios confinados y áreas técnicas, fabricadas con perfiles de acero robustos.",
        imagenes: [
          "/img/escalerasMarineras_img1.jpg",
          "/img/escalerasMarineras_img2.jpg",
          "/img/escalerasMarineras_img3.jpg",
        ],
      },
      {
        nombre: "Escaleras industriales",
        descripcion:
          "Escaleras industriales para plantas de producción, almacenes y naves, con diseño ergonómico y alta resistencia.",
        imagenes: ["/img/escalerasIndustriales.webp"],
      },
      {
        nombre: "Plataformas con escaleras",
        descripcion:
          "Plataformas de acceso con escaleras integradas, ideales para mantenimiento de equipos y áreas elevadas.",
        imagenes: [
          "/img/PlataformasEscaleras_img1.png",
          "/img/PlataformasEscaleras_img2.png",
        ],
      },
      {
        nombre: "Accesos técnicos",
        descripcion:
          "Soluciones de acceso para espacios técnicos, cuartos de máquinas y áreas de servicio.",
        imagenes: [
          "/img/Escotillas_AccesoDirecto.jpg",
          "/img/Compuertas_AccesoDirecto_img2.webp",
        ],
      },
    ],
  },

  // ==========================================================
  // 4. PUERTAS, PORTONES Y CERRAMIENTOS
  // ==========================================================
  {
    slug: "puertas-portones",
    icon: DoorOpen,
    title: "Puertas, Portones y Cerramientos",
    description:
      "Desarrollamos soluciones de seguridad y control de accesos para edificaciones y proyectos de infraestructura.",
    image: "/img/portones.jpeg",
    tag: "7 servicios",
    beneficios: [
      "Diseño robusto y duradero",
      "Sistemas de apertura manual y automática",
      "Acabados anticorrosivos de alta calidad",
      "Instalación profesional y rápida",
    ],
    subServicios: [
      {
        nombre: "Portones metálicos",
        descripcion:
          "Portones de acero para accesos vehiculares y peatonales, con diseño personalizado y sistemas de apertura eficientes.",
        imagenes: ["/img/portones.jpeg"],
      },
      {
        nombre: "Puertas metálicas",
        descripcion:
          "Puertas metálicas para interiores y exteriores, con acabados de alta calidad y resistencia a la intemperie.",
        imagenes: ["/img/puertasMetalicas.jpg"],
      },
      {
        nombre: "Puertas cortafuego",
        descripcion:
          "Puertas cortafuego certificadas, diseñadas para contener incendios y cumplir con las normativas de seguridad.",
        imagenes: ["/img/puertasCortafuego.jpg"],
      },
      {
        nombre: "Cercos metálicos",
        descripcion:
          "Cercos perimetrales de acero para delimitación y seguridad de propiedades, con diseños elegantes y resistentes.",
        imagenes: ["/img/cercosPerimetricos.jpg"],
      },
      {
        nombre: "Cerramientos industriales",
        descripcion:
          "Cerramientos para naves y plantas industriales, fabricados con perfiles de acero de alta resistencia.",
        imagenes: ["/img/cerramientosIndustriales.jpg"],
      },
      {
        nombre: "Protección perimetral",
        descripcion:
          "Soluciones de protección perimetral para áreas sensibles, con mallas de seguridad y barreras metálicas.",
        imagenes: ["/img/proteccionPerimetral.jpg"],
      },
      {
        nombre: "Mallas de seguridad",
        descripcion:
          "Mallas de acero para protección de espacios abiertos, escaleras y áreas de alto riesgo.",
        imagenes: ["/img/mallasSeguridad.webp"],
      },
    ],
  },

  // ==========================================================
  // 5. CERCOS Y PROTECCIONES PARA OBRA
  // ==========================================================
  {
    slug: "cercos-cerramientos",
    icon: HardHat,
    title: "Cercos y protecciones para obra",
    description:
      "Fabricamos e instalamos cercos perimetrales, cerramientos temporales y protecciones provisionales para obras. También atendemos adecuaciones, montajes y refuerzos según los requerimientos de tu proyecto.",
    image: "/img/cercosPerimetricos.jpg",
    tag: "8 servicios",
    beneficios: [
      "Soluciones temporales y permanentes",
      "Montaje rápido en obra",
      "Adaptación a cualquier requerimiento",
      "Seguridad y cumplimiento de plazos",
    ],
    subServicios: [
      {
        nombre: "Chutes metálicos",
        descripcion:
          "Sistemas de evacuación de residuos para edificios en construcción, fabricados con acero galvanizado y fácil instalación.",
        imagenes: ["/img/chutesMetalicos.webp"],
      },
      {
        nombre: "Cerramientos temporales",
        descripcion:
          "Cerramientos provisionales para obras, con paneles modulares de fácil montaje y desmontaje.",
        imagenes: ["/img/cerramientosTemporales.jpg"],
      },
      {
        nombre: "Barandas provisionales",
        descripcion:
          "Barandas de seguridad para andamios y áreas de trabajo, con instalación rápida y cumplimiento de normativas.",
        imagenes: ["/img/barandasProvisionales.jpeg"],
      },
      {
        nombre: "Protecciones para obra",
        descripcion:
          "Elementos de protección para áreas de riesgo, como cubrimientos de huecos y barandas perimetrales.",
        imagenes: ["/img/proteccionesObra.webp"],
      },
      {
        nombre: "Adecuaciones metálicas",
        descripcion:
          "Soluciones metálicas personalizadas para adaptar espacios existentes a nuevas necesidades constructivas.",
        imagenes: ["/img/estructurasMetalicas.png"],
      },
      {
        nombre: "Modificaciones en obra",
        descripcion:
          "Trabajos de modificación y refuerzo de estructuras metálicas durante la ejecución del proyecto.",
        imagenes: ["/img/modificacionesObra.jpg"],
      },
      {
        nombre: "Montajes especiales",
        descripcion:
          "Montaje de estructuras complejas y elementos metálicos que requieren precisión y planificación detallada.",
        imagenes: ["/img/montajes.jpg"],
      },
      {
        nombre: "Refuerzos estructurales",
        descripcion:
          "Refuerzos metálicos para aumentar la capacidad de carga de estructuras existentes.",
        imagenes: ["/img/refuerzosEstructurales.webp"],
      },
    ],
  },

  // ==========================================================
  // 6. FABRICACIÓN A MEDIDA
  // ==========================================================
  {
    slug: "fabricacion-medida",
    icon: Wrench,
    title: "Fabricación a Medida",
    description:
      "Desarrollamos soluciones metálicas personalizadas de acuerdo con planos, especificaciones técnicas y requerimientos del cliente.",
    image: "/img/soldaduraPersonalizada.jpg",
    tag: "8 servicios",
    beneficios: [
      "Diseño según plano del cliente",
      "Fabricación en taller propio",
      "Acabados de alta calidad",
      "Entrega en plazos acordados",
    ],
    subServicios: [
      {
        nombre: "Rejillas metálicas",
        descripcion:
          "Rejillas de acero para pisos, pasarelas y áreas de drenaje, fabricadas con perfiles de alta resistencia.",
        imagenes: [
          "/img/rejillasMetalicas.jpg",
          "/img/rejillasMetalicas_img2.jpg",
        ],
      },
      {
        nombre: "Sumideros metálicos",
        descripcion:
          "Sumideros de acero para sistemas de drenaje, con diseño eficiente y acabados anticorrosivos.",
        imagenes: ["/img/sumiderosMetálicos.png"],
      },
      {
        nombre: "Tapas metálicas",
        descripcion:
          "Tapas de acero para registros, cámaras y pozos, con sistemas de seguridad y fácil acceso.",
        imagenes: ["/img/tapasMetalicas.jpg"],
      },
      {
        nombre: "Bastidores",
        descripcion:
          "Bastidores metálicos para soporte de equipos y sistemas, fabricados a medida según requerimientos.",
        imagenes: ["/img/bastidores.jpg"],
      },
      {
        nombre: "Racks",
        descripcion:
          "Racks de almacenamiento industrial, con diseño modular y alta capacidad de carga.",
        imagenes: ["/img/racksMetalicos.jpg"],
      },
      {
        nombre: "Soportes especiales",
        descripcion:
          "Soportes personalizados para tuberías, ductos y equipos, adaptados a cada necesidad.",
        imagenes: ["/img/SoportesMetalicos.jpg"],
      },
      {
        nombre: "Elementos metálicos personalizados",
        descripcion:
          "Fabricación de cualquier elemento metálico según plano, desde piezas pequeñas hasta estructuras complejas.",
        imagenes: ["/img/ElementosPersonalizados.png"],
      },
      {
        nombre: "Fabricación según planos",
        descripcion:
          "Servicio de fabricación exacta a partir de planos proporcionados por el cliente, con control de calidad riguroso.",
        imagenes: ["/img/modificacionesObra.jpg"],
      },
    ],
  },
];

// ============================================================
// COMPONENTES
// ============================================================

function CornerMarks({ active = false }: { active?: boolean }) {
  const base =
    "pointer-events-none absolute h-3 w-3 transition-all duration-500";
  const border = active
    ? "border-[#FF5A1F] opacity-100"
    : "border-[#3A3F45] opacity-50";
  return (
    <>
      <span
        className={`${base} left-3 top-3 border-l-2 border-t-2 ${border}`}
      />
      <span
        className={`${base} right-3 top-3 border-r-2 border-t-2 ${border}`}
      />
      <span
        className={`${base} bottom-3 left-3 border-b-2 border-l-2 ${border}`}
      />
      <span
        className={`${base} bottom-3 right-3 border-b-2 border-r-2 ${border}`}
      />
    </>
  );
}

function useScrollReveal<T extends HTMLElement>(threshold = 0.12) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold, rootMargin: "-60px 0px -60px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
}

// ============================================================
// PÁGINA DE DETALLE
// ============================================================

export default function ServicioDetalleClient({ slug }: { slug: string }) {
  const router = useRouter();

  const categoria = categorias.find((c) => c.slug === slug);

  if (!categoria) {
    notFound();
  }

  const Icon = categoria.icon;
  const { ref: heroRef, inView: heroInView } =
    useScrollReveal<HTMLDivElement>(0.1);
  const { ref: gridRef, inView: gridInView } =
    useScrollReveal<HTMLDivElement>(0.1);
  const { ref: ctaRef, inView: ctaInView } =
    useScrollReveal<HTMLDivElement>(0.1);

  const isRichSubServicios =
    categoria.subServicios.length > 0 &&
    typeof categoria.subServicios[0] === "object" &&
    "imagenes" in categoria.subServicios[0];

  // ============================================================
  // DETECCIÓN DE TARJETA ACTIVA POR ANCLA (funciona con SPA)
  // ============================================================
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const syncFromHash = () => {
      const raw = window.location.hash.replace("#", "");
      setActiveId(decodeURIComponent(raw));
    };

    // Sincroniza al montar y en cada cambio de hash (clicks en SPA)
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);

    // Fallback: algunos routers no disparan hashchange; escuchamos clicks en <a href="#...">
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a[href*="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const href = anchor.getAttribute("href") || "";
      const hashIndex = href.indexOf("#");
      if (hashIndex === -1) return;
      const id = href.slice(hashIndex + 1);
      if (id) {
        // Esperamos al siguiente frame para que Next termine la navegación
        requestAnimationFrame(() => setActiveId(decodeURIComponent(id)));
      }
    };
    document.addEventListener("click", handleClick);

    // Si ya venimos con hash en la URL, hacemos scroll suave tras montar
    const initialHash = window.location.hash.replace("#", "");
    let scrollTimeout: ReturnType<typeof setTimeout> | null = null;
    if (initialHash) {
      const el = document.getElementById(decodeURIComponent(initialHash));
      if (el) {
        // Pequeño delay para que el layout (imágenes) se estabilice
        scrollTimeout = setTimeout(() => {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 120);
      }
    }

    return () => {
      window.removeEventListener("hashchange", syncFromHash);
      document.removeEventListener("click", handleClick);
      if (scrollTimeout) clearTimeout(scrollTimeout);
    };
  }, []);

  return (
    <div
      className="min-h-screen bg-[#F7F7F4]"
      style={{ fontFamily: FONT_BODY }}
    >
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#14161A] py-24 lg:py-32">
        <div className="pointer-events-none absolute inset-0 opacity-[0.03] bg-[url('/img/grid-pattern.svg')] bg-repeat" />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(115deg, #C7CBD1 0px, #C7CBD1 1px, transparent 1px, transparent 64px)",
          }}
        />
        <div
          className="pointer-events-none absolute -left-32 top-1/2 h-[500px] w-[500px] -translate-y-1/2 rounded-full opacity-[0.06]"
          style={{
            background: "radial-gradient(circle, #FF5A1F 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute top-0 left-0 right-0 h-[4px]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(135deg, #FF5A1F 0px, #FF5A1F 14px, #14161A 14px, #14161A 28px)",
          }}
        />

        <div
          ref={heroRef}
          className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
          style={{
            opacity: heroInView ? 1 : 0,
            transform: heroInView ? "translateY(0)" : "translateY(30px)",
            transition:
              "opacity 700ms cubic-bezier(0.16,1,0.3,1), transform 700ms cubic-bezier(0.16,1,0.3,1)",
          }}
        >
          <Link
            href="/servicios"
            className="inline-flex items-center gap-2 text-sm text-[#8A8F96] hover:text-[#FF5A1F] transition-colors mb-6"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver a servicios
          </Link>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span
                className="inline-flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.22em] text-[#8A8F96]"
                style={{ fontFamily: FONT_MONO }}
              >
                <span className="h-px w-6 bg-[#FF5A1F]" />
                {categoria.tag}
              </span>
              <h1
                className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl md:text-6xl"
                style={{ fontFamily: FONT_DISPLAY }}
              >
                {categoria.title}
              </h1>
              <p className="mt-4 text-lg text-[#9AA0A6] leading-relaxed">
                {categoria.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                {categoria.beneficios.slice(0, 2).map((beneficio, i) => (
                  <span
                    key={i}
                    className="flex items-center gap-1.5 text-xs text-[#8A8F96] bg-[#1D2024] px-3 py-1.5 rounded-sm border border-[#3A3F45]"
                  >
                    <CheckCircle className="h-3 w-3 text-[#FF5A1F]" />
                    {beneficio}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href={`/contacto?servicio=${categoria.slug}`}
                  className="inline-flex items-center gap-2 bg-[#FF5A1F] px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white shadow-lg shadow-[#FF5A1F]/20 transition-all hover:bg-[#FF7A44] hover:shadow-[#FF5A1F]/40 hover:-translate-y-1"
                >
                  <PhoneCall className="h-4 w-4" />
                  Cotizar este servicio
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="relative aspect-[4/3] rounded-sm overflow-hidden border border-[#3A3F45] bg-[#1D2024]">
                <Image
                  src={categoria.image}
                  alt={categoria.title}
                  fill
                  sizes="(min-width: 1280px) 584px, (min-width: 1024px) calc(50vw - 56px), calc(100vw - 32px)"
                  fetchPriority="high"
                  loading="eager"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-[#FF5A1F]/20 border border-[#FF5A1F]/30">
                      <Icon className="h-6 w-6 text-[#FF5A1F]" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">
                        {categoria.title}
                      </p>
                      <p className="text-xs text-white/60">{categoria.tag}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SUB-SERVICIOS */}
      {slug === "estructuras-metalicas" && (
        <section id="naves-industriales" aria-labelledby="titulo-naves" className="scroll-mt-24 border-b border-[#D8D8D4] bg-white px-6 py-16">
          <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-2">
            <div>
              <h2 id="titulo-naves" className="text-3xl font-semibold text-[#1E2126]">Estructuras metálicas para naves industriales en Lima</h2>
              <p className="mt-4 leading-relaxed text-[#454950]">Cotiza la fabricación y el montaje de la estructura de tu almacén, taller o planta. Podemos revisar en conjunto los pórticos, la cobertura y los cerramientos que figuran en tus planos, tanto para una nave nueva como para una ampliación.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-[#1E2126]">¿Qué necesitamos para cotizar tu nave?</h3>
              <p className="mt-3 leading-relaxed text-[#454950]">Indica el distrito, el uso de la nave, el ancho, el largo y la altura libre que necesitas. Si tienes planos o metrados, menciónalos junto con la fecha prevista de montaje y las condiciones de acceso a la obra.</p>
              <Link href="/servicios/naves-industriales" className="mt-5 inline-flex rounded-sm bg-[#1E2126] px-5 py-3 font-semibold text-white hover:bg-[#383C42]">Explorar la ficha de naves industriales →</Link>
            </div>
          </div>
        </section>
      )}
      <section className="py-20 lg:py-28">
        <div
          ref={gridRef}
          className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
          style={{
            opacity: gridInView ? 1 : 0,
            transform: gridInView ? "translateY(0)" : "translateY(30px)",
            transition:
              "opacity 700ms cubic-bezier(0.16,1,0.3,1), transform 700ms cubic-bezier(0.16,1,0.3,1)",
          }}
        >
          <div className="text-center mb-14">
            <span
              className="inline-block text-xs font-medium uppercase tracking-[0.2em] text-[#8B8F86] px-3 py-1 border border-[#E3E1D8]"
              style={{ fontFamily: FONT_MONO }}
            >
              Servicios incluidos
            </span>
            <h2
              className="mt-4 text-3xl font-semibold text-[#1E2126] sm:text-4xl"
              style={{ fontFamily: FONT_DISPLAY }}
            >
              Todo lo que ofrecemos en{" "}
              <span className="text-[#FF5A1F]">{categoria.title}</span>
            </h2>
            <p className="mt-3 text-[#565C63] max-w-2xl mx-auto">
              Conoce la lista completa de servicios que ofrecemos dentro de esta
              categoría.
            </p>
            {categoria.slug === "puertas-portones" && (
              <p className="mt-3 text-sm text-[#565C63]">
                Revisa también la{" "}
                <Link href="/blog/portones-metalicos-tipos-precios-guia" className="font-semibold text-[#1E2126] underline underline-offset-4">
                  guía de tipos y precios de portones metálicos
                </Link>
                .
              </p>
            )}
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {isRichSubServicios
              ? (categoria.subServicios as SubServicio[]).map((sub, index) => {
                  // Detección robusta: sin importar mayúsculas/minúsculas
                  const esInoxidable = /inoxidable/i.test(sub.nombre);
                  const esChute = /chute/i.test(sub.nombre);
                  const esTechos = /techo/i.test(sub.nombre);
                  const esDestacado = esInoxidable || esChute || esTechos;
                  // FIX CERCOS: habilitar la ficha B2B solo en Puertas y Portones.
                  const esCercos = /^cercos metálicos$/i.test(sub.nombre.trim()) && categoria.slug === "puertas-portones";

                  // FIX CERCOS: conservar los destinos existentes y añadir la nueva landing.
                  const landingUrl = esInoxidable
                    ? "/servicios/barandas-acero-inoxidable"
                    : esChute
                      ? "/servicios/chutes-metalicos-para-construccion"
                      : esCercos
                        ? "/servicios/cercos-perimetrales-para-obras"
                        : "/servicios/estructuras-metalicas-para-techos";

                  const whatsappUrl = esInoxidable
                    ? WHATSAPP_INOX_URL
                    : esChute
                      ? WHATSAPP_CHUTES_URL
                      : `https://wa.me/51965391256?text=${encodeURIComponent("Hola LUDIER, quiero cotizar techos metálicos para mi obra.")}`;

                  // ID y estado activo de esta tarjeta
                  const subId = slugifySubcategoria(sub.nombre);
                  const isActive = activeId === subId;

                  // Contenido interno de la tarjeta (reutilizable)
                  const CardContent = (
                    <>
                      <CornerMarks active={esDestacado || esCercos} />

                      {esDestacado && (
                        <div className="absolute top-3 left-3 z-20 inline-flex items-center gap-1.5 bg-[#FF5A1F] text-white text-[10px] font-bold uppercase tracking-[0.12em] px-2.5 py-1 rounded-sm shadow-lg shadow-[#FF5A1F]/30">
                          <Zap className="h-3 w-3" />
                          Alta Rotación B2B
                        </div>
                      )}

                      {/* FIX CERCOS: identificar la nueva ficha sobre su imagen. */}
                      {esCercos && (
                        <div className="absolute top-3 right-3 z-20 inline-flex items-center gap-1.5 bg-[#14161A] text-white text-[10px] font-bold uppercase tracking-[0.12em] px-2.5 py-1 rounded-sm shadow-lg">
                          Ficha B2B
                        </div>
                      )}

                      {/* Badge de tarjeta seleccionada */}
                      <div className="subcat-selected-badge">
                        <CheckCircle className="h-3 w-3" aria-hidden />
                        Estás viendo este servicio
                      </div>

                      <ImageCarousel
                        imagenes={sub.imagenes}
                        nombre={sub.nombre}
                        autoplayDelay={4500}
                      />

                      <div className="flex flex-1 flex-col p-5">
                        <h3
                          className="text-lg font-bold text-[#1E2126] leading-tight"
                          style={{ fontFamily: FONT_DISPLAY }}
                        >
                          {/* FIX CERCOS: enlazar también el título de Cercos metálicos. */}
                          {esDestacado || esCercos ? (
                            <Link
                              href={landingUrl}
                              className="hover:text-[#FF5A1F] transition-colors"
                            >
                              {sub.nombre}
                            </Link>
                          ) : (
                            sub.nombre
                          )}
                        </h3>
                        <p
                          className={`mt-2 text-sm text-[#565C63] leading-relaxed flex-grow ${esDestacado ? "line-clamp-4" : ""}`}
                        >
                          {sub.descripcion}
                        </p>

                        {/* FIX CERCOS: añadir su CTA sin cambiar los CTA de otros servicios. */}
                        {esDestacado ? (
                          <div className="mt-5 pt-5 border-t-2 border-[#FF5A1F]/30">
                            {/* BOTÓN PRINCIPAL → landing con la información */}
                            <Link
                              href={landingUrl}
                              className="group/btn flex items-center justify-center gap-2 w-full py-3.5 px-4 bg-[#FF5A1F] text-white text-sm font-bold uppercase tracking-wide rounded-sm shadow-md shadow-[#FF5A1F]/25 transition-all hover:bg-[#FF7A44] hover:shadow-lg hover:shadow-[#FF5A1F]/40"
                            >
                              Ver ficha técnica B2B y cotizar
                              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                            </Link>
                            <p className="mt-2 text-center text-xs text-[#565C63]">
                              {esInoxidable
                                ? "Acero 304 vs 316 · Obras reales · Cotización en 24 h"
                                : "Evacuación de escombros · Cumplimiento G.050 · Cotización en 24 h"}
                            </p>

                            {/* BOTÓN SECUNDARIO → WhatsApp con tu logo */}
                            <a
                              href={whatsappUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center justify-center gap-2 w-full mt-3 py-2.5 px-4 border border-[#E3E1D8] text-[#1E2126] hover:bg-[#F7F7F4] text-sm font-semibold rounded-sm transition-colors"
                            >
                              <Image
                                src="/img/WhatsAppLogo.jpg"
                                alt=""
                                width={22}
                                height={22}
                                aria-hidden
                                className="rounded-full"
                              />
                              Cotizar por WhatsApp
                            </a>
                          </div>
                        ) : esCercos ? (
                          <div className="mt-5 pt-5 border-t-2 border-[#FF5A1F]/30">
                            <Link
                              href={landingUrl}
                              className="group/btn flex items-center justify-center gap-2 w-full py-3.5 px-4 bg-[#FF5A1F] text-white text-sm font-bold uppercase tracking-wide rounded-sm shadow-md shadow-[#FF5A1F]/25 transition-all hover:bg-[#FF7A44] hover:shadow-lg hover:shadow-[#FF5A1F]/40"
                            >
                              Ver Ficha B2B de Cerco Perimetral
                              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                            </Link>
                            <p className="mt-2 text-center text-xs text-[#565C63]">
                              Fase 0 de tu obra · Norma G.050 · Cotización en 24h
                            </p>
                          </div>
                        ) : (
                          <div className="mt-4 h-1 w-10 bg-[#E3E1D8] rounded-full transition-all duration-300 group-hover:w-16 group-hover:bg-[#FF5A1F]/40" />
                        )}
                      </div>
                    </>
                  );

                  // FIX CERCOS: reutilizar el contenedor destacado y conservar el grid.
                  if (esDestacado || esCercos) {
                    return (
                      <div
                        key={index}
                        id={subId}
                        className={`subcat-card scroll-mt-28 group relative flex flex-col bg-white border-2 border-[#FF5A1F]/50 rounded-sm overflow-hidden transition-all duration-500 hover:border-[#FF5A1F] hover:shadow-2xl hover:shadow-[#FF5A1F]/20 hover:-translate-y-2 ${
                          isActive ? "subcat-card--active" : ""
                        }`}
                        style={{
                          opacity: gridInView ? 1 : 0,
                          transform: gridInView
                            ? "translateY(0)"
                            : "translateY(30px)",
                          transition: `opacity 600ms cubic-bezier(0.16,1,0.3,1) ${index * 100}ms, transform 600ms cubic-bezier(0.16,1,0.3,1) ${index * 100}ms, border-color 300ms, box-shadow 300ms`,
                        }}
                      >
                        {CardContent}
                      </div>
                    );
                  }

                  // Resto de tarjetas → div normal (no clickeable)
                  return (
                    <div
                      key={index}
                      id={subId}
                      className={`subcat-card scroll-mt-28 group relative flex flex-col bg-white border border-[#E3E1D8] rounded-sm overflow-hidden transition-all duration-500 hover:border-[#FF5A1F]/40 hover:shadow-xl hover:-translate-y-2 ${
                        isActive ? "subcat-card--active" : ""
                      }`}
                      style={{
                        opacity: gridInView ? 1 : 0,
                        transform: gridInView
                          ? "translateY(0)"
                          : "translateY(30px)",
                        transition: `opacity 600ms cubic-bezier(0.16,1,0.3,1) ${index * 100}ms, transform 600ms cubic-bezier(0.16,1,0.3,1) ${index * 100}ms`,
                      }}
                    >
                      {CardContent}
                    </div>
                  );
                })
              : (categoria.subServicios as any[]).map((sub, index) => {
                  const subNombre =
                    typeof sub === "string" ? sub : sub.nombre;
                  const subId = slugifySubcategoria(subNombre);
                  const isActive = activeId === subId;

                  return (
                    <div
                      key={index}
                      id={subId}
                      className={`subcat-card scroll-mt-28 group relative flex items-start gap-4 p-4 bg-white border border-[#E3E1D8] rounded-sm transition-all hover:border-[#FF5A1F]/30 hover:shadow-md ${
                        isActive ? "subcat-card--active" : ""
                      }`}
                      style={{
                        opacity: gridInView ? 1 : 0,
                        transform: gridInView
                          ? "translateY(0)"
                          : "translateY(30px)",
                        transition: `opacity 600ms cubic-bezier(0.16,1,0.3,1) ${index * 100}ms, transform 600ms cubic-bezier(0.16,1,0.3,1) ${index * 100}ms`,
                      }}
                    >
                      <CornerMarks />

                      {/* Badge de tarjeta seleccionada */}
                      <div className="subcat-selected-badge">
                        <CheckCircle className="h-3 w-3" aria-hidden />
                        Estás viendo este servicio
                      </div>

                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-sm bg-[#FF5A1F]/10 border border-[#FF5A1F]/20">
                        <CheckCircle className="h-4 w-4 text-[#FF5A1F]" />
                      </div>
                      <div>
                        {(() => {
                          const nombre = subNombre;
                          const esInoxidable = /inoxidable/i.test(nombre);
                          const esChute = /chute/i.test(nombre);
                          const esDestacado = esInoxidable || esChute;
                          const landingUrl = esInoxidable
                            ? "/servicios/barandas-acero-inoxidable"
                            : "/servicios/chutes-metalicos-para-construccion";

                          return (
                            <>
                              <h3
                                className="text-sm font-semibold text-[#1E2126]"
                                style={{ fontFamily: FONT_DISPLAY }}
                              >
                                {esDestacado ? (
                                  <Link
                                    href={landingUrl}
                                    className="text-[#FF5A1F] hover:underline"
                                  >
                                    {nombre}
                                  </Link>
                                ) : (
                                  nombre
                                )}
                              </h3>
                              <p className="text-xs text-[#8B8F86] mt-0.5">
                                {esDestacado
                                  ? "Ver ficha técnica B2B y cotizar"
                                  : "Solución metalmecánica profesional"}
                              </p>
                            </>
                          );
                        })()}
                      </div>
                    </div>
                  );
                })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white py-20 lg:py-28">
        <div
          ref={ctaRef}
          className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8"
          style={{
            opacity: ctaInView ? 1 : 0,
            transform: ctaInView ? "translateY(0)" : "translateY(30px)",
            transition:
              "opacity 700ms cubic-bezier(0.16,1,0.3,1), transform 700ms cubic-bezier(0.16,1,0.3,1)",
          }}
        >
          <span
            className="inline-block text-xs font-medium uppercase tracking-[0.2em] text-[#8B8F86] px-3 py-1 border border-[#E3E1D8]"
            style={{ fontFamily: FONT_MONO }}
          >
            Tu próximo proyecto
          </span>
          <h2
            className="mt-5 text-4xl font-semibold text-[#1E2126] sm:text-5xl"
            style={{ fontFamily: FONT_DISPLAY }}
          >
            ¿Necesitas <span className="text-[#FF5A1F]">{categoria.title}</span>
            ?
            <br />
            Cotiza sin compromiso
          </h2>
          <p className="mt-4 text-lg text-[#565C63] max-w-2xl mx-auto">
            Recibe una respuesta en menos de 24 horas. Te ayudamos a definir la
            mejor solución para tu proyecto.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href={`/contacto?servicio=${categoria.slug}`}
              className="group inline-flex items-center gap-2 bg-[#FF5A1F] px-8 py-4 text-sm font-semibold uppercase tracking-wide text-white shadow-lg shadow-[#FF5A1F]/20 transition-all hover:bg-[#FF7A44] hover:shadow-[#FF5A1F]/40 hover:-translate-y-1"
            >
              <PhoneCall className="h-4 w-4" />
              Cotizar {categoria.title}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/proyectos"
              className="group inline-flex items-center gap-2 border border-[#E3E1D8] px-8 py-4 text-sm font-semibold uppercase tracking-wide text-[#1E2126] transition-all hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
            >
              Ver proyectos relacionados
            </Link>
          </div>

          <div className="mt-8 flex justify-center gap-6 text-xs text-[#8B8F86]">
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              Respuesta en 24h
            </span>
            <span className="text-[#E3E1D8]">|</span>
            <span className="flex items-center gap-1">
              <ShieldCheck className="h-3 w-3" />
              Cotización sin compromiso
            </span>
            <span className="text-[#E3E1D8]">|</span>
            <span className="flex items-center gap-1">
              <CheckCircle className="h-3 w-3" />
              Asesoría personalizada
            </span>
          </div>
        </div>
      </section>

      <style jsx>{`
        /* ============================================================
           TARJETA ACTIVA POR ANCLA — latido continuo
           ============================================================ */

        /* Latido: 3 pulsos rápidos + pausa, en bucle */
        @keyframes subcat-heartbeat {
          0% {
            box-shadow:
              0 0 0 0 rgba(255, 90, 31, 0.55),
              0 20px 40px rgba(255, 90, 31, 0.15);
          }
          14% {
            box-shadow:
              0 0 0 14px rgba(255, 90, 31, 0.18),
              0 20px 40px rgba(255, 90, 31, 0.25);
          }
          28% {
            box-shadow:
              0 0 0 0 rgba(255, 90, 31, 0.55),
              0 20px 40px rgba(255, 90, 31, 0.15);
          }
          42% {
            box-shadow:
              0 0 0 10px rgba(255, 90, 31, 0.22),
              0 20px 40px rgba(255, 90, 31, 0.22);
          }
          56% {
            box-shadow:
              0 0 0 0 rgba(255, 90, 31, 0.55),
              0 20px 40px rgba(255, 90, 31, 0.15);
          }
          100% {
            box-shadow:
              0 0 0 0 rgba(255, 90, 31, 0),
              0 20px 40px rgba(255, 90, 31, 0);
          }
        }

        /* Balanceo sutil del borde para reforzar el "latido" */
        @keyframes subcat-border-pulse {
          0%,
          100% {
            border-color: #ff5a1f;
          }
          50% {
            border-color: #ff8a5f;
          }
        }

        /* Estado base del badge (oculto) */
        .subcat-selected-badge {
          display: none;
          position: absolute;
          top: 0.75rem;
          right: 0.75rem;
          z-index: 30;
          align-items: center;
          gap: 0.25rem;
          padding: 0.25rem 0.5rem;
          border-radius: 2px;
          background: #14161a;
          color: #fff;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
          pointer-events: none;
        }

        .subcat-selected-badge svg {
          color: #ff5a1f;
          flex-shrink: 0;
        }

        /* Tarjeta activa (controlada por React, no por :target) */
        .subcat-card--active {
          background-color: #fff8f3;
          border-color: #ff5a1f !important;
          animation:
            subcat-heartbeat 2.4s ease-in-out infinite,
            subcat-border-pulse 1.2s ease-in-out infinite;
        }

        .subcat-card--active .subcat-selected-badge {
          display: inline-flex;
          animation: subcat-badge-in 0.4s ease-out 1;
        }

        @keyframes subcat-badge-in {
          0% {
            opacity: 0;
            transform: translateY(-4px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* ============================================================
           ACCESIBILIDAD: sin animación si el usuario lo prefiere
           ============================================================ */
        @media (prefers-reduced-motion: reduce) {
          section * {
            animation: none !important;
            transition: none !important;
          }

          .subcat-card--active {
            animation: none;
            border-color: #ff5a1f !important;
            background-color: #fff8f3;
          }

          .subcat-card--active .subcat-selected-badge {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}
