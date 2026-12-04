import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const OUTPUT_PATH = path.join(ROOT, "PENDIENTES.md");
const ALLOWED_EXTS = new Set([".ts", ".tsx", ".css"]);
const IGNORED_DIRS = new Set(["node_modules", ".next"]);
const PENDIENTE_RE = /\[PENDIENTE:\s*([^\]]+)\]/g;

function cmpCodePoint(a, b) {
  return a < b ? -1 : a > b ? 1 : 0;
}

function walkSrc(dir, files = []) {
  if (!fs.existsSync(dir)) return files;
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  entries.sort((a, b) => cmpCodePoint(a.name, b.name));
  for (const entry of entries) {
    if (IGNORED_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkSrc(full, files);
    } else if (entry.isFile() && ALLOWED_EXTS.has(path.extname(entry.name))) {
      files.push(full);
    }
  }
  return files;
}

function collectFiles() {
  const files = walkSrc(path.join(ROOT, "src"));
  const envExample = path.join(ROOT, ".env.example");
  if (fs.existsSync(envExample)) {
    files.push(envExample);
  }
  return files;
}

function parseOccurrences() {
  const files = collectFiles();
  const items = [];

  for (const filePath of files) {
    const rel = path.relative(ROOT, filePath).split(path.sep).join("/");
    const content = fs.readFileSync(filePath, "utf8");
    const lines = content.split(/\r?\n/);

    for (let i = 0; i < lines.length; i += 1) {
      const lineText = lines[i];
      PENDIENTE_RE.lastIndex = 0;
      let match;
      while ((match = PENDIENTE_RE.exec(lineText)) !== null) {
        const captured = match[1].trim();
        const sepIdx = captured.indexOf(" · ");
        let ruta = "global";
        let queFalta = captured;
        if (sepIdx !== -1) {
          ruta = captured.slice(0, sepIdx).trim();
          queFalta = captured.slice(sepIdx + 3).trim();
        }
        items.push({
          ruta,
          queFalta,
          archivo: rel,
          linea: i + 1,
        });
      }
    }
  }

  return items;
}

function routeRank(ruta) {
  if (ruta === "global") return 0;
  if (ruta === ".env") return 1;
  return 2;
}

function renderMarkdown(items) {
  const grouped = new Map();
  for (const item of items) {
    const list = grouped.get(item.ruta);
    if (list) {
      list.push(item);
    } else {
      grouped.set(item.ruta, [item]);
    }
  }

  const rutas = Array.from(grouped.keys()).sort((a, b) => {
    const ra = routeRank(a);
    const rb = routeRank(b);
    if (ra !== rb) return ra - rb;
    return cmpCodePoint(a, b);
  });

  const lines = [
    "# Pendientes del sitio",
    "",
    "> Generado por `npm run gen:pendientes` (scripts/gen-pendientes.mjs). No editar a mano.",
    "> Para resolver un pendiente, reemplazá el texto `[PENDIENTE: …]` en el archivo indicado.",
    "",
    `Total: ${items.length}`,
  ];

  for (const ruta of rutas) {
    const list = grouped.get(ruta);
    list.sort((a, b) => cmpCodePoint(a.archivo, b.archivo) || a.linea - b.linea);
    lines.push("", `## ${ruta}`, "");
    for (const item of list) {
      lines.push(`- [ ] ${item.queFalta} — \`${item.archivo}:${item.linea}\``);
    }
  }

  return `${lines.join("\n")}\n`;
}

const items = parseOccurrences();
const generated = renderMarkdown(items);

if (process.argv.includes("--check")) {
  const existing = fs.existsSync(OUTPUT_PATH)
    ? fs.readFileSync(OUTPUT_PATH, "utf8")
    : null;
  if (existing !== generated) {
    console.error("PENDIENTES.md desactualizado: corré npm run gen:pendientes");
    process.exit(1);
  }
  process.exit(0);
}

fs.writeFileSync(OUTPUT_PATH, generated, "utf8");
