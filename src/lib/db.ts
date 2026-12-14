import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client.ts";

export function createDatabase(connectionString = process.env.DATABASE_URL) {
  if (!connectionString) {
    throw new Error("Configura DATABASE_URL antes de acceder a PostgreSQL.");
  }

  return new PrismaClient({ adapter: new PrismaPg({ connectionString }) });
}
