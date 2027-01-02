import fs from "node:fs";
import path from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ProyectoPortada from "@/components/public/ProyectoPortada";
import Proyectos from "@/components/public/Proyectos";
import { proyectosData } from "@/lib/proyectos-data";
import { MARCAS_PORTADAS } from "@/lib/proyectos-portadas";

test("cada proyecto tiene identidad integrada o un archivo local de marca", () => {
  for (const proyecto of proyectosData) {
    const marca = MARCAS_PORTADAS[proyecto.slug];
    expect(marca).toBeDefined();
    if (!marca.logo) {
      expect(marca.integrada).toBe(true);
      continue;
    }
    const file = path.join(process.cwd(), "public", marca.logo);
    expect(fs.statSync(file).size).toBeGreaterThan(0);
    expect(fs.readdirSync(path.dirname(file))).toContain(path.basename(file));
  }
});

test.each(proyectosData.filter((p) => MARCAS_PORTADAS[p.slug].integrada).map((p) => p.slug))(
  "%s mantiene su fotografía y no duplica el logo integrado",
  (slug) => {
    const proyecto = proyectosData.find((p) => p.slug === slug)!;
    const html = renderToStaticMarkup(createElement(ProyectoPortada, { proyecto, sizes: "100vw" }));
    expect(html).toContain(encodeURIComponent(proyecto.imagen));
    expect(html).not.toContain("Logo de");
    expect(html).toContain(`object-position:${MARCAS_PORTADAS[slug].encuadre}`);
  },
);

test.each(proyectosData.filter((p) => !MARCAS_PORTADAS[p.slug].integrada).map((p) => p.slug))(
  "%s muestra el logo del cliente sin sustituir su portada",
  (slug) => {
    const proyecto = proyectosData.find((p) => p.slug === slug)!;
    const marca = MARCAS_PORTADAS[slug];
    if (marca.integrada) throw new Error(`La marca de ${slug} ya está integrada en la portada`);
    const html = renderToStaticMarkup(createElement(ProyectoPortada, { proyecto, sizes: "100vw" }));
    expect(html).toContain(encodeURIComponent(proyecto.imagen));
    expect(html).toContain(encodeURIComponent(marca.logo));
    expect(html).toContain(`alt="Logo de ${marca.nombre.replace(/&/g, "&amp;")}"`);
    expect(html).toContain("pointer-events-none");
    expect(html).toContain("object-contain");
  },
);

test("una ficha nueva sin identidad configurada conserva su fotografía", () => {
  const html = renderToStaticMarkup(createElement(ProyectoPortada, {
    proyecto: { slug: "nueva-obra", titulo: "Nueva obra", imagen: "/img/obra.jpg" },
    sizes: "100vw",
  }));
  expect(html).toContain(encodeURIComponent("/img/obra.jpg"));
  expect(html).not.toContain("Logo de");
});

test("la home destaca Qantua, Zendai y 560 Place sin retirar Hilton del catálogo", () => {
  const html = renderToStaticMarkup(createElement(Proyectos, { isHome: true }));
  const destacados = ["qantua", "zendai", "560-place"].map((slug) =>
    proyectosData.find((p) => p.slug === slug)!,
  );
  const posiciones = destacados.map((p) => html.indexOf(`aria-label="Ampliar imagen de ${p.titulo}"`));
  expect(posiciones.every((posicion) => posicion >= 0)).toBe(true);
  expect(posiciones[0]).toBeLessThan(posiciones[1]);
  expect(posiciones[1]).toBeLessThan(posiciones[2]);
  expect(html).not.toContain('aria-label="Ampliar imagen de Hotel Hilton"');
  expect(proyectosData.some((p) => p.slug === "hilton")).toBe(true);
  const catalogo = renderToStaticMarkup(createElement(Proyectos));
  const tarjetas = [...catalogo.matchAll(/aria-label="Ver detalles de ([^"]+)"/g)].map((m) => m[1]);
  expect(tarjetas.slice(0, 3)).toEqual(destacados.map((p) => p.titulo));
  expect(tarjetas).toContain("Hotel Hilton");
  expect(tarjetas.filter((titulo) => titulo === "560 Place")).toHaveLength(1);
});
