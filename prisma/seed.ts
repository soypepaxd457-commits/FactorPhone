import "dotenv/config";
import { importCatalogDrafts } from "../src/lib/catalog/import-drafts.ts";

const imported = await importCatalogDrafts(process.env.DATABASE_URL);
console.log(`Importación local completada: ${imported} borradores.`);
