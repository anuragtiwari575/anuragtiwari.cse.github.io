// Counts visitors and file downloads in a Firebase Realtime Database and shows the numbers.
// Only totals are stored: no names, addresses or cookies. Rules of the database: database.rules.json.
import { fileKey } from "./lib.js";

const box = document.getElementById("site-counter");
const root = `${box.dataset.database.replace(/\/+$/, "")}/counters.json`;
// Count only on the live website, not on a local preview or in automated browsers.
const counting = location.hostname === box.dataset.host && !navigator.webdriver;
const plusOne = { ".sv": { increment: 1 } };
const text = (n, word) => `${n.toLocaleString("en-IN")} ${word}${n === 1 ? "" : "s"}`;

// A plain-text POST that Firebase treats as PATCH. The browser completes it even if the page is closed.
const send = (changes) =>
  fetch(`${root}?x-http-method-override=PATCH&print=silent`, { method: "POST", body: JSON.stringify(changes), keepalive: true });

let numbers = { visitors: 0, total: 0, files: {} };

function show() {
  box.textContent = `${text(numbers.visitors, "visitor")} · ${text(numbers.total, "download")}`;
  box.hidden = false;
  for (const el of document.querySelectorAll("[data-downloads]")) {
    const n = numbers.files[el.dataset.downloads];
    if (!n) continue;
    el.textContent = `· ${text(n, "download")}`;
    el.hidden = false;
  }
}

// One browser is one visitor, however often it returns.
async function countVisitor() {
  try {
    if (localStorage.getItem("visitor-counted")) return;
    const res = await send({ visitors: plusOne });
    if (res.ok) localStorage.setItem("visitor-counted", "1");
  } catch {
    // Storage is blocked or there is no connection: do not count.
  }
}

const lastClick = {};
function countDownload(event) {
  if (event.type === "auxclick" && event.button !== 1) return;
  const link = event.target.closest?.("a[href]");
  const key = link && link.origin === location.origin && fileKey(link.pathname);
  // A double click is one download.
  if (!key || Date.now() - (lastClick[key] || 0) < 3000) return;
  lastClick[key] = Date.now();
  send({ total: plusOne, [`files/${key}`]: plusOne })
    .then((res) => {
      if (!res.ok) return;
      numbers.total += 1;
      numbers.files[key] = (numbers.files[key] || 0) + 1;
      show();
    })
    .catch(() => {});
}

if (counting) {
  document.addEventListener("click", countDownload);
  document.addEventListener("auxclick", countDownload);
  await countVisitor();
}
try {
  const res = await fetch(root);
  if (res.ok) {
    numbers = { ...numbers, ...(await res.json()) };
    show();
  }
} catch {
  // The database cannot be reached: the page works without the numbers.
}
