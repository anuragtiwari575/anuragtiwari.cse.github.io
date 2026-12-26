// Lists the course files under public/files/teaching/<folder> at build time.
import { existsSync, readdirSync, statSync } from "node:fs";
import { join, extname, basename } from "node:path";
import { url } from "./lib.js";

const ROOT = join(process.cwd(), "public", "files", "teaching");
const byName = (a, b) => a.localeCompare(b, "en", { numeric: true, sensitivity: "base" });

// Commas stay as they are: some servers do not find a file when its comma arrives as %2C.
const encodePart = (part) => encodeURI(part).replace(/[?#]/g, encodeURIComponent);

const sizeLabel = (bytes) =>
  bytes >= 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;

const toFile = (parts) => {
  const name = parts.at(-1);
  const ext = extname(name);
  return {
    title: basename(name, ext).replace(/_+/g, " ").trim(),
    type: ext.slice(1).toUpperCase(),
    size: sizeLabel(statSync(join(ROOT, ...parts)).size),
    href: url(["files", "teaching", ...parts].map(encodePart).join("/"))
  };
};

// Returns [{ name, files }]; files directly in the course folder come first, with name "".
export function materialsFor(folder) {
  const start = folder ? folder.split("/") : [];
  if (!folder || !existsSync(join(ROOT, ...start))) return [];
  const groups = [];
  const walk = (parts) => {
    const entries = readdirSync(join(ROOT, ...parts), { withFileTypes: true })
      .filter((e) => !e.name.startsWith(".") && !e.name.startsWith("~$"))
      .sort((a, b) => byName(a.name, b.name));
    const files = entries.filter((e) => e.isFile()).map((e) => toFile([...parts, e.name]));
    if (files.length) groups.push({ name: parts.slice(start.length).join(" / "), files });
    entries.filter((e) => e.isDirectory()).forEach((e) => walk([...parts, e.name]));
  };
  walk(start);
  return groups;
}
