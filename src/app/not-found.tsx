import Link from "next/link";

export default function NotFound() {
  return (
    <main id="contenido" className="shell route-page">
      <h1>Página no encontrada</h1>
      <Link href="/">← Volver al inicio</Link>
    </main>
  );
}
