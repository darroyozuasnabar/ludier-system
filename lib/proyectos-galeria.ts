// lib/proyectos-galeria.ts
//
// Metadatos de la galería de fotos y videos por proyecto.
// Fuente única de verdad para la landing (carpeta pública + JSON estático).

export type CategoriaFoto =
  | "barandas"
  | "instalacion"
  | "estructuras"
  | "cercos"
  | "mobiliario"
  | "proyecto_terminado";

export type EtapaFoto = "antes" | "proceso" | "despues" | "final";

// ─── Galería plana ─────────────────────────────────────────────────────────
export type FotoGaleria = {
  src: string;
  titulo: string;
  descripcion: string;
  categoria: CategoriaFoto;
  alt: string;
  orden?: number;
};

// ─── Servicios (carrusel antes/después) ────────────────────────────────────
export type FotoServicio = {
  src: string;
  etapa: EtapaFoto;
  alt: string;
};

export type ServicioGaleria = {
  id: string;
  titulo: string;
  descripcion: string;
  tipo: "antes-despues" | "proceso" | "final";
  fotos: FotoServicio[];
};

// ─── Videos ────────────────────────────────────────────────────────────────
export type VideoGaleria = {
  src: string;
  titulo: string;
  descripcion: string;
  poster?: string;
  duracion?: string;
  duracionISO?: string;
};

// ─── Galería completa por proyecto ─────────────────────────────────────────
export type GaleriaProyecto = {
  servicios: ServicioGaleria[];
  fotos: FotoGaleria[];
  videos: VideoGaleria[];
};

// ─── Info de categorías (galería plana) ────────────────────────────────────
export const CATEGORIAS_INFO: Record<
  CategoriaFoto,
  { label: string; color: string }
> = {
  barandas: { label: "Barandas", color: "orange" },
  instalacion: { label: "Instalación", color: "blue" },
  estructuras: { label: "Estructuras metálicas", color: "amber" },
  cercos: { label: "Cercos y cerramientos", color: "gray" },
  mobiliario: { label: "Mobiliario metálico", color: "emerald" },
  proyecto_terminado: { label: "Proyecto Terminado", color: "green" },
};

// ─── Info de etapas (carrusel servicios) ───────────────────────────────────
export const ETAPAS_INFO: Record<
  EtapaFoto,
  { label: string; color: string }
> = {
  antes: { label: "Antes", color: "gray" },
  proceso: { label: "Instalación", color: "blue" },
  despues: { label: "Después", color: "emerald" },
  final: { label: "Final", color: "orange" },
};

const fotosPedestalesDistrito34: FotoGaleria[] = [
  {
    src: "/img/proyectos/Distrito34/pedestalesMetalicos.jpg",
    titulo: "Pedestales para letreros de venta de estacionamientos",
    descripcion:
      "Vista frontal de los pedestales metálicos fabricados para los letreros de venta de estacionamientos de Distrito 34, proyecto de Grupo LAR.",
    categoria: "estructuras",
    alt: "Vista frontal de los pedestales metálicos con letreros de venta de estacionamientos en Distrito 34",
  },
  {
    src: "/img/pedestalesMetalicos-lateral.png",
    titulo: "Vista lateral de los pedestales metálicos",
    descripcion:
      "Vista lateral de los postes y las placas base que sostienen los letreros de venta de estacionamientos de Distrito 34.",
    categoria: "estructuras",
    alt: "Vista lateral de los pedestales metálicos con letreros de venta de estacionamientos en Distrito 34",
  },
];

const fotosChuteEucaliptos248: FotoGaleria[] = [
  {
    src: "/img/proyectos/Eucaliptos248/chute-metalico-caida-libre-construccion-ludier.webp",
    titulo: "Chute metálico de caída libre",
    descripcion: "Recorrido vertical del chute utilizado para evacuar escombros en Eucaliptos 248.",
    categoria: "estructuras",
    alt: "Chute metálico con tramos rojos y negros instalado junto a la fachada en obra",
  },
  {
    src: "/img/proyectos/Eucaliptos248/instalacion-chute-metalico-escombros-lima.webp",
    titulo: "Instalación del chute de escombros",
    descripcion: "Vista desde el nivel inferior del ducto y de sus fijaciones junto a las losas del edificio.",
    categoria: "instalacion",
    alt: "Ducto metálico de escombros visto desde su extremo inferior en Eucaliptos 248",
  },
  {
    src: "/img/proyectos/Eucaliptos248/tolva-recepcion-escombros-chute-metalico.webp",
    titulo: "Tolva de recepción de escombros",
    descripcion: "Detalle del acceso por el que se cargan los escombros al ducto desde un piso de la obra.",
    categoria: "estructuras",
    alt: "Tolva metálica junto al tramo rojo del chute en Eucaliptos 248",
  },
  {
    src: "/img/proyectos/Eucaliptos248/ampliacion-chute-metalico-edificio-ludier.webp",
    titulo: "Detalle de los tramos del chute metálico",
    descripcion: "Vista de los tramos superiores del ducto y su unión con la línea vertical de descarga.",
    categoria: "instalacion",
    alt: "Detalle de los tramos superiores del chute de escombros junto a la fachada",
  },
  {
    src: "/img/proyectos/Eucaliptos248/chute-metalico.png",
    titulo: "Boca de descarga del chute metálico",
    descripcion: "Vista desde abajo del extremo de descarga y de la malla de protección que rodea el ducto.",
    categoria: "estructuras",
    alt: "Boca de descarga del chute metálico junto a la malla azul de protección",
  },
];

// Fotografías originales de 560 Place, optimizadas sin alterar su contenido.
const fotosChute560Place: FotoGaleria[] = [
  {
    src: "/img/proyectos/560-Place/instalacion-chute-metalico-560-place.webp",
    titulo: "Chute metálico instalado junto a la fachada de 560 Place",
    descripcion: "Vista desde la calle del ducto rojo de evacuación de escombros entre las losas y mallas de protección de la obra en Santa Catalina, La Victoria.",
    categoria: "instalacion",
    alt: "Chute metálico rojo junto a la fachada en construcción de 560 Place, Santa Catalina, La Victoria",
  },
  {
    src: "/img/proyectos/560-Place/chute-metalico-fachada-560-place.webp",
    titulo: "Recorrido del chute de escombros entre los niveles de obra",
    descripcion: "Vista lateral del chute metálico instalado en 560 Place, con los tramos del ducto a lo largo de los niveles de construcción.",
    categoria: "instalacion",
    alt: "Recorrido vertical del chute metálico de escombros entre los pisos de 560 Place en La Victoria",
  },
  {
    src: "/img/proyectos/560-Place/recorrido-vertical-chute-escombros-560-place.webp",
    titulo: "Montaje del ducto metálico para evacuación de escombros",
    descripcion: "Vista general del montaje del chute junto a la estructura del edificio 560 Place durante su construcción en Lima.",
    categoria: "instalacion",
    alt: "Ducto rojo del chute de escombros junto a las losas y mallas de seguridad de 560 Place",
  },
  {
    src: "/img/proyectos/560-Place/tolva-recepcion-escombros-chute-560-place.webp",
    titulo: "Tolva metálica de recepción de escombros",
    descripcion: "Detalle de la tolva de alimentación y su unión al tramo vertical del chute en uno de los niveles de 560 Place.",
    categoria: "estructuras",
    alt: "Tolva metálica negra de recepción de escombros unida al chute rojo en 560 Place, La Victoria",
  },
  {
    src: "/img/proyectos/560-Place/boca-carga-chute-metalico-560-place.webp",
    titulo: "Boca de carga del chute metálico en obra",
    descripcion: "Vista frontal del acceso de carga de escombros al ducto, junto a la malla de protección del nivel de trabajo en 560 Place.",
    categoria: "estructuras",
    alt: "Boca de carga con tolva metálica y ducto rojo del chute de escombros de 560 Place",
  },
  {
    src: "/img/proyectos/560-Place/detalle-tolva-chute-escombros-560-place.webp",
    titulo: "Detalle de la unión entre tolva y ducto del chute",
    descripcion: "Acercamiento al interior de la tolva y a la entrada del ducto metálico para evacuación de escombros en el edificio 560 Place.",
    categoria: "estructuras",
    alt: "Detalle interior de la tolva y su unión al ducto metálico del chute de escombros de 560 Place",
  },
];

const fotosTechos560Place: FotoGaleria[] = [
  {
    src: "/img/proyectos/560-Place/estructura-metalica-techo-provisional-560-place.webp",
    titulo: "Estructura metálica para techo provisional de protección",
    descripcion:
      "Vista de los perfiles horizontales y los parantes de soporte durante el montaje de un techo provisional de protección para el proyecto 560 Place, en La Victoria.",
    categoria: "estructuras",
    alt: "Perfiles y parantes de la estructura metálica de un techo provisional de protección de 560 Place",
  },
  {
    src: "/img/proyectos/560-Place/montaje-vigas-techo-proteccion-560-place.webp",
    titulo: "Montaje de vigas para techo provisional junto a la obra",
    descripcion:
      "Estructura de soporte del techo provisional junto a las losas y mallas de protección del edificio 560 Place. Registro del montaje previo a la cobertura con tablero fenólico.",
    categoria: "instalacion",
    alt: "Vigas metálicas del techo provisional junto a las losas y mallas de protección de la obra 560 Place",
  },
];

const fotosChuteCostaSur: FotoGaleria[] = [
  {
    src: "/img/proyectos/costa-sur/vista-frontal-chute-costa-sur-miraflores.webp",
    titulo: "Chute metálico instalado en Costa Sur",
    descripcion: "Vista desde la calle del ducto de evacuación de escombros sobre la fachada del edificio en Miraflores.",
    categoria: "instalacion",
    alt: "Vista frontal del Edificio Costa Sur con el chute metálico rojo entre los balcones",
  },
  {
    src: "/img/proyectos/costa-sur/tramo-central-chute-metalico-costa-sur.webp",
    titulo: "Tramo central del chute",
    descripcion: "Tramos cilíndricos del chute a la altura de los balcones de Costa Sur.",
    categoria: "instalacion",
    alt: "Tramo central del chute metálico rojo frente a los balcones de Costa Sur",
  },
  {
    src: "/img/proyectos/costa-sur/recorrido-chute-fachada-costa-sur.webp",
    titulo: "Recorrido vertical del chute por la fachada",
    descripcion: "Vista en perspectiva del ducto desde los niveles de trabajo hacia el acceso del edificio.",
    categoria: "instalacion",
    alt: "Ducto metálico rojo en la fachada de Costa Sur visto desde el nivel de la calle",
  },
  {
    src: "/img/proyectos/costa-sur/detalle-uniones-chute-costa-sur.webp",
    titulo: "Detalle de uniones entre tramos",
    descripcion: "Vista cercana de los empalmes del ducto metálico montado junto a los balcones.",
    categoria: "instalacion",
    alt: "Detalle de los empalmes entre tramos del chute rojo de Costa Sur",
  },
  {
    src: "/img/proyectos/costa-sur/operario-en-montaje-chute-costa-sur.webp",
    titulo: "Trabajo de montaje junto al balcón",
    descripcion: "Un operario trabaja junto al ducto desde uno de los balcones del edificio.",
    categoria: "instalacion",
    alt: "Operario trabajando junto al chute metálico de Costa Sur desde un balcón",
  },
  {
    src: "/img/proyectos/costa-sur/montaje-chute-entre-balcones-costa-sur.webp",
    titulo: "Montaje del chute entre niveles",
    descripcion: "Vista amplia del tramo superior y del personal distribuido entre dos niveles de la fachada.",
    categoria: "instalacion",
    alt: "Personal junto al tramo superior del chute en distintos niveles de Costa Sur",
  },
  {
    src: "/img/proyectos/costa-sur/chute-fachada-costa-sur-vista-nocturna.webp",
    titulo: "Vista nocturna de la fachada con el chute",
    descripcion: "Fachada iluminada de Costa Sur con el ducto rojo instalado.",
    categoria: "instalacion",
    alt: "Fachada de Costa Sur de noche con el chute metálico visible entre los balcones",
  },
  {
    src: "/img/proyectos/costa-sur/chute-costa-sur-desde-la-avenida.webp",
    titulo: "Vista general de Costa Sur desde la avenida",
    descripcion: "Registro nocturno que muestra el recorrido del chute y el acceso al edificio.",
    categoria: "instalacion",
    alt: "Edificio Costa Sur visto de noche desde la avenida con el chute en la fachada",
  },
  {
    src: "/img/proyectos/costa-sur/chute-costa-sur-zona-inferior-nocturna.webp",
    titulo: "Extremo inferior del chute de escombros",
    descripcion: "Registro nocturno del extremo del ducto cerca del ingreso de Costa Sur.",
    categoria: "instalacion",
    alt: "Extremo inferior del chute de Costa Sur con cubierta verde cerca del ingreso",
  },
];

// ═══════════════════════════════════════════════════════════════════════════
// GALERÍA POR PROYECTO
// ═══════════════════════════════════════════════════════════════════════════

export const GALERIAS: Record<string, GaleriaProyecto> = {
  "costa-sur": {
    servicios: [
      {
        id: "chute-metalico-costa-sur",
        titulo: "Montaje de chute metálico para escombros",
        descripcion:
          "Registro de la instalación del chute metálico del Edificio Costa Sur en Miraflores. Se muestran el recorrido del ducto por la fachada, los empalmes y el trabajo de montaje junto a los balcones.",
        tipo: "proceso",
        fotos: fotosChuteCostaSur.slice(0, 6).map(({ src, alt }) => ({ src, alt, etapa: "proceso" })),
      },
    ],
    fotos: fotosChuteCostaSur,
    videos: [
      {
        src: "/img/proyectos/costa-sur/izaje-tramo-chute-metalico-costa-sur-miraflores.mp4",
        titulo: "Izaje de un tramo del chute metálico en Costa Sur",
        descripcion: "Maniobra para elevar y posicionar un tramo rojo frente a los balcones del Edificio Costa Sur, en Miraflores.",
        poster: "/img/proyectos/costa-sur/montaje-chute-entre-balcones-costa-sur.webp",
        duracion: "2:41",
        duracionISO: "PT2M41.218S",
      },
      {
        src: "/img/proyectos/costa-sur/montaje-chute-metalico-costa-sur-miraflores.mp4",
        titulo: "Detalle del montaje del chute en la fachada de Costa Sur",
        descripcion: "Vista cercana del operario que trabaja junto a un empalme del ducto metálico desde uno de los balcones del edificio.",
        poster: "/img/proyectos/costa-sur/operario-en-montaje-chute-costa-sur.webp",
        duracion: "0:28",
        duracionISO: "PT27.828S",
      },
    ],
  },
  // 560 Place: registros independientes del chute y de los techos provisionales.
  "560-place": {
    servicios: [
      {
        id: "chute-metalico-22-pisos-azotea",
        titulo: "Chute metálico para 22 pisos y azotea",
        descripcion:
          "Fabricación e instalación de un chute metálico para evacuar escombros en 560 Place, Santa Catalina, La Victoria. El alcance incluye tolvas de recepción, soportes, curva de descarga y desmontaje al finalizar la obra. Las fotografías documentan el montaje del ducto junto a la fachada y las tolvas de alimentación en los niveles de trabajo.",
        tipo: "proceso",
        fotos: fotosChute560Place.map(({ src, alt }) => ({ src, alt, etapa: "proceso" })),
      },
      {
        id: "techos-provisionales-proteccion",
        titulo: "Techos provisionales de protección",
        descripcion:
          "Fabricación y montaje de cuatro techos provisionales en 560 Place, con estructuras de soporte y cobertura prevista de tablero fenólico de 18 mm. Áreas: T-01 de 2,50 × 2,40 m; T-02 de 2,50 × 3,05 m; T-03 de 2,50 × 3,08 m con voladizo de 2,40 m; y T-04 de 5,05 × 8,30 m. Las fotografías documentan el montaje de las estructuras metálicas.",
        tipo: "proceso",
        fotos: fotosTechos560Place.map(({ src, alt }) => ({ src, alt, etapa: "proceso" })),
      },
    ],
    fotos: [...fotosChute560Place, ...fotosTechos560Place],
    videos: [
      {
        src: "/img/proyectos/560-Place/montaje-chute-metalico-560-place-la-victoria.mp4",
        titulo: "Registro del chute metálico en obra — 560 Place",
        descripcion:
          "Recorrido desde la calle por el ducto metálico de evacuación de escombros instalado junto a la fachada de 560 Place, en Santa Catalina, La Victoria, Lima.",
        poster: "/img/proyectos/560-Place/chute-metalico-560-place-la-victoria.jpg",
        duracion: "0:16",
        duracionISO: "PT15.929S",
      },
      {
        src: "/img/proyectos/560-Place/izaje-materiales-techos-provisionales-560-place.mp4",
        titulo: "Izaje de materiales para techos provisionales — 560 Place",
        descripcion:
          "Registro del izaje con grúa y traslado de materiales junto a la fachada de 560 Place durante los trabajos de montaje de techos provisionales de protección, en Santa Catalina, La Victoria, Lima.",
        poster: "/img/proyectos/560-Place/izaje-techos-provisionales-560-place.jpg",
        duracion: "2:06",
        duracionISO: "PT2M5.565S",
      },
    ],
  },
  zendai: {
    servicios: [
      {
        id: "barandas-balcones",
        titulo: "Barandas metálicas para balcones residenciales",
        descripcion:
          "Fabricación e instalación de barandas metálicas de seguridad para los balcones del Edificio Residencial Zendai. La solución aporta protección estructural, cumple con las normativas de seguridad en altura y define la estética de la fachada del edificio.",
        tipo: "antes-despues",
        fotos: [
          {
            src: "/img/proyectos/zendai/zendai_construccion.jpg",
            etapa: "antes",
            alt: "Balcones del edificio Zendai durante la etapa de construcción antes de la instalación de barandas",
          },
          {
            src: "/img/proyectos/zendai/zendai_img2.jpg",
            etapa: "despues",
            alt: "Barandas metálicas instaladas y terminadas en los balcones del Edificio Zendai",
          },
        ],
      },
    ],
    fotos: [
      {
        src: "/img/proyectos/zendai/zendai_img1.png",
        titulo: "Barandas metálicas para balcones en Zendai",
        descripcion:
          "Vista de las barandas metálicas instaladas en los balcones del Edificio Residencial Zendai, aportando seguridad y un diseño moderno a la fachada.",
        categoria: "barandas",
        alt: "Barandas metálicas en balcones del edificio Zendai",
      },
      {
        src: "/img/proyectos/zendai/zendai_imagen3.jpg",
        titulo: "Detalle de barandas y estructura metálica",
        descripcion:
          "Detalle de los trabajos de carpintería metálica realizados en el proyecto Zendai, mostrando la precisión en soldadura y acabados.",
        categoria: "estructuras",
        alt: "Detalle de instalación de barandas en Zendai",
      },
      {
        src: "/img/proyectos/zendai/zendai_img2.jpg",
        titulo: "Acabado final de barandas en balcones",
        descripcion:
          "Vista final de las barandas metálicas terminadas en los balcones del Edificio Zendai, resaltando la uniformidad del diseño y la integración con la fachada terminada.",
        categoria: "barandas",
        alt: "Acabado final de barandas metálicas en Zendai",
      },
      ...fotosPedestalesDistrito34,
    ],
    videos: [],
  },

  qantua: {
    servicios: [
      {
        id: "barandas-azotea",
        titulo: "Barandas metálicas para azotea",
        descripcion:
          "Fabricación e instalación de barandas metálicas en acabado negro mate para la protección de áreas técnicas en la azotea. La solución proporciona seguridad perimetral para labores de inspección y mantenimiento en cubierta.",
        tipo: "antes-despues",
        fotos: [
          {
            src: "/img/proyectos/qantua/16-barandas-azotea-proceso-instalacion-qantua-fase-2.png",
            etapa: "antes",
            alt: "Azotea en proceso de instalación de barandas metálicas en Qantua Fase 2",
          },
          {
            src: "/img/proyectos/qantua/26-barandas-azotea-terminadas-qantua.png",
            etapa: "despues",
            alt: "Barandas metálicas terminadas en azotea de Qantua Fase 2",
          },
        ],
      },
      {
        id: "tapas-cuarto-bombas",
        titulo: "Tapas metálicas para cuarto de bombas",
        descripcion:
          "Fabricación e instalación de tapas metálicas registrables en plancha estriada para el cuarto de bombas. Diseñadas para permitir acceso seguro a áreas técnicas de mantenimiento e inspección.",
        tipo: "antes-despues",
        fotos: [
          {
            src: "/img/proyectos/qantua/20-cuarto-bombas-antes-instalacion-tapas-metalicas.png",
            etapa: "antes",
            alt: "Cuarto de bombas antes de la instalación de tapas metálicas en Qantua",
          },
          {
            src: "/img/proyectos/qantua/24-tapas-metalicas-cuarto-bombas-qantua.png",
            etapa: "despues",
            alt: "Tapas metálicas instaladas en cuarto de bombas de Qantua",
          },
        ],
      },
      {
        id: "cobertura-policarbonato",
        titulo: "Cobertura de policarbonato para ducto de gas",
        descripcion:
          "Fabricación e instalación de estructura metálica y cobertura de policarbonato para la protección de ductos técnicos en azotea. Resguarda la infraestructura del edificio frente a la exposición ambiental.",
        tipo: "antes-despues",
        fotos: [
          {
            src: "/img/proyectos/qantua/21-estructura-metalica-ducto-antes-qantua-fase-1.png",
            etapa: "antes",
            alt: "Ducto antes de la instalación de cobertura de policarbonato en Qantua Fase 1",
          },
          {
            src: "/img/proyectos/qantua/25-cobertura-policarbonato-ducto-gas-qantua.png",
            etapa: "despues",
            alt: "Cobertura de policarbonato instalada en ducto de gas de Qantua",
          },
        ],
      },
      {
        id: "barandas-balcones",
        titulo: "Barandas para balcones residenciales",
        descripcion:
          "Fabricación e instalación de barandas metálicas en acabado negro mate para balcones residenciales de las Torres A, B y C de Qantua. El diseño uniforme realza la fachada y aporta seguridad estructural, integrando una identidad visual moderna a todo el conjunto.",
        tipo: "antes-despues",
        fotos: [
          {
            src: "/img/proyectos/qantua/05-instalacion-barandas-balcones-qantua-fase-2.png",
            etapa: "antes",
            alt: "Instalación de barandas metálicas para balcones durante la etapa de construcción en Qantua Fase 2",
          },
          {
            src: "/img/proyectos/qantua/01-barandas-balcones-qantua.png",
            etapa: "despues",
            alt: "Barandas metálicas en acabado negro mate terminadas en balcones de Qantua Fase 1",
          },
        ],
      },
      {
        id: "mesa-isla",
        titulo: "Estructura metálica para mesa integrada",
        descripcion:
          "Fabricación e instalación de estructura metálica tubular para soporte de mesa integrada en departamentos residenciales de Qantua Fase 2. La combinación funcional y de diseño en acabado negro mate se integra al mobiliario interior del ambiente.",
        tipo: "antes-despues",
        fotos: [
          {
            src: "/img/proyectos/qantua/15-estructura-metalica-mesa-proceso-qantua-fase-2.png",
            etapa: "antes",
            alt: "Estructura metálica para mesa integrada durante el proceso de fabricación en Qantua Fase 2",
          },
          {
            src: "/img/proyectos/qantua/22-estructura-metalica-mesa-departamento-qantua.png",
            etapa: "despues",
            alt: "Estructura metálica para mesa integrada terminada en departamento de Qantua Fase 2",
          },
        ],
      },
      {
        id: "escaleras-emergencia",
        titulo: "Escaleras de emergencia con barandas metálicas",
        descripcion:
          "Fabricación e instalación de barandas metálicas para escaleras de emergencia en Qantua Fase 1. El sistema garantiza la seguridad y evacuación del edificio, cumpliendo con las normativas vigentes.",
        tipo: "antes-despues",
        fotos: [
          {
            src: "/img/proyectos/qantua/03-instalacion-barandas-escalera-emergencia-qantua.png",
            etapa: "antes",
            alt: "Instalación de barandas metálicas para escaleras de emergencia en Qantua Fase 1",
          },
          {
            src: "/img/proyectos/qantua/27-escaleras-de-emergencia_acabado.jpg",
            etapa: "despues",
            alt: "Acabado final de escaleras de emergencia con barandas metálicas en Qantua",
          },
        ],
      },
    ],

    fotos: [
      {
        src: "/img/proyectos/qantua/28-vistaIntegralQantuaF1&F2.jpeg",
        titulo: "Vista integral de Qantua Fase 1 y Qantua Fase 2",
        descripcion:
          "Vista panorámica del proyecto Qantua que muestra el conjunto residencial conformado por las torres de Qantua Fase 1 y Qantua Fase 2. La imagen permite apreciar la integración arquitectónica de ambas etapas, así como las barandas metálicas instaladas en balcones, áreas comunes y espacios de circulación, elementos fabricados e instalados por LUDIER como parte de los trabajos metalmecánicos desarrollados para el proyecto.",
        categoria: "proyecto_terminado",
        alt: "Vista panorámica de las torres de Qantua Fase 1 y Fase 2",
      },
      {
        src: "/img/proyectos/qantua/01-barandas-balcones-qantua.png",
        titulo: "Barandas metálicas para balcones residenciales",
        descripcion:
          "Las barandas metálicas en acabado negro mate aportan seguridad, estructura y carácter arquitectónico a las Torres A, B y C de Qantua Fase 1. Su diseño uniforme realza la fachada y genera una identidad visual moderna en todo el conjunto residencial.",
        categoria: "barandas",
        alt: "Barandas metálicas negro mate para balcones en Qantua Fase 1",
      },
      {
        src: "/img/proyectos/qantua/01-pasamanos-escalera-residencial-qantua-fase-2.png",
        titulo: "Barandas y pasamanos para escaleras residenciales",
        descripcion:
          "Barandas metálicas y pasamanos en acabado negro mate para escaleras residenciales de Qantua Fase 2. Su diseño moderno aporta seguridad en la circulación peatonal, define el recorrido arquitectónico de la escalera y se integra visualmente con los acabados contemporáneos del proyecto.",
        categoria: "barandas",
        alt: "Barandas y pasamanos metálicos para escaleras en Qantua Fase 2",
      },
      {
        src: "/img/proyectos/qantua/02-torres-barandas-balcones-qantua-fase-1.png",
        titulo: "Barandas para balcones en torres residenciales",
        descripcion:
          "Fabricación e instalación de barandas metálicas para balcones en las Torres A y B de Qantua Fase 1. El acabado negro mate, la uniformidad de montaje y la integración con la arquitectura residencial convierten a las barandas en un elemento distintivo de la fachada del proyecto.",
        categoria: "barandas",
        alt: "Barandas metálicas para balcones en torres A y B de Qantua Fase 1",
      },
      {
        src: "/img/proyectos/qantua/03-instalacion-barandas-escalera-emergencia-qantua.png",
        titulo: "Instalación de barandas para escaleras de emergencia",
        descripcion:
          "Proceso de fabricación e instalación de barandas metálicas para escaleras de emergencia en Qantua Fase 1. La imagen muestra la etapa de montaje en obra, donde se realizan trabajos de alineación, soldadura y fijación de la estructura metálica para garantizar seguridad, resistencia y cumplimiento de los requerimientos del proyecto.",
        categoria: "instalacion",
        alt: "Instalación de barandas metálicas para escaleras de emergencia en Qantua",
      },
      {
        src: "/img/proyectos/qantua/04-cobertura-ducto-policarbanato-qantua.png",
        titulo: "Estructura metálica con cobertura de policarbonato",
        descripcion:
          "Fabricación e instalación de estructura metálica con cobertura de policarbonato para la protección de un ducto técnico en la azotea de Qantua Fase 1. La solución resguarda la infraestructura del edificio frente a la exposición ambiental.",
        categoria: "estructuras",
        alt: "Estructura metálica con cobertura de policarbonato en Qantua Fase 1",
      },
      {
        src: "/img/proyectos/qantua/05-instalacion-barandas-balcones-qantua-fase-2.png",
        titulo: "Instalación de barandas para balcones en obra",
        descripcion:
          "Barandas metálicas para balcones instaladas durante la etapa de construcción de Qantua Fase 2. La imagen muestra la uniformidad de montaje y alineación de cada módulo antes de la ejecución de los acabados finales de fachada.",
        categoria: "instalacion",
        alt: "Instalación de barandas metálicas para balcones en Qantua Fase 2",
      },
      {
        src: "/img/proyectos/qantua/06-proceso-barandas-balcones-azotea-qantua-fase-2.png",
        titulo: "Proceso de instalación de barandas en edificio multifamiliar",
        descripcion:
          "Vista frontal de una torre de Qantua Fase 2 durante su etapa de construcción. La imagen muestra las barandas metálicas instaladas en los balcones residenciales, mientras que en la azotea se observan sistemas provisionales de protección previos a la instalación de las barandas definitivas.",
        categoria: "instalacion",
        alt: "Proceso de instalación de barandas metálicas en azotea de Qantua Fase 2",
      },
      {
        src: "/img/proyectos/qantua/07-barandas-balcones-proceso-constructivo-qantua-fase-2.png",
        titulo: "Barandas para balcones en proceso constructivo",
        descripcion:
          "Vista de una torre de Qantua Fase 2 durante su etapa de construcción, con las barandas metálicas de balcones ya instaladas antes de la ejecución de los acabados finales de fachada.",
        categoria: "instalacion",
        alt: "Barandas metálicas para balcones en proceso constructivo en Qantua Fase 2",
      },
      {
        src: "/img/proyectos/qantua/08-barandas-balcones-rampas-qantua-fase-1.png",
        titulo: "Barandas para balcones y rampas de acceso",
        descripcion:
          "Vista interior de Qantua Fase 1 que muestra barandas metálicas en acabado negro mate instaladas en balcones residenciales y rampas de circulación. La imagen destaca la uniformidad del diseño y la integración arquitectónica de los elementos metálicos.",
        categoria: "barandas",
        alt: "Barandas metálicas para balcones y rampas de acceso en Qantua Fase 1",
      },
      {
        src: "/img/proyectos/qantua/09-rampas-circulacion-barandas-qantua-fase-1.png",
        titulo: "Barandas para rampas de circulación peatonal",
        descripcion:
          "Barandas metálicas en acabado negro mate instaladas en las rampas de circulación de Qantua Fase 1. La imagen destaca la continuidad del diseño, la seguridad en el desplazamiento peatonal y la integración de los elementos metálicos con la arquitectura del conjunto residencial.",
        categoria: "barandas",
        alt: "Barandas metálicas para rampas de circulación en Qantua Fase 1",
      },
      {
        src: "/img/proyectos/qantua/10-barandas-rampas-circulacion-qantua-fase-1.png",
        titulo: "Barandas negro mate para rampas de circulación",
        descripcion:
          "Barandas metálicas en acabado negro mate instaladas en las rampas de circulación de Qantua Fase 1. La imagen destaca la continuidad del sistema de protección y la adaptación de las barandas a los cambios de nivel.",
        categoria: "barandas",
        alt: "Barandas metálicas negro mate para rampas de circulación en Qantua Fase 1",
      },
      {
        src: "/img/proyectos/qantua/11-barandas-balcones-fachada-terminada-qantua-fase-1.png",
        titulo: "Barandas para balcones en fachada terminada",
        descripcion:
          "Barandas metálicas en acabado negro mate instaladas en los balcones de Qantua Fase 1. La imagen destaca la uniformidad del diseño, la alineación de los módulos y su integración con la fachada terminada.",
        categoria: "barandas",
        alt: "Barandas metálicas para balcones en fachada terminada de Qantua Fase 1",
      },
      {
        src: "/img/proyectos/qantua/12-cerco-perimetrico-aluzinc-qantua.png",
        titulo: "Cerco perimétrico de aluzinc",
        descripcion:
          "Cerco perimétrico de aluzinc instalado para la delimitación y separación entre Qantua Fase 1 y Qantua Fase 2. La solución proporciona cerramiento temporal y control visual durante el desarrollo de las obras.",
        categoria: "cercos",
        alt: "Cerco perimétrico de aluzinc entre Qantua Fase 1 y Fase 2",
      },
      {
        src: "/img/proyectos/qantua/13-vigas-metalicas-locales-comerciales-qantua.png",
        titulo: "Vigas metálicas para locales comerciales",
        descripcion:
          "Fabricación e instalación de vigas metálicas estructurales para los locales comerciales ubicados en la fachada exterior de Qantua. La estructura fue diseñada para soportar las futuras áreas comerciales del proyecto.",
        categoria: "estructuras",
        alt: "Vigas metálicas estructurales para locales comerciales en Qantua",
      },
      {
        src: "/img/proyectos/qantua/14-rejilla-metalica-ventilacion-ducto-qantua-fase-1.png",
        titulo: "Rejilla metálica para ventilación de ducto técnico",
        descripcion:
          "Fabricación e instalación de rejilla metálica de aluminio para ventilación y protección de ducto técnico en Qantua Fase 1. La solución permite la circulación permanente del aire hacia los espacios técnicos del edificio.",
        categoria: "estructuras",
        alt: "Rejilla metálica para ventilación de ducto técnico en Qantua Fase 1",
      },
      {
        src: "/img/proyectos/qantua/15-estructura-metalica-mesa-proceso-qantua-fase-2.png",
        titulo: "Estructura metálica para mesa integrada",
        descripcion:
          "Proceso de fabricación e instalación de estructura metálica para mesa integrada en un departamento de Qantua Fase 2. La imagen muestra la base estructural en acero con acabado negro mate durante la etapa previa a la colocación de la superficie final.",
        categoria: "mobiliario",
        alt: "Estructura metálica para mesa integrada en Qantua Fase 2",
      },
      {
        src: "/img/proyectos/qantua/16-barandas-azotea-proceso-instalacion-qantua-fase-2.png",
        titulo: "Proceso de instalación de barandas en azotea",
        descripcion:
          "Proceso de fabricación e instalación de barandas metálicas para la azotea de Qantua Fase 2. La imagen muestra una etapa inicial de montaje en obra, donde los módulos metálicos se encuentran parcialmente instalados y en proceso de alineación y fijación.",
        categoria: "instalacion",
        alt: "Proceso de instalación de barandas metálicas en azotea de Qantua Fase 2",
      },
      {
        src: "/img/proyectos/qantua/17-barandas-rampa-circulacion-qantua-fase-2.png",
        titulo: "Barandas para rampa de circulación peatonal",
        descripcion:
          "Barandas metálicas en acabado negro mate instaladas en la rampa de circulación peatonal de Qantua Fase 2. El sistema proporciona seguridad en los desplazamientos y delimita las áreas de circulación.",
        categoria: "barandas",
        alt: "Barandas metálicas para rampa de circulación peatonal en Qantua Fase 2",
      },
      {
        src: "/img/proyectos/qantua/18-barandas-azotea-con-base-anticorrosiva-qantua-fase-2.png",
        titulo: "Barandas para azotea con base anticorrosiva",
        descripcion:
          "Barandas metálicas instaladas en la azotea de Qantua Fase 2 durante la etapa de acondicionamiento previo al acabado final. La imagen muestra los elementos metálicos con aplicación de base anticorrosiva.",
        categoria: "instalacion",
        alt: "Barandas metálicas para azotea con base anticorrosiva en Qantua Fase 2",
      },
      {
        src: "/img/proyectos/qantua/19-instalacion-pasamanos-locales-comerciales-qantua-fase-2.png",
        titulo: "Instalación de pasamanos en locales comerciales",
        descripcion:
          "Instalación de pasamanos metálicos en escaleras de circulación para locales comerciales de Qantua Fase 2. Diseño moderno en acabado negro mate.",
        categoria: "instalacion",
        alt: "Instalación de pasamanos metálicos en locales comerciales de Qantua Fase 2",
      },
      {
        src: "/img/proyectos/qantua/20-cuarto-bombas-antes-instalacion-tapas-metalicas.png",
        titulo: "Cuarto de bombas antes de instalación de tapas",
        descripcion:
          "Estado del cuarto de bombas previo a la instalación de tapas metálicas registrables en plancha estriada.",
        categoria: "instalacion",
        alt: "Cuarto de bombas antes de la instalación de tapas metálicas en Qantua",
      },
      {
        src: "/img/proyectos/qantua/21-estructura-metalica-ducto-antes-qantua-fase-1.png",
        titulo: "Ducto antes de cobertura de policarbonato",
        descripcion:
          "Estado del ducto técnico en azotea de Qantua Fase 1 previo a la instalación de la cobertura de policarbonato.",
        categoria: "estructuras",
        alt: "Ducto técnico antes de la cobertura de policarbonato en Qantua Fase 1",
      },
      {
        src: "/img/proyectos/qantua/22-estructura-metalica-mesa-departamento-qantua.png",
        titulo: "Estructura metálica para mesa integrada",
        descripcion:
          "Fabricación e instalación de estructura metálica tubular para soporte de mesa integrada en departamentos residenciales de Qantua Fase 2.",
        categoria: "mobiliario",
        alt: "Estructura metálica para mesa integrada en departamento de Qantua Fase 2",
      },
      {
        src: "/img/proyectos/qantua/23-rejilla-metalica-ducto-tecnico-qantua.png",
        titulo: "Rejilla metálica para ducto técnico",
        descripcion:
          "Fabricación e instalación de rejillas metálicas para ductos técnicos en las torres de Qantua Fase 1 y Fase 2.",
        categoria: "estructuras",
        alt: "Rejilla metálica instalada en ducto técnico de Qantua",
      },
      {
        src: "/img/proyectos/qantua/24-tapas-metalicas-cuarto-bombas-qantua.png",
        titulo: "Tapas metálicas para cuarto de bombas",
        descripcion:
          "Tapas metálicas registrables en plancha estriada instaladas en el cuarto de bombas de Qantua.",
        categoria: "estructuras",
        alt: "Tapas metálicas instaladas en cuarto de bombas de Qantua",
      },
      {
        src: "/img/proyectos/qantua/25-cobertura-policarbonato-ducto-gas-qantua.png",
        titulo: "Cobertura de policarbonato para ducto de gas",
        descripcion:
          "Cobertura de policarbonato instalada sobre estructura metálica para protección del ducto de gas en azotea.",
        categoria: "estructuras",
        alt: "Cobertura de policarbonato instalada en ducto de gas de Qantua",
      },
      {
        src: "/img/proyectos/qantua/26-barandas-azotea-terminadas-qantua.png",
        titulo: "Barandas para azotea terminadas",
        descripcion:
          "Barandas metálicas en acabado negro mate instaladas y terminadas en azotea de Qantua Fase 2 para protección perimetral.",
        categoria: "barandas",
        alt: "Barandas metálicas terminadas en azotea de Qantua Fase 2",
      },
      // 👇 NUEVAS FOTOS — CHUTE METÁLICO QANTUA FASE 3
      {
        src: "/img/proyectos/qantua/29-chute-residuos-qantua-fase-3.png",
        titulo: "Chute metálico para evacuación de residuos en Qantua Fase 3",
        descripcion:
          "Vista inferior del chute metálico para evacuación de residuos instalado en Qantua Fase 3. La estructura vertical se extiende desde la azotea hasta los niveles inferiores del edificio, permitiendo la recolección y conducción segura de residuos generados en los distintos pisos. La solución incorpora soportes metálicos de fijación y elementos diseñados para garantizar estabilidad, durabilidad y correcto funcionamiento dentro de la infraestructura del proyecto.",
        categoria: "estructuras",
        alt: "Chute metálico para evacuación de residuos instalado en Qantua Fase 3",
      },
      {
        src: "/img/proyectos/qantua/30-instalacion-chute-residuos-qantua-fase-3.png",
        titulo: "Instalación de chute metálico de residuos en edificio multifamiliar",
        descripcion:
          "Vista exterior de los trabajos de instalación de un chute metálico para evacuación de residuos en Qantua Fase 3. La imagen muestra el sistema vertical durante la etapa constructiva del edificio, evidenciando su integración con la estructura de concreto armado y los puntos de fijación que garantizan estabilidad a lo largo de los distintos niveles. El sistema permitirá la conducción segura de residuos desde los pisos superiores hasta el área de recolección del proyecto.",
        categoria: "instalacion",
        alt: "Instalación de chute metálico para evacuación de residuos en Qantua Fase 3",
      },
      {
        src: "/img/proyectos/qantua/32-boca-descarga-chute-residuos-qantua-fase-3.png",
        titulo: "Boca de descarga de chute metálico en Qantua Fase 3",
        descripcion:
          "Boca de descarga del chute metálico instalado en Qantua Fase 3, diseñada para recibir y canalizar los residuos y materiales de obra provenientes de los niveles superiores del edificio. El sistema permite una evacuación controlada de escombros y desperdicios de construcción, contribuyendo a mantener el orden, la seguridad y la eficiencia operativa durante la ejecución del proyecto.",
        categoria: "instalacion",
        alt: "Boca de descarga de chute metálico para residuos en Qantua Fase 3",
      },
    ],

    videos: [
      {
        src: "/img/proyectos/qantua/recorridoQantua.mp4",
        titulo: "Recorrido por las barandas de balcones en Qantua",
        descripcion:
          "Video grabado desde la azotea del proyecto, mostrando una vista panorámica de las barandas metálicas instaladas en los balcones de Qantua, con un enfoque hacia abajo para apreciar el acabado y la magnitud de la obra.",
        poster: "/img/proyectos/qantua/28-vistaIntegralQantuaF1&F2.jpeg",
      },
      {
        src: "/img/proyectos/qantua/VistaIntegralQantuaF1_amp_F2.mp4",
        titulo: "Vista integral de Qantua Fase 1 y Qantua Fase 2",
        descripcion:
          "Vista panorámica en video del conjunto residencial, apreciando la integración arquitectónica de las torres y los elementos metálicos fabricados e instalados por LUDIER.",
        poster: "/img/proyectos/qantua/28-vistaIntegralQantuaF1&F2.jpeg",
      },
      // 👇 NUEVO VIDEO — FABRICACIÓN DE SOPORTES PARA CHUTE QANTUA FASE 3
      {
        src: "/img/proyectos/qantua/31-fabricacion-soportes-chute-residuos-qantua-fase-3.mp4",
        titulo: "Fabricación de soportes metálicos para chute de residuos - Qantua Fase 3",
        descripcion:
          "Video del proceso de fabricación y soldadura de los soportes metálicos que fijan los tramos del chute de residuos a la estructura del edificio en Qantua Fase 3. Los elementos mostrados garantizan estabilidad, alineación y resistencia durante la operación del sistema de evacuación de escombros.",
        poster: "/img/proyectos/qantua/32-boca-descarga-chute-residuos-qantua-fase-3.png",
      },
    ],
  },

  hilton: {
    servicios: [
      {
        id: "chute-metalico-19-pisos",
        titulo: "Chute metálico para evacuación de residuos - 19 pisos",
        descripcion:
          "Fabricación e instalación de sistema de chute metálico para la evacuación de residuos en el proyecto Hotel Hilton MDP. La estructura de 19 pisos fue diseñada para optimizar la gestión de escombros durante la construcción, garantizando seguridad y eficiencia operativa.",
        tipo: "final",
        fotos: [
          {
            src: "/img/proyectos/Hotel_Hilton/ChuteMetalicoHotelHilton_img1.jpeg",
            etapa: "final",
            alt: "Chute metálico instalado en el Hotel Hilton MDP de 19 pisos",
          },
        ],
      },
    ],
    fotos: [
      {
        src: "/img/proyectos/Hotel_Hilton/ChuteMetalicoHotelHilton_img1.jpeg",
        titulo: "Chute metálico de 19 pisos para Hotel Hilton MDP",
        descripcion:
          "Fabricación e instalación de chute metálico para evacuación de residuos en el proyecto Hotel Hilton MDP, ubicado en Chacarilla, Surco. La estructura de 19 pisos fue diseñada para optimizar la gestión de escombros durante la construcción, garantizando seguridad y eficiencia operativa.",
        categoria: "estructuras",
        alt: "Chute metálico instalado en el Hotel Hilton MDP de 19 pisos",
      },
    ],
    videos: [
      {
        src: "/img/proyectos/Hotel_Hilton/FuncionamientoChuteVideo.mp4",
        titulo: "Funcionamiento del chute metálico - Hotel Hilton MDP",
        descripcion:
          "Video demostrativo del funcionamiento del chute metálico instalado en el Hotel Hilton MDP. El sistema permite la evacuación eficiente y segura de residuos desde los pisos superiores hasta el punto de acopio en planta baja, optimizando la gestión de escombros durante la construcción.",
        poster: "/img/proyectos/Hotel_Hilton/ChuteMetalicoHotelHilton_img1.jpeg",
      },
    ],
  },

  "edificio-echenique-355": {
    servicios: [
      {
        id: "modificacion-cerramiento",
        titulo: "Modificación y reubicación de puerta y cerramiento metálico",
        descripcion:
          "Retiro y desplazamiento de cerco metálico 70 cm hacia la vereda (10 ml). Incluye el traslado e instalación de la puerta pequeña, cierre del espacio libre sobrante con plancha metálica y el cerramiento de los laterales generados por el desplazamiento.",
        tipo: "final",
        fotos: [
          {
            src: "/img/EDIFICIO ECHENIQUE 355_Proyecto.png",
            etapa: "final",
            alt: "Modificación de cerramiento metálico en Edificio Echenique 355",
          },
        ],
      },
    ],
    fotos: [
      {
        src: "/img/EDIFICIO ECHENIQUE 355_Proyecto.png",
        titulo: "Modificación de Cerramiento Metálico – Edificio Echenique 355",
        descripcion:
          "Trabajo de modificación y reubicación de puerta y cerramiento metálico. Se realizó el retiro y desplazamiento de cerco metálico 70 cm hacia la vereda (10 ml), traslado e instalación de la puerta pequeña, cierre del espacio libre sobrante con plancha metálica y el cerramiento de los laterales generados por el desplazamiento.",
        categoria: "cercos",
        alt: "Edificio Echenique 355 - Modificación de cerramiento metálico",
      },
    ],
    videos: [],
  },

  // Proyecto Elant Fase 3: servicios terminados y fotografías de obra.
  "elant-fase-3": {
    servicios: [],
    fotos: [
      {
        src: "/img/proyectos/Elant/puerta-metalica-azul-pasillo-interior.jpg",
        titulo: "Puerta metálica de seguridad para pasillos interiores",
        descripcion:
          "Fabricación e instalación de puerta metálica con acabado azul en pasillo interior. Diseño robusto de herrería que optimiza el control de accesos y brinda seguridad al tránsito peatonal en la obra.",
        categoria: "instalacion",
        alt: "Puerta metálica azul instalada en pasillo interior del Proyecto Elant",
      },
      {
        src: "/img/proyectos/Elant/puerta-metalica-azul-con-refuerzos-verticales.png",
        titulo: "Puerta metálica con refuerzos verticales de alta resistencia",
        descripcion:
          "Estructura de puerta metálica reforzada con perfiles verticales para máxima resistencia al impacto. Solución ideal para áreas de alto tráfico que requieren durabilidad y seguridad extrema.",
        categoria: "estructuras",
        alt: "Puerta metálica reforzada con perfiles verticales en Elant Fase 3",
      },
      {
        src: "/img/proyectos/Elant/fabricacion-tapa-metalica-abatible-en-puerta.png",
        titulo: "Fabricación de tapa metálica abatible para pase de tubería",
        descripcion:
          "Solución precisa de carpintería metálica diseñada para el pase seguro de mangueras de bombeo de concreto. Incluye fabricación de marco y sistema de cierre abatible para mantener la hermeticidad del área.",
        categoria: "instalacion",
        alt: "Tapa metálica abatible fabricada para pase de tubería de concreto",
      },
      {
        src: "/img/proyectos/Elant/fabricacion-tapa-metalica-abatible-acceso-sotano.png",
        titulo: "Tapa abatible metálica para acceso a sótano",
        descripcion:
          "Habilitación de acceso seguro hacia sótano mediante la fabricación e instalación de una tapa metálica abatible de alta resistencia. Diseñada para soportar cargas y facilitar el ingreso del personal de obra.",
        categoria: "estructuras",
        alt: "Tapa metálica abatible instalada en acceso a sótano del Proyecto Elant",
      },
      ...fotosPedestalesDistrito34,
    ],
    videos: [],
  },

      "catalina-tower": {
    servicios: [
      {
        id: "chute-metalico-10-pisos",
        titulo: "Chute metálico para evacuación de residuos - 10 pisos",
        descripcion:
          "Fabricación e instalación de sistema de chute metálico para evacuación de residuos en el Edificio Catalina Tower. La estructura vertical de 10 pisos fue diseñada para optimizar la gestión de escombros durante la construcción, incluyendo suministro de materiales, mano de obra especializada y desmontaje final. El proyecto, desarrollado por Constructoría Inmobiliaria M&J S.A.C. en La Victoria, demandó una solución eficiente y segura para un edificio multifamiliar de 10 niveles.",
        tipo: "final",
        fotos: [
          {
            src: "/img/proyectos/catalina-tower/chute-metalico-evacuacion-escombros-catalina-tower-lima.jpg",
            etapa: "final",
            alt: "Vista superior del chute metálico para evacuación de escombros instalado por LUDIER en el proyecto Catalina Tower de La Victoria, Lima.",
          },
        ],
      },
    ],
    fotos: [
      {
        src: "/img/proyectos/catalina-tower/chute-metalico-evacuacion-escombros-catalina-tower-lima.jpg",
        titulo: "Chute metálico para evacuación de escombros en Catalina Tower",
        descripcion:
          "Vista desde los niveles superiores del sistema de chute metálico instalado por LUDIER en el proyecto Catalina Tower, diseñado para la evacuación segura y eficiente de residuos de construcción en edificios de altura, optimizando la productividad y seguridad en obra. La estructura vertical recorre los 10 pisos del edificio, permitiendo una gestión ordenada de los escombros desde los niveles superiores hasta el punto de acopio en planta baja.",
        categoria: "estructuras",
        alt: "Vista superior del chute metálico para evacuación de escombros en el proyecto Catalina Tower",
      },
      {
        src: "/img/proyectos/catalina-tower/tolva-chute-metalico-evacuacion-escombros-catalina-tower.jpg",
        titulo: "Tolva de carga del chute metálico en Catalina Tower",
        descripcion:
          "Detalle de la tolva de alimentación del chute metálico fabricado e instalado por LUDIER para el proyecto Catalina Tower. Diseñada para facilitar la descarga controlada de escombros desde los diferentes pisos del edificio, mejorando la seguridad del personal y la eficiencia en la gestión de residuos de construcción. Su diseño permite una evacuación rápida y sin riesgos operativos, cumpliendo con los estándares exigidos en edificaciones multifamiliares.",
        categoria: "instalacion",
        alt: "Tolva de carga del chute metálico instalada en nivel de obra para la evacuación segura de escombros en el proyecto Catalina Tower",
      },
      {
        src: "/img/proyectos/catalina-tower/catalina-tower-chute-metalico-lima-ludier.jpg",
        titulo: "Chute metálico instalado en obra - Catalina Tower",
        descripcion:
          "Vista integral del sistema de chute metálico instalado por LUDIER en el Edificio Catalina Tower, en el distrito de La Victoria, Lima. La imagen muestra la estructura vertical completa del chute, diseñada para la evacuación controlada de residuos de construcción en un edificio multifamiliar de 10 pisos. El sistema incluye ductos metálicos, tolvas y soportes estructurales, garantizando seguridad, eficiencia operativa y cumplimiento de los protocolos de obra.",
        categoria: "instalacion",
        alt: "Chute metálico instalado en el proyecto Catalina Tower de La Victoria, Lima",
      },
    ],
    videos: [
      {
        src: "/img/proyectos/catalina-tower/evacuacion-escombros-chute-metalico-edificio-catalina-tower.mp4",
        titulo: "Funcionamiento del chute metálico - Catalina Tower",
        descripcion:
          "Demostración operativa del chute metálico fabricado e instalado por LUDIER para el proyecto Catalina Tower. El video muestra el proceso de evacuación de residuos de construcción mediante un sistema diseñado para trabajos en altura, garantizando seguridad, eficiencia operativa y cumplimiento de los estándares exigidos en edificaciones multifamiliares. La solución permite una descarga controlada de escombros desde los 10 pisos del edificio hasta el punto de acopio, reduciendo riesgos para el personal y optimizando la productividad en obra.",
        poster: "/img/proyectos/catalina-tower/chute-metalico-evacuacion-escombros-catalina-tower-lima.jpg",
      },
    ],
  },

  "eucaliptos-248": {
    servicios: [
      {
        id: "chute-metalico-escombros",
        titulo: "Chute metálico para evacuación de escombros",
        descripcion:
          "Fabricación e instalación de un chute metálico en dos zonas de cuatro pisos cada una en Eucaliptos 248. El trabajo incluyó soportes, anclajes y una curva de plancha rolada de 2,5 mm en una de las zonas.",
        tipo: "final",
        fotos: fotosChuteEucaliptos248.map(({ src, alt }) => ({ src, alt, etapa: "final" })),
      },
    ],
    fotos: fotosChuteEucaliptos248,
    videos: [],
  },

  "distrito-34": {
    servicios: [
      {
        id: "pedestales-senalizacion-estacionamiento",
        titulo: "Pedestales metálicos para letreros de venta de estacionamientos",
        descripcion:
          "Fabricación e instalación de 143 pedestales metálicos para letreros de venta de estacionamientos en Distrito 34, con pintura epóxica, acabado negro brillante y anclaje mediante pernos de expansión sobre concreto.",
        tipo: "final",
        fotos: [
          {
            src: "/img/proyectos/Distrito34/pedestalesMetalicos.jpg",
            etapa: "final",
            alt: "Vista frontal de los pedestales metálicos con letreros de venta de estacionamientos en Distrito 34",
          },
          {
            src: "/img/pedestalesMetalicos-lateral.png",
            etapa: "final",
            alt: "Vista lateral de los pedestales metálicos con letreros de venta de estacionamientos en Distrito 34",
          },
        ],
      },
    ],
    fotos: [
      {
        src: "/img/proyectos/Distrito34/PuertaInstaladaDistrito34.png",
        titulo: "Puerta peatonal metálica instalada con chapa de seguridad",
        descripcion:
          "Fabricación e instalación de puerta peatonal metálica en el Proyecto Distrito 34. Incluye refuerzos estructurales, bisagras de alta resistencia y cerradura de seguridad para garantizar el control de accesos en la obra.",
        categoria: "instalacion",
        alt: "Puerta peatonal metálica instalada con chapa de seguridad en Distrito 34",
      },
      {
        src: "/img/proyectos/Distrito34/puertaMetalicaDistrito34.jpg",
        titulo: "Puerta metálica abatible para acceso principal",
        descripcion:
          "Detalle de la puerta metálica abatible fabricada a medida e instalada en el acceso principal del Proyecto Distrito 34. Acabado anticorrosivo y diseño robusto para alto tránsito.",
        categoria: "instalacion",
        alt: "Puerta metálica abatible instalada en acceso principal de Distrito 34",
      },
      {
        src: "/img/proyectos/Distrito34/RetirodeCercoDistrito34.png",
        titulo: "Retiro y corte de cerco metálico para habilitación de portón",
        descripcion:
          "Trabajos de corte y retiro de la hoja de cerco metálico existente para habilitar el espacio del nuevo portón abatible, cumpliendo con los protocolos de seguridad en obra y el posterior cerramiento de la estructura.",
        categoria: "estructuras",
        alt: "Retiro y corte de cerco metálico en el Proyecto Distrito 34",
      },
      ...fotosPedestalesDistrito34,
    ],
    videos: [],
  },
};

/** Retorna la galería de un proyecto o null si no existe. */
export function getGaleriaProyecto(slug: string): GaleriaProyecto | null {
  return GALERIAS[slug] ?? null;
}
