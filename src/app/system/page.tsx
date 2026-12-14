import { notFound } from "next/navigation";
import { localPreviewEnabled } from "../../lib/catalog/read-catalog";
import { database } from "../../lib/admin/account";
import { Console } from "./console";
import "./system.css";

export const dynamic = "force-dynamic";
export default function SystemPage() {
  if (!localPreviewEnabled()) notFound();
  const db = database();
  try {
    const ready = !!db.prepare("SELECT 1 FROM account").get();
    return <main id="contenido" className="shell system">
      {ready ? <Console /> : <section className="login-box"><h1>Configura tu cuenta</h1>
        <p>Desde la carpeta de Factor Phone en PowerShell, ejecuta este comando una sola vez.</p>
        <code>powershell.exe -NoProfile -File .\scripts\crear-admin.ps1</code>
        <p>Cuando termines, actualiza esta página con F5.</p>
      </section>}
    </main>;
  } finally { db.close(); }
}
