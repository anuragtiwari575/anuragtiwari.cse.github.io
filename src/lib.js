// Shared helpers for all pages.
// Works with base "/anuragtiwari.cse.github.io" today and with base "/" after a repo rename.
export const base = import.meta.env.BASE_URL.replace(/\/$/, "");
export const url = (path = "") => `${base}/${path}`;

// Name of a file in the download counter: "files/teaching/sau/CSE304/Module 1/a.pdf" becomes "teaching-sau-cse304-module-1-a-pdf".
// A file that is renamed or moved starts again from zero. Returns null for a link that is not to a file of this site.
export const fileKey = (href) => {
  const start = `${base}/files/`;
  if (!href?.startsWith(start)) return null;
  return decodeURIComponent(href.slice(start.length)).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 200);
};

// Address part and folder name of a course on the Teaching pages.
export const courseSlug = (c) => c.slug || c.code.toLowerCase();
export const courseFolder = (c) => c.slug || c.code;

const scholarSearch = (t) => `https://scholar.google.com/scholar?q=${encodeURIComponent(`"${t}"`)}`;
export const linkFor = (p) => (p.doi ? `https://doi.org/${p.doi}` : p.pdf || scholarSearch(p.title));
export const boldAuthor = (authors) => authors.replace(/A\. Tiwari/g, "<strong>A. Tiwari</strong>");
