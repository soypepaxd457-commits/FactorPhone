import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";
import { brands, navigation } from "../shop-preview";

const routes = new Map<string, string>(navigation.slice(2).filter(([, href]) => href !== "/ofertas").map(([name, href]) => [href, name]));
for (const [name, slug] of brands) routes.set(`/marcas/${slug}`, name);
for (const [path, title] of Object.entries({
  "/cuenta": "Mi cuenta",
  "/legal/privacidad": "Privacidad", "/legal/terminos": "Términos",
  "/contacto": "Contacto",
})) routes.set(path, title);

export const dynamicParams = false;

export function generateStaticParams() {
  return Array.from(routes.keys(), (path) => ({ section: path.slice(1).split("/") }));
}

export default async function SectionPage({
  params, searchParams,
}: {
  params: Promise<{ section: string[] }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { section } = await params;
  const path = `/${section.join("/")}`;
  const title = routes.get(path);
  if (!title) notFound();
  if (section[0] === "marcas" || section[0] === "gamas") {
    const name = section[0] === "marcas" ? "marca" : "gama";
    redirect(`/celulares?${name}=${encodeURIComponent(section[1])}`);
  }
  return (
    <main id="contenido" className="shell route-page">
      <Link href="/">← Volver al inicio</Link>
      <h1>{title}</h1>
      <Suspense fallback={<p role="status">Cargando sección…</p>}>
        <SectionStatus searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function SectionStatus({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const query = await searchParams;
  const fields = [
    ["Búsqueda", query.q], ["Desde (RD$)", query.min], ["Hasta (RD$)", query.max],
    ["Marca", query.marca], ["Gama", query.gama],
  ] as const;
  const values = fields.flatMap(([name, value]) =>
    typeof value === "string" && value.trim() ? [{ name, value: value.trim().slice(0, 160) }] : [],
  );

  return (
    <>
      <p>{values.length ? "La búsqueda se habilitará con el catálogo y los filtros." : "Esta sección está en preparación."}</p>
      {values.length > 0 && <dl>{values.map(({ name, value }) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl>}
    </>
  );
}
