// Identidad visual existente del cliente; los logos nunca se generan con IA.
export type MarcaPortada = {
  nombre: string;
  encuadre?: string;
} & (
  | { integrada: true; logo?: string; fondo?: "claro" | "oscuro" }
  | { integrada?: false; logo: string; fondo: "claro" | "oscuro" }
);

const grupoLar: MarcaPortada = {
  nombre: "Grupo LAR",
  logo: "/img/clientes/grupoLarLogo.webp",
  fondo: "oscuro",
};

const mdp: MarcaPortada = {
  nombre: "MDP Construcciones",
  logo: "/img/clientes/MDP_LOGO.webp",
  fondo: "claro",
};

export const MARCAS_PORTADAS: Record<string, MarcaPortada> = {
  // Conservar la composición original y evitar repetir un logo ya integrado.
  qantua: { ...grupoLar, integrada: true, encuadre: "left top" },
  "elant-fase-3": { ...grupoLar, integrada: true, encuadre: "right top" },
  "distrito-34": { ...grupoLar, integrada: true, encuadre: "left top" },
  zendai: { ...grupoLar, integrada: true, encuadre: "right top" },
  "costa-sur": { nombre: "Costa Sur", integrada: true, encuadre: "center top" },
  hilton: mdp,
  "san-miguel": mdp,
  "centro-lima": mdp,
  "edificio-echenique-355": {
    nombre: "Zonum Inmobiliaria",
    logo: "/img/clientes/zonumInmobiliariaLogo.webp",
    fondo: "oscuro",
  },
  "catalina-tower": {
    nombre: "Constructora Inmobiliaria M&J",
    logo: "/img/clientes/constructoraM&J.webp",
    fondo: "oscuro",
  },
  "eucaliptos-248": {
    nombre: "XYZ Inmobiliaria",
    logo: "/img/clientes/xyz-inmobiliaria-logo.webp",
    fondo: "oscuro",
  },
  "560-place": {
    nombre: "NOI Inmobiliaria",
    // Fuente oficial: https://noi.pe/ (logo blanco publicado en su cabecera).
    logo: "/img/clientes/noi-inmobiliaria-logo.png",
    fondo: "oscuro",
    encuadre: "left top",
  },
  lince: {
    nombre: "Flat Canevaro",
    logo: "/img/clientes/flatLogo.webp",
    fondo: "oscuro",
  },
  surco: {
    nombre: "Grupo Pérgola",
    logo: "/img/clientes/grupo_pergola_logo.webp",
    fondo: "claro",
  },
};
