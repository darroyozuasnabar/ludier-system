// lib/proyectos-data.ts
//
// Datos puros de proyectos — SIN "use client"
// Se pueden importar desde Client Components Y Server Components
// SECURITY PUBLIC: solo información publicable; sin importes ni referencias internas de cotizaciones.

export type Proyecto = {
  id: number;
  slug: string;
  titulo: string;
  cliente?: string;
  ubicacion: string;
  servicios: string[];
  estado?: "cotizado" | "en-ejecucion";
  seo?: { titulo: string; descripcion: string };
  servicioRelacionado?: { titulo: string; href: string };
  resultado: string;
  imagen: string;
  // FIX D34: texto alternativo opcional, sin cambiar el formato de los proyectos existentes.
  alt?: string;
  categoria: "residencial" | "comercial" | "industrial";
};

export const proyectosData: Proyecto[] = [
  // 1. QANTUA
  {
    id: 6,
    slug: "qantua",
    titulo: "Proyecto Qantua (Fases 1, 2 y 3)",
    cliente: "Desarrollo Plaza Grau S.A.C. / Grupo LAR",
    ubicacion: "Cercado de Lima (Av. Grau / Jr. Azángaro / Jr. Lampa)",
    categoria: "residencial",
    servicios: [
      "Portones y Cerramientos: Fabricación e instalación de portones metálicos, cerramientos perimetrales de Aluzinc TR4 de gran altura, malla Raschell desmontable y cerco estructural ASTM A36.",
      "Barandas, Pasamanos y Escaleras: Instalación masiva de barandas en balcones, rampas y techos, pasamanos de alta resistencia, escaleras de evacuación y escaleras de gato galvanizadas con canastilla de protección.",
      "Chutes Metálicos: Fabricación, instalación, mantenimiento y desmontaje de chutes de escombros para las 6 torres del proyecto (Fases 1 y 2).",
      "Fase 3: Fabricación de soportes e instalación de un chute metálico para evacuación de residuos de obra.",
      "Estructuras Complementarias: Montaje de techos metálicos, estructuras y techado de policarbonato en ductos de gas, fabricación de anclajes para ascensores y ganchos de izaje.",
      "Elementos de Seguridad y Detalle: Suministro de racks para bicicletas, ciclopuertos, escotillas hidráulicas, rejillas electrosoldadas, rejillas de sumidero, tapas de canaleta y cerramiento de vanos en fachadas.",
      "Trabajos Auxiliares y Modificaciones: Apertura y cierre temporal de cercos, desmontaje de almacenes de ascensores, reparación de portones corredizos, estructuras para lavaderos y modificaciones estructurales en obra.",
      "Fase 2: Retiro total de 76 metros lineales de cerco perimétrico de obra.",
      "Fase 3, torres G y H: Fabricación, traslado e instalación de barandas y pasamanos para balcones, escaleras de evacuación, rampas, azoteas y locales comerciales.",
      "Fase 3, torres G y H: Vigas metálicas de ingreso, escaleras de gato con canastilla para acceso a azoteas y cisternas, escotillas de acceso a techo y ventanas de inspección de cisterna.",
      "Fase 3, torres G y H: Coberturas metálicas con policarbonato, protecciones para ductos y rejillas para ductos de gas, sumideros, drenajes y cuarto de bombas.",
      "Fase 3, torres G y H: Racks verticales para bicicletas, rejas tipo persiana para cajas de ascensores, escuadras de encofrado, ganchos para ascensores y soporte metálico para lavatorio en amenidades.",
    ],
    resultado:
      "Participación integral y continua en las Fases 1 y 2. LUDIER se consolidó como el socio estratégico de Grupo LAR, demostrando una capacidad operativa inigualable para ejecutar desde la seguridad perimetral hasta los acabados arquitectónicos. Mantenemos una alianza comercial activa para continuar brindando soluciones metalmecánicas integrales en las siguientes etapas del proyecto.",
    imagen: "/img/Qantua.jpg",
  },
  // 2. ZENDAI
  {
    id: 1,
    slug: "zendai",
    titulo: "Edificio Zendai",
    cliente: "Desarrollo Inmobiliario FG S.A.C. / Grupo LAR",
    ubicacion: "Jr. Francisco Graña 153, Santa Catalina, La Victoria, Lima",
    categoria: "residencial",
    servicios: [
      "Fabricación e instalación de barandas metálicas de seguridad en balcones de fachada frontal y laterales.",
      "Suministro de barandas con tubo cuadrado estructural, guarderas y acabado epóxico color negro.",
      "Instalación de parantes metálicos de alta resistencia con planchas de anclaje.",
      "Fabricación e instalación de chute metálico para evacuación de residuos en edificio de 28 pisos.",
      "Cumplimiento de rigurosos estándares corporativos de seguridad, incluyendo SCTR y EPP para todo el personal."
    ],
    resultado:
      "Consolidación como proveedor corporativo del Grupo LAR. Se demostró la capacidad técnica para fabricar e instalar sistemas de seguridad metálicos de gran escala en un edificio de 28 pisos. La relación comercial se mantiene activa y en constante expansión, posicionando a LUDIER como el proveedor recurrente para futuras adecuaciones y nuevos proyectos de infraestructura.",
    imagen: "/img/zendai.jpg",
  },
  {
    id: 13,
    slug: "560-place",
    titulo: "560 Place",
    cliente: "NOI Inmobiliaria",
    ubicacion: "La Victoria, Lima (Av. Esteban Campodónico 560, Santa Catalina)",
    categoria: "residencial",
    // Registro real del montaje; no implica que toda la obra haya concluido.
    estado: "en-ejecucion",
    seo: {
      titulo: "Chute metálico de 22 pisos en 560 Place | LUDIER",
      descripcion:
        "Chute metálico para 22 pisos y techos provisionales en 560 Place, La Victoria. Fotos y videos del montaje de estructuras de protección por LUDIER.",
    },
    servicios: [
      "Chute metálico para 22 pisos y azotea: fabricación e instalación de un sistema con curva para evacuar escombros, con verificación de funcionamiento y desmontaje al finalizar la obra.",
      "Techos provisionales de protección: fabricación y montaje de cuatro estructuras de soporte con cobertura prevista de tablero fenólico de 18 mm, con distintas dimensiones y alturas según el área de instalación.",
    ],
    resultado:
      "En 560 Place, en Santa Catalina, La Victoria, LUDIER desarrolla la fabricación e instalación de un chute metálico para evacuar escombros en un edificio de 22 pisos y azotea. El registro de obra muestra el ducto instalado junto a la fachada. El alcance del sistema contempla tolvas de recepción, soportes, una curva de descarga y desmontaje al finalizar la obra. El registro incorpora además el montaje de estructuras metálicas para techos provisionales de protección y el izaje de materiales. Este servicio comprende cuatro cubiertas con tablero fenólico de 18 mm.",
    imagen: "/img/560Place.png",
    alt: "Render de la fachada del edificio residencial 560 Place en Santa Catalina, La Victoria, Lima",
  },
  {
    id: 14,
    slug: "costa-sur",
    titulo: "Edificio Costa Sur",
    ubicacion: "Mal. Cisneros 790, Miraflores, Provincia de Lima",
    categoria: "residencial",
    seo: {
      titulo: "Chute metálico en Costa Sur, Miraflores | LUDIER",
      descripcion:
        "Instalación de chute metálico para evacuar escombros en el Edificio Costa Sur, Miraflores. Fotos del recorrido por la fachada y videos del izaje y montaje.",
    },
    servicioRelacionado: {
      titulo: "Chutes metálicos para construcción",
      href: "/servicios/chutes-metalicos-para-construccion",
    },
    servicios: [
      "Montaje de un chute metálico por tramos para evacuar escombros en el Edificio Costa Sur, en Miraflores.",
      "Izaje y posicionamiento de tramos del ducto junto a los balcones del edificio.",
    ],
    resultado:
      "En el Edificio Costa Sur, en Miraflores, LUDIER instaló un chute metálico para conducir escombros desde los niveles de trabajo hasta la zona inferior de la obra. Las fotos muestran el recorrido vertical del ducto por la fachada. Los videos documentan el izaje de un tramo y el trabajo de montaje junto a los balcones.",
    imagen: "/img/proyectos/costa-sur/fachada-costa-sur-miraflores.webp",
    alt: "Render de la fachada del Edificio Costa Sur en Miraflores, Lima",
  },
    // 5. PROYECTO ELANT FASE 3
  {
    id: 9,
    slug: "elant-fase-3",
    titulo: "Proyecto Elant Fase 3",
    cliente: "Grupo LAR",
    ubicacion: "Av. Canadá 155, La Victoria, Lima",
    categoria: "residencial",
    servicios: [
      "Trabajos varios de carpintería y cerrajería metálica en obra.",
      "Apertura de acceso hacia sótano: corte y habilitación de espacio en escalera (Piso 1) para ingreso seguro.",
      "Fabricación de ventana metálica abatible para pase de tubería de bombeo de concreto.",
      "Servicio integral de cerrajería: instalación de chapas nuevas y soldadura de bisagras en puertas de acceso.",
      "Retiro y desmontaje de cerco metálico existente.",
      "Fabricación de 34 estructuras metálicas para pedestales de señalización (bases, postes y marcos de 60x40 cm) con pintura epóxica y gloss negro.",
      "Perforación e instalación de pedestales con pernos de expansión mecánicos sobre piso de concreto en el estacionamiento.",
      // Servicio independiente: 34 pedestales fabricados e instalados y 36 desmontados.
      "Desmontaje y retiro de 36 pedestales metálicos, con acopio dentro del edificio y resane con mortero de las perforaciones en concreto.",
    ],
    resultado:
      "Ejecución de trabajos complementarios de alta precisión en el Proyecto Elant Fase 3, un desarrollo residencial de Grupo LAR en La Victoria. LUDIER demostró agilidad técnica para resolver requerimientos de cerrajería, habilitación de accesos, fabricación de estructuras de señalización y montaje de pedestales con pernos de expansión sobre concreto. La intervención puntual refuerza nuestra confiabilidad como proveedor operativo de Grupo LAR, garantizando nuestra disponibilidad para los futuros trabajos y adecuaciones que requiera el proyecto. Los 34 pedestales fabricados con pintura epóxica y gloss negro cumplieron con los estándares de señalización y seguridad exigidos por la constructora. El alcance incluye además el desmontaje y retiro de 36 pedestales, su acopio dentro del edificio y el resane de las perforaciones con mortero.",
    imagen: "/img/ProyectoElant.jpg",
  },
    // FIX D34: actualizar la obra existente conservando su ID, URL y galería.
  {
    id: 10,
    slug: "distrito-34",
    titulo: "Distrito 34",
    cliente: "Grupo LAR",
    ubicacion: "Av. República de Panamá 4075, Surquillo, Lima",
    categoria: "residencial",
    servicios: [
      "Habilitación de portón abatible mediante corte de hoja de cerco metálico existente.",
      "Fabricación e instalación de puerta peatonal de seguridad con cerradura de alta resistencia.",
      "Suministro y anclaje de postes estructurales para soporte de nuevos accesos.",
      "Fabricación e instalación de 143 pedestales metálicos para letreros de venta de estacionamientos.",
      "Armado de estructura: plancha base inferior de 15x15x3/8\", poste central en tubo de 1 1/4\" de 1.30 m de altura, y marco superior de 60x40 cm.",
      "Aplicación de pintura base epóxica y acabado final en gloss negro.",
      "Perforación e instalación con cuatro (4) pernos de expansión mecánicos sobre piso de concreto.",
      // Servicio independiente de la fabricación e instalación de los 143 pedestales.
      "Desmontaje y retiro de 143 pedestales metálicos, con acopio dentro del edificio y resane con mortero de las perforaciones en concreto.",
    ],
    resultado:
      "Ejecución de trabajos de herrería y adecuación de accesos en la obra. Fabricación e instalación de 143 pedestales metálicos para letreros de venta de estacionamientos en Distrito 34 de Grupo LAR. El servicio incluyó armado de estructuras, pintura epóxica, acabado gloss negro y anclaje con pernos de expansión sobre concreto. El alcance incluye además el desmontaje y retiro de 143 pedestales, su acopio dentro del edificio y el resane de las perforaciones con mortero.",
    imagen: "/img/Distrito34.jpg",
    alt: "Distrito 34 de Grupo LAR",
  },

    // 11. CATALINA TOWER
  {
    id: 11,
    slug: "catalina-tower",
    titulo: "Edificio Catalina Tower",
    cliente: "Constructoría Inmobiliaria M&J S.A.C.",
    ubicacion: "Jr. Carlos Ernesto Krumdieck 295, Urb. Santa Catalina, La Victoria, Lima",
    categoria: "residencial",
    servicios: [
      "Servicio integral de instalación y desmontaje de chute metálico para evacuación de residuos.",
      "Suministro de materiales: cilindros/ductos metálicos, tolvas y soportes estructurales.",
      "Mano de obra de instalación desde el piso 1 al piso 10 del edificio.",
      "Desmontaje final del sistema al terminar la obra.",
      "Incluye mano de obra calificada, consumibles de soldadura, equipos de soldar, EPP completos y SCTR vigente de todo el personal asignado.",
    ],
    resultado:
      "Instalación exitosa del sistema de chute metálico para evacuación de residuos en el Edificio Catalina Tower. LUDIER demostró su capacidad operativa para ejecutar la instalación y el desmontaje en un edificio de 10 pisos, cumpliendo con los plazos acordados (15 días calendario) y los protocolos de seguridad. La obra se entregó sin observaciones, consolidando la confianza del cliente en nuestras soluciones metalmecánicas.",
    imagen: "/img/CatalinaTower.png",
  },  
  
  {
    id: 12,
    slug: "eucaliptos-248",
    titulo: "Eucaliptos 248",
    cliente: "XYZ Inmobiliaria",
    ubicacion: "Jr. Los Eucaliptos 248, Santiago de Surco, Lima",
    categoria: "residencial",
    servicios: [
      "Suministro, fabricación e instalación de un chute metálico para evacuar escombros y desperdicios de obra en dos zonas de cuatro pisos cada una.",
      "Fabricación e instalación de una curva de plancha rolada de 2,5 mm de espesor en una de las zonas.",
      "Montaje de soportes, anclajes y accesorios del sistema de descarga.",
      "Desmontaje del chute al finalizar la obra, incluido en el alcance del servicio.",
    ],
    resultado:
      "Se instaló un chute metálico para la evacuación de escombros en Eucaliptos 248. El montaje abarcó cuatro pisos por zona y se incorporó una curva de plancha rolada para adaptar el recorrido a una de las dos zonas.",
    imagen: "/img/eucaliptos248.png",
  },


  // HOTEL HILTON
  {
    id: 7,
    slug: "hilton",
    titulo: "Hotel Hilton",
    cliente: "MDP CONSTRUCCIONES S.A.C.",
    ubicacion: "Chacarilla, Surco",
    categoria: "comercial",
    servicios: [
      "Fabricación e instalación de sistema integral de chute metálico para evacuación de escombros.",
      "Estructura vertical con recorrido en 19 pisos y sótano, incluyendo suministro de materiales y montaje en obra.",
      "Fabricación de curva de empalme en primer piso con plancha rolada de 2.5 mm de espesor y fijación estructural.",
      "Diseño de anclajes, soportería y refuerzos para garantizar la seguridad y estabilidad del sistema en altura.",
      "Acabados anticorrosivos y control de calidad en soldadura."
    ],
    resultado:
      "Instalación exitosa del sistema de evacuación de residuos para el Hotel Hilton MDP. LUDIER demostró su capacidad de ingeniería al fabricar e instalar un chute metálico de 19 pisos con curvas de alta precisión. Quedamos posicionados como el socio técnico de cabecera para las futuras etapas operativas y de mantenimiento del hotel, asegurando soporte especializado a largo plazo.",
    imagen: "/img/hilton-lima-miraflores.jpg",
  },
  // EDIFICIO ECHENIQUE 355
  {
    id: 8,
    slug: "edificio-echenique-355",
    titulo: "Edificio Echenique 355",
    cliente: "Zonum Inmobiliaria",
    ubicacion: "Jirón Echenique 355, Magdalena del Mar", // 👈 ACTUALIZADO
    categoria: "comercial",
    servicios: [
      "Retiro y desplazamiento de cerco metálico 70 cm hacia la vereda (10 ml)",
      "Traslado e instalación de puerta pequeña",
      "Cierre de espacio libre con plancha metálica",
      "Cerramiento de laterales generados por el desplazamiento",
    ],
    resultado:
      "Modificación integral del cerramiento metálico para optimizar el acceso y la seguridad del edificio. Esta intervención técnica demostró nuestra precisión y agilidad para resolver adecuaciones en obra. El trabajo culminó con éxito, dejando a LUDIER posicionado como un proveedor confiable y con disponibilidad total para colaborar en futuros requerimientos de herrería y soluciones metalmecánicas de Zonum Inmobiliaria.",
    imagen: "/img/EDIFICIO ECHENIQUE 355_Proyecto.png",
  },

  // 6. CERCO LINCE
  {
    id: 2,
    slug: "lince",
    titulo: "Cerco Perimetral Lince",
    cliente: "Flat Canevaro S.A.C.",
    ubicacion: "Lince, Lima",
    categoria: "comercial",
    servicios: [
      "Estructuras metálicas para cerramiento perimetral",
      "Postes y paneles metálicos",
      "Instalación y nivelación",
      "Anclaje, soldadura y refuerzo estructural",
      "Acabados y protección anticorrosiva",
    ],
    resultado:
      "Mejora de la seguridad, control de accesos y protección del proyecto durante las distintas etapas.",
    imagen: "/img/Flat_Lince.png",
  },
  // 7. SAN MIGUEL
  {
    id: 3,
    slug: "san-miguel",
    titulo: "Edificio San Miguel",
    cliente: "MDP Construcciones S.A.C.",
    ubicacion: "San Miguel, Lima",
    categoria: "residencial",
    servicios: [
      "Chute metálico para evacuación de residuos",
      "Componentes estructurales para chute",
      "Estructuras auxiliares de soporte",
      "Soldadura, anclaje y fijación estructural",
      "Supervisión de montaje",
      "Acabados y protección",
    ],
    resultado:
      "Mejora de la seguridad, eficiencia operativa y gestión de residuos durante el desarrollo del proyecto.",
    imagen: "/img/Edificio_SanMiguel.png",
  },
  // 8. SURCO
  {
    id: 4,
    slug: "surco",
    titulo: "Proyecto Surco",
    cliente: "Grupo Pérgola S.A.C.",
    ubicacion: "Santiago de Surco, Lima",
    categoria: "residencial",
    servicios: [
      "Chute metálico para evacuación de residuos",
      "Componentes estructurales para chute",
      "Estructuras auxiliares de soporte",
      "Soldadura, anclaje y fijación estructural",
      "Supervisión de montaje",
      "Acabados y protección",
    ],
    resultado:
      "Implementación exitosa de sistemas metalmecánicos para apoyo a la construcción, mejorando seguridad, eficiencia y gestión de residuos.",
    imagen: "/img/Proyecto_Surco.png",
  },
  // 9. CENTRO DE LIMA
  {
    id: 5,
    slug: "centro-lima",
    titulo: "Edificio Centro de Lima",
    cliente: "MDP Construcciones S.A.C.",
    ubicacion: "Centro Histórico, Lima",
    categoria: "comercial",
    servicios: [
      "Chute metálico para evacuación de residuos",
      "Pasamanos metálicos para circulación segura",
      "Componentes estructurales complementarios",
      "Montaje, anclaje y soldadura en campo",
      "Elementos de seguridad para trabajos en altura",
      "Acabados y verificación de calidad",
    ],
    resultado:
      "Soluciones orientadas a la seguridad, operatividad y productividad en un entorno urbano de alta exigencia.",
    imagen: "/img/Edificacion_CentroLima.png",
  },
];
