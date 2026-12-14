import type { PrismaClient } from "../../generated/prisma/client.ts";
import { DATABASE_INTEGER_MAX } from "../money.ts";

export async function adjustStock(
  database: PrismaClient,
  input: { variantId: string; delta: number; reason: string },
) {
  const { variantId, delta } = input;
  const reason = input.reason.trim();
  if (!Number.isInteger(delta) || delta === 0 || Math.abs(delta) > DATABASE_INTEGER_MAX) {
    throw new RangeError("El ajuste debe ser un entero distinto de cero dentro del rango de inventario.");
  }
  if (!reason || reason.length > 240) {
    throw new RangeError("Introduce un motivo de entre 1 y 240 caracteres.");
  }

  return database.$transaction(async (transaction) => {
    const [variant] = await transaction.$queryRaw<{ stockOnHand: number }[]>`
      UPDATE "ProductVariant"
         SET "stockOnHand" = (COALESCE("stockOnHand", 0)::bigint + ${delta}::bigint)::integer
       WHERE "id" = ${variantId}::uuid
         AND NOT "isDemo"
         AND COALESCE("stockOnHand", 0)::bigint + ${delta}::bigint BETWEEN 0 AND ${DATABASE_INTEGER_MAX}::bigint
       RETURNING "stockOnHand"
    `;
    if (!variant) {
      throw new RangeError("El ajuste no es válido para esta variante o sus existencias.");
    }
    return transaction.inventoryMovement.create({
      data: { variantId, delta, stockAfter: variant.stockOnHand, reason },
    });
  });
}
