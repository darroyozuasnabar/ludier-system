import fs from "node:fs";
import path from "node:path";
import { proyectosData } from "@/lib/proyectos-data";
import { getGaleriaProyecto } from "@/lib/proyectos-galeria";
import sitemap from "@/app/sitemap";
import ProyectoDetallePage, { generateMetadata } from "@/app/(public)/proyectos/[slug]/page";

jest.mock("next/navigation", () => ({ notFound: () => { throw new Error("Not found"); } }));
jest.mock("@/app/(public)/proyectos/[slug]/ProyectoDetalleClient", () => ({
  __esModule: true,
  default: () => null,
}));

const slug = "560-place";
const url = "https://grupoludier.com/proyectos/560-place";

test("560 Place tiene una sola ficha en ejecución y mantiene el alcance adicional", () => {
  const proyectos = proyectosData.filter((proyecto) => proyecto.slug === slug);
  expect(proyectos).toHaveLength(1);
  expect(proyectos[0]).toMatchObject({ id: 13, estado: "en-ejecucion" });
  expect(proyectos[0].servicios.some((s) => s.includes("22 pisos y azotea"))).toBe(true);
  expect(proyectos[0].servicios.some((s) => s.includes("Techos provisionales"))).toBe(true);
  expect(sitemap().filter((entry) => entry.url === url)).toHaveLength(1);
});

test("la galería de los dos servicios usa archivos reales y no publica la cotización", () => {
  const galeria = getGaleriaProyecto(slug)!;
  expect(galeria.servicios.map((servicio) => servicio.id)).toEqual([
    "chute-metalico-22-pisos-azotea",
    "techos-provisionales-proteccion",
  ]);
  expect(galeria.fotos).toHaveLength(8);
  expect(galeria.servicios[0].fotos).toHaveLength(6);
  expect(galeria.servicios[1].fotos).toHaveLength(2);
  expect(new Set(galeria.fotos.map((foto) => foto.src)).size).toBe(8);
  expect(galeria.videos).toHaveLength(2);
  expect(new Set(galeria.videos.map((video) => video.src)).size).toBe(2);
  expect(galeria.servicios.every((servicio) => servicio.tipo === "proceso")).toBe(true);
  expect(galeria.servicios[1].fotos.every((foto) => foto.etapa === "proceso")).toBe(true);
  expect(galeria.fotos[0].alt).toMatch(/560 Place/);
  const archivos = new Set([
    ...galeria.fotos.map((foto) => foto.src),
    ...galeria.servicios.flatMap((servicio) => servicio.fotos.map((foto) => foto.src)),
    ...galeria.videos.flatMap((video) => [video.src, video.poster!]),
  ]);
  for (const archivo of archivos) {
    expect(archivo).not.toMatch(/\.pdf$/i);
    const local = path.join(process.cwd(), "public", archivo);
    expect(fs.statSync(local).size).toBeGreaterThan(0);
    // Verificar también el caso del nombre para el deploy en Linux.
    expect(fs.readdirSync(path.dirname(local))).toContain(path.basename(local));
  }
  for (const video of galeria.videos) {
    const mp4 = fs.readFileSync(path.join(process.cwd(), "public", video.src));
    expect(mp4.subarray(4, 8).toString()).toBe("ftyp");
  }
});

test("la metadata de 560 Place identifica el servicio y conserva su canonical", async () => {
  const metadata = await generateMetadata({ params: Promise.resolve({ slug }) });
  const proyecto = proyectosData.find((p) => p.slug === slug)!;
  expect(metadata.title).toEqual({ absolute: proyecto.seo!.titulo });
  expect(metadata.description).toBe(proyecto.seo!.descripcion);
  expect(metadata.alternates).toEqual({ canonical: url });
  expect(metadata.openGraph).toMatchObject({
    title: proyecto.seo!.titulo,
    description: proyecto.seo!.descripcion,
    url,
  });
  expect(metadata.twitter).toMatchObject({ title: proyecto.seo!.titulo, card: "summary_large_image" });
});

test("el JSON-LD vincula todas las fotos y ambos videos reales a la ficha", async () => {
  const page = await ProyectoDetallePage({ params: Promise.resolve({ slug }) });
  const script = page.props.children[0];
  const schema = JSON.parse(script.props.dangerouslySetInnerHTML.__html);
  const galeria = getGaleriaProyecto(slug)!;
  expect(schema["@type"]).toBe("CreativeWork");
  expect(schema.image).toHaveLength(8);
  expect(schema.hasPart).toHaveLength(2);
  for (const [index, foto] of galeria.fotos.entries()) {
    expect(schema.image[index]).toMatchObject({
      "@type": "ImageObject",
      contentUrl: `https://grupoludier.com${foto.src}`,
    });
  }
  for (const [index, video] of galeria.videos.entries()) {
    expect(schema.hasPart[index]).toMatchObject({
      "@type": "VideoObject",
      contentUrl: `https://grupoludier.com${video.src}`,
      duration: video.duracionISO,
    });
  }
});
