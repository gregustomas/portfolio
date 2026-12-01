import type { APIRoute } from "astro";
import { projects, services } from "../data/site";
import { places } from "../data/places";
import { abs } from "../data/seo";

export const prerender = true;

const pages = [
  { path: "/", priority: "1.0" },
  { path: "/sluzby", priority: "0.9" },
  ...services.map((s) => ({ path: `/sluzby/${s.id}`, priority: "0.9" })),
  { path: "/cenik", priority: "0.8" },
  { path: "/reference", priority: "0.8" },
  ...projects.map((p) => ({ path: `/reference/${p.slug}`, priority: "0.7" })),
  { path: "/tvorba-webu", priority: "0.8" },
  ...places.map((p) => ({ path: `/tvorba-webu/${p.slug}`, priority: "0.8" })),
  { path: "/kontakt", priority: "0.8" },
];

export const GET: APIRoute = () => {
  const lastmod = new Date().toISOString().slice(0, 10);
  const urls = pages
    .map((p) => `  <url><loc>${abs(p.path)}</loc><lastmod>${lastmod}</lastmod><priority>${p.priority}</priority></url>`)
    .join("\n");
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { "Content-Type": "application/xml; charset=utf-8" } },
  );
};
