export function assertLocalDatabase(rawUrl: string | undefined, database: "demo" | "test") {
  const url = rawUrl ? URL.parse(rawUrl) : null;
  if (
    process.env.NODE_ENV === "production" ||
    !url ||
    !["postgresql:", "postgres:"].includes(url.protocol) ||
    !["localhost", "127.0.0.1", "[::1]"].includes(url.hostname) ||
    url.pathname !== `/factor_phone_${database}` ||
    url.search || url.hash
  ) {
    throw new Error(`Se requiere PostgreSQL local con la base factor_phone_${database}.`);
  }
  return url.href;
}
