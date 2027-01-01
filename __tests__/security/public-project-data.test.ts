import { proyectosData } from "@/lib/proyectos-data";
import { GALERIAS } from "@/lib/proyectos-galeria";

// SECURITY PUBLIC: el portafolio se entrega al navegador y a los buscadores.
// Revisar la fuente completa, no solo el texto visible de un componente.
// La moneda debe ser independiente: "proyectos/560-Place" no contiene un importe "S/560".
const importeMonetario = /(?<![a-z0-9_])(?:S\/\.?|US\$|\$|USD\b|PEN\b|EUR\b|€)\s*\d|\d[\d.,]*\s*(?:soles|d[oó]lares|PEN|USD|EUR)\b/i;
const referenciaInterna = /\bCOT(?:IZ)?[-/ ]+\d{2,4}[-/ ]+\d+|\b(?:cotizaci[oó]n|factura|presupuesto|contrato)\s*(?:N[°ºo.]|n[uú]mero|#)\s*[:.-]?\s*\S*\d/i;
const campoFinanciero = /^(?:monto|subtotal|igv|total|totalFactura|netoCobrar|precio_unitario|costoReal|valorization|cotizacionId|cotizacion_id|numero_cotizacion|factura_numero)$/i;

function detectarDatosInternos(value: unknown, path = ""): string[] {
  if (typeof value === "string") {
    const hallazgos: string[] = [];
    if (importeMonetario.test(value)) hallazgos.push(`${path}: importe monetario`);
    if (referenciaInterna.test(value)) hallazgos.push(`${path}: referencia interna`);
    return hallazgos;
  }
  if (Array.isArray(value)) {
    return value.flatMap((item, index) => detectarDatosInternos(item, `${path}[${index}]`));
  }
  if (value && typeof value === "object") {
    return Object.entries(value).flatMap(([key, item]) => [
      ...(campoFinanciero.test(key) ? [`${path}.${key}: campo financiero`] : []),
      ...detectarDatosInternos(item, path ? `${path}.${key}` : key),
    ]);
  }
  return [];
}

test("los proyectos públicos no incluyen importes ni referencias comerciales internas", () => {
  // El fallo identifica el campo sin volver a imprimir la información confidencial.
  const hallazgos = proyectosData.flatMap((proyecto) =>
    detectarDatosInternos(proyecto, proyecto.slug),
  );
  expect(hallazgos).toEqual([]);
});

test("las galerías públicas no incluyen importes ni referencias comerciales internas", () => {
  expect(detectarDatosInternos(GALERIAS, "galerias")).toEqual([]);
});

// Regresión del rebase: no perder servicios ni mezclar fabricación con desmontaje.
test.each([
  ["elant-fase-3", 34, 36],
  ["distrito-34", 143, 143],
])("%s conserva los dos alcances sin duplicar servicios", (slug, fabricados, desmontados) => {
  const proyectos = proyectosData.filter((proyecto) => proyecto.slug === slug);
  expect(proyectos).toHaveLength(1);
  const proyecto = proyectos[0];
  expect(new Set(proyecto.servicios).size).toBe(proyecto.servicios.length);
  expect(proyecto.servicios.filter((servicio) =>
    /fabricación/i.test(servicio) && servicio.includes(`${fabricados} `),
  )).toHaveLength(1);
  const desmontajes = proyecto.servicios.filter((servicio) =>
    servicio.includes(`Desmontaje y retiro de ${desmontados} pedestales`),
  );
  expect(desmontajes).toHaveLength(1);
  expect(desmontajes[0]).toMatch(/acopio dentro del edificio/);
  expect(desmontajes[0]).toMatch(/resane con mortero/);
  expect(proyecto.resultado).toContain(`${fabricados} pedestales`);
  expect(proyecto.resultado.split(`desmontaje y retiro de ${desmontados} pedestales`)).toHaveLength(2);
});

test("los proyectos públicos mantienen identificadores y slugs únicos", () => {
  expect(new Set(proyectosData.map((proyecto) => proyecto.id)).size).toBe(proyectosData.length);
  expect(new Set(proyectosData.map((proyecto) => proyecto.slug)).size).toBe(proyectosData.length);
});

// Datos ficticios para comprobar que la guardia falla ante futuras filtraciones.
test.each([
  [{ resultado: "Importe: S/ 123.45" }, "importe monetario"],
  [{ resultado: "Importe:S/123.45" }, "importe monetario"],
  [{ resultado: "Referencia COT-2099-999" }, "referencia interna"],
  [{ cotizacionId: "referencia-interna" }, "campo financiero"],
])("la guardia detecta datos comerciales internos (%#)", (value, tipo) => {
  expect(detectarDatosInternos(value)).toEqual([expect.stringContaining(tipo)]);
});

test("las rutas de medios con número de proyecto no se confunden con una moneda", () => {
  expect(detectarDatosInternos({ src: "/img/proyectos/560-Place/chute-metalico.jpg" })).toEqual([]);
});
