/**
 * Builds the search index the ⌘K palette searches page contents with.
 *
 *   npm run gen:search-index               (also runs before every dev and build)
 *
 * Written to `public/search-index.json` (gitignored), served at
 * /docs/search-index.json, and fetched by `docs-search.tsx` only when somebody
 * opens the palette, so it costs a page load nothing. It is plain text split
 * at every `##` and `###` heading, with the id rehype-slug gives that heading,
 * so a result can open the page at the section that matched rather than at its
 * top. The ids come from the same slugger rehype-slug uses, one per page and
 * over every heading in order, which is what keeps a repeated heading's `-1`
 * suffix the same as the page's.
 *
 * The API endpoint pages are not in it: they have no MDX, and their titles and
 * summaries are already in the palette from `lib/api-nav.ts`.
 */
import { readFile, readdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import GithubSlugger from "github-slugger";

const docsDir = join(dirname(fileURLToPath(import.meta.url)), "..");
const APP_DIR = join(docsDir, "src", "app");
const OUT = join(docsDir, "public", "search-index.json");

/** Every routed page.mdx under src/app, with the URL it serves at. */
async function findPages(dir, segments = []) {
  const found = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (entry.name.startsWith("_") || entry.name.startsWith("[")) continue;
      const isGroup = entry.name.startsWith("(") && entry.name.endsWith(")");
      found.push(...(await findPages(join(dir, entry.name), isGroup ? segments : [...segments, entry.name])));
    } else if (entry.name === "page.mdx") {
      found.push({ file: join(dir, entry.name), href: `/${segments.join("/")}`.replace(/\/$/, "") || "/" });
    }
  }
  return found;
}

/** Markdown inline syntax -> the words a reader sees. */
function inline(text) {
  return text
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/<[A-Za-z][^>]*\/>/g, "")
    .replace(/<\/?[A-Za-z][^>]*>/g, " ")
    .replace(/\*\*|__|`/g, "")
    .replace(/(^|\s)\*([^*\s][^*]*)\*/g, "$1$2")
    .replace(/&ldquo;|&rdquo;/g, '"')
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function sectionsOf(mdx) {
  const body = mdx
    .replace(/^export const metadata = \{[\s\S]*?\n\};?\s*/m, "")
    .replace(/^import .*$/gm, "")
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, "");
  const slugger = new GithubSlugger();
  const sections = [];
  let title = "";
  let current = { heading: "", id: "", lines: [] };
  let fenced = false;
  for (const raw of body.split(/\r?\n/)) {
    const line = raw.trim();
    if (/^(```|~~~)/.test(line)) {
      fenced = !fenced;
      continue;
    }
    const heading = !fenced && /^(#{1,6})\s+(.*)$/.exec(line);
    if (heading) {
      const text = inline(heading[2]);
      const id = slugger.slug(text);
      if (heading[1].length === 1) {
        title ||= text;
        continue;
      }
      if (heading[1].length <= 3) {
        sections.push(current);
        current = { heading: text, id, lines: [] };
        continue;
      }
      current.lines.push(text);
      continue;
    }
    // A table's divider row and its pipes carry nothing to search.
    if (/^\|?[\s:|-]+\|?$/.test(line) && line.includes("-")) continue;
    const words = fenced ? line : inline(line.replace(/^\s*(?:[-*+]|\d+\.)\s+/, "").replace(/^>\s?/, "").replace(/\|/g, " "));
    if (words) current.lines.push(words);
  }
  sections.push(current);
  return {
    title,
    sections: sections
      .map((section) => ({ h: section.heading, id: section.id, t: section.lines.join(" ").replace(/\s+/g, " ").trim() }))
      .filter((section) => section.t || section.h),
  };
}

const pages = (await findPages(APP_DIR)).sort((a, b) => a.href.localeCompare(b.href));
const index = [];
for (const page of pages) {
  const { title, sections } = sectionsOf(await readFile(page.file, "utf8"));
  if (sections.length) index.push({ href: page.href, title, sections });
}

// Only when it changed, so a dev server's file watcher is not handed a rebuild it caused itself.
const text = `${JSON.stringify(index)}\n`;
const previous = await readFile(OUT, "utf8").catch(() => null);
if (previous !== text) {
  await writeFile(OUT, text);
  console.log(`[search-index] wrote ${OUT} (${index.length} pages, ${Math.round(text.length / 1024)} KB)`);
}
