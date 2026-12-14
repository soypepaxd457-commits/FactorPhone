import { createHash, randomBytes } from "node:crypto";
import { spawnSync } from "node:child_process";
import { mkdir, readFile, rm, stat, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const project = fileURLToPath(new URL("../", import.meta.url));
const local = join(project, ".factor-phone");
const storage = join(local, "postgres-data");
const native = join(local, "postgres");
const nodeVersion = "24.24.0";
const postgresVersion = "18.7.0-beta.19";
const releaseName = `node-v${nodeVersion}-win-x64`;
const port = 55432;
const user = "factor_phone_local";
const packageName = "@embedded-postgres/windows-x64";

async function exists(path) {
  return stat(path).then(() => true, (error) => {
    if (error.code === "ENOENT") return false;
    throw error;
  });
}

function run(file, args, options = {}) {
  const result = spawnSync(file, args, {
    cwd: project, stdio: "inherit", windowsHide: true, ...options,
  });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`${args[0] ?? file} terminó con código ${result.status}.`);
}

async function download(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(120_000) });
  if (!response.ok) throw new Error(`Falló la descarga de ${url} (HTTP ${response.status}).`);
  return response;
}

async function getNode() {
  const folder = join(local, releaseName);
  const exe = join(folder, "node.exe");
  const npm = join(folder, "node_modules", "npm", "bin", "npm-cli.js");
  const versionProbe = spawnSync(exe, ["--version"], { encoding: "utf8", windowsHide: true });
  if (versionProbe.stdout?.trim() === `v${nodeVersion}` && await exists(npm)) return { exe, npm };
  console.log("Descargando Node 24 para Factor Phone.");
  const base = `https://nodejs.org/dist/v${nodeVersion}/`;
  const zipName = `${releaseName}.zip`;
  const manifest = await (await download(`${base}SHASUMS256.txt`)).text();
  const sha = manifest.split(/\r?\n/).find((line) => line.endsWith(`  ${zipName}`))?.split(/\s+/)[0];
  if (!/^[a-f0-9]{64}$/i.test(sha ?? "")) throw new Error("No se encontró el SHA-256 de Node.");
  const bytes = Buffer.from(await (await download(base + zipName)).arrayBuffer());
  if (createHash("sha256").update(bytes).digest("hex") !== sha.toLowerCase()) {
    throw new Error("El ZIP de Node no coincide con la suma oficial.");
  }
  const archive = join(local, zipName);
  await writeFile(archive, bytes);
  try {
    run("tar.exe", ["-xf", archive, "-C", local]);
  } finally {
    await rm(archive, { force: true });
  }
  return { exe, npm };
}

async function writeLocalEnvironment() {
  const envFile = join(project, ".env");
  const secretFile = join(local, "postgres-password");
  if (await exists(envFile) && !await exists(secretFile)) {
    throw new Error("Ya existe un .env ajeno a este arranque. Se conservó ese archivo.");
  }
  if (!await exists(secretFile)) await writeFile(secretFile, randomBytes(24).toString("hex"), { flag: "wx" });
  const password = (await readFile(secretFile, "utf8")).trim();
  if (!/^[a-f0-9]{48}$/.test(password)) throw new Error("No se reconoce la clave del entorno local.");
  const rootUrl = `postgresql://${user}:${password}@127.0.0.1:${port}`;
  const databaseUrl = `${rootUrl}/factor_phone_demo`;
  const testUrl = `${rootUrl}/factor_phone_test`;
  const expected = `DATABASE_URL=${databaseUrl}\nTEST_DATABASE_URL=${testUrl}\nFACTOR_PHONE_SEED_DEMO=0\n`;
  if (await exists(envFile)) {
    if ((await readFile(envFile, "utf8")).replace(/\r\n/g, "\n") !== expected) {
      throw new Error("El .env existente tiene cambios. Se conservó ese archivo.");
    }
  } else {
    await writeFile(envFile, expected, { flag: "wx" });
  }
  return { secretFile, rootUrl, databaseUrl, testUrl };
}

async function main() {
  if (process.platform !== "win32" || (process.arch !== "x64" && process.env.PROCESSOR_ARCHITEW6432 !== "AMD64")) {
    throw new Error("Este arranque requiere Windows x64.");
  }
  if (process.argv.includes("--check")) {
    console.log("Preparador de Factor Phone disponible para Windows x64.");
    return;
  }

  await mkdir(native, { recursive: true });
  const env = await writeLocalEnvironment();
  const node = await getNode();
  const pathName = Object.keys(process.env).find((name) => name.toUpperCase() === "PATH") ?? "Path";
  const baseEnv = {
    ...process.env, [pathName]: `${dirname(node.exe)};${process.env[pathName] ?? ""}`,
    NEXT_TELEMETRY_DISABLED: "1",
  };
  delete baseEnv.NODE_ENV;
  const npm = (args, options = {}) => run(node.exe, [node.npm, ...args], { env: baseEnv, ...options });
  const lockfile = join(project, "package-lock.json");
  npm([await exists(lockfile) ? "ci" : "install", "--no-audit", "--no-fund"]);
  const nativeManifest = join(native, "package.json");
  if (!await exists(nativeManifest)) {
    await writeFile(nativeManifest, JSON.stringify({ private: true, dependencies: { [packageName]: postgresVersion } }), { flag: "wx" });
  }
  if (!await exists(join(native, "node_modules", packageName, "package.json"))) {
    npm(["install", "--no-audit", "--no-fund"], { cwd: native });
  }

  const requireFromNative = createRequire(nativeManifest);
  const { pg_ctl, initdb } = await import(pathToFileURL(requireFromNative.resolve(packageName)).href);
  if (typeof pg_ctl !== "string" || typeof initdb !== "string") throw new Error("No se encontraron los binarios de PostgreSQL.");
  if (!await exists(join(storage, "PG_VERSION"))) {
    console.log("Inicializando PostgreSQL local.");
    run(initdb, [
      "-D", storage, "-U", user, "--auth=scram-sha-256", `--pwfile=${env.secretFile}`,
      "--encoding=UTF8", "--locale=C",
    ]);
  }
  const running = spawnSync(pg_ctl, ["status", "-D", storage], { windowsHide: true });
  if (running.error) throw running.error;
  if (running.status !== 0) {
    run(pg_ctl, [
      "start", "-D", storage, "-l", join(local, "postgres.log"),
      "-o", `-h 127.0.0.1 -p ${port}`, "-w",
    ]);
  }

  const { default: pg } = await import("pg");
  const client = new pg.Client({ connectionString: `${env.rootUrl}/postgres`, connectionTimeoutMillis: 5000 });
  await client.connect();
  try {
    for (const name of ["factor_phone_demo", "factor_phone_test"]) {
      const result = await client.query("SELECT 1 FROM pg_database WHERE datname = $1", [name]);
      if (result.rowCount === 0) await client.query(`CREATE DATABASE "${name}"`);
    }
  } finally {
    await client.end();
  }

  const demo = { ...baseEnv, DATABASE_URL: env.databaseUrl, TEST_DATABASE_URL: env.testUrl };
  const tests = { ...demo, FACTOR_PHONE_SEED_DEMO: "1" };
  npm(["run", "db:generate"], { env: demo });
  npm(["run", "db:migrate"], { env: demo });
  npm(["run", "db:migrate"], { env: { ...demo, DATABASE_URL: env.testUrl } });
  npm(["test"], { env: demo });
  npm(["run", "test:db"], { env: tests });
  npm(["run", "lint"], { env: demo });
  npm(["run", "typecheck"], { env: demo });
  npm(["run", "build"], { env: demo });
  console.log("Preparación y pruebas completadas. Abriendo el servidor en http://127.0.0.1:3000.");
  npm(["run", "dev"], { env: demo });
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
