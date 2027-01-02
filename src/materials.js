// Lists the course files under public/files/teaching/<place>/<course code>/ at build time.
import { existsSync, readdirSync, statSync } from "node:fs";
import { join, extname, basename } from "node:path";
import { url } from "./lib.js";

const ROOT = join(process.cwd(), "public", "files", "teaching");
const TYPES = { PPTX: "PowerPoint", PPT: "PowerPoint", DOCX: "Word", IPYNB: "Notebook" };
const byName = (a, b) => a.localeCompare(b, "en", { numeric: true, sensitivity: "base" });

// Commas stay as they are: some servers do not find a file when its comma arrives as %2C.
const encodePart = (part) => encodeURI(part).replace(/[?#]/g, encodeURIComponent);

const sizeLabel = (bytes) =>
  bytes >= 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;

// "Unit 3 - Regression.pdf" and "CSE304 Module 3 - Regression.pdf" become "Regression"
const titleOf = (name) => basename(name, extname(name)).replace(/^((\S+ )?(Unit|Module)|Lecture) \d+ - /i, "").replace(/_+/g, " ").trim();

const listDir = (dir) =>
  readdirSync(dir, { withFileTypes: true })
    .filter((e) => !e.name.startsWith(".") && !e.name.startsWith("~$"))
    .sort((a, b) => byName(a.name, b.name));

// Returns [{ name, title, files }], one entry per folder. Files directly in the course folder come first, with name "".
// The title of a unit is the name of its slides (PDF or PowerPoint).
export function unitsFor(place, code) {
  if (!existsSync(join(ROOT, place, code))) return [];
  const units = [];
  const walk = (parts) => {
    const entries = listDir(join(ROOT, ...parts));
    const names = entries.filter((e) => e.isFile()).map((e) => e.name);
    if (names.length) {
      const name = parts.slice(2).join(" / ");
      const decks = names.filter((n) => /\.(pdf|pptx?)$/i.test(n));
      const lecture = decks.find((n) => /^Lecture/i.test(n));
      const slides = name && (lecture || decks[0]);
      const title = slides ? titleOf(slides) : name || "General";
      // A dated session without a "Lecture ..." file has no slides: its files keep their own names.
      const hasSlides = lecture || !/^\d{4}-\d{2}-\d{2}$/.test(name);
      const files = names.map((n) => {
        const type = extname(n).slice(1).toUpperCase();
        return {
          label: hasSlides && titleOf(n) === title ? "Slides" : titleOf(n),
          type: TYPES[type] || type,
          size: sizeLabel(statSync(join(ROOT, ...parts, n)).size),
          href: url(["files", "teaching", ...parts, n].map(encodePart).join("/"))
        };
      });
      // Slides first, then practice material, then the rest.
      const rank = (f) => (f.label === "Slides" ? 0 : /^Practice/i.test(f.label) ? 1 : 2);
      files.sort((a, b) => rank(a) - rank(b));
      units.push({ name, title, files });
    }
    entries.filter((e) => e.isDirectory()).forEach((e) => walk([...parts, e.name]));
  };
  walk([place, code]);
  return units;
}
