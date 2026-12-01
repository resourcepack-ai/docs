"use client";

import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { flatNav, type NavItem } from "@/lib/nav";
import { flatApiNav } from "@/lib/api-nav";
import { engineItems } from "@/lib/engine-nav";
import { pluginItems } from "@/lib/plugins-nav";

import { asset } from "@/lib/base-path";
import { cn } from "@/lib/utils";

// Every tree, because ⌘K is the one place a reader shouldn't have to know which
// section a page lives in. That's the cost of splitting them, and this is what
// pays it. Module scope: the lists are static, so this is built once rather
// than per mount.
const searchable: NavItem[] = [...flatNav, ...engineItems, ...pluginItems, ...flatApiNav];
const titleOf = new Map(searchable.map((item) => [item.href, item.title]));

/** One page of `public/search-index.json`, written by `scripts/gen-search-index.mjs`. */
type IndexedPage = { href: string; title: string; sections: { h: string; id: string; t: string }[] };

/**
 * The page contents, fetched the first time the palette opens and kept for the
 * rest of the visit. It is a static file beside the pages rather than part of
 * the bundle, so a reader who never searches never downloads it. `null` means
 * it could not be had (a later open tries again), and the palette then says it
 * searched titles only.
 */
let indexRequest: Promise<IndexedPage[] | null> | null = null;
function loadIndex(): Promise<IndexedPage[] | null> {
  indexRequest ??= fetch(asset("/search-index.json"))
    .then((response) => (response.ok ? (response.json() as Promise<IndexedPage[]>) : null))
    .catch(() => null)
    .then((index) => {
      if (!index) indexRequest = null;
      return index;
    });
  return indexRequest;
}

type Result = {
  key: string;
  href: string;
  title: string;
  /** A title match's description, or the heading of the section a content match is in. */
  line?: string;
  /** A content match only: the words round the first hit. */
  snippet?: string;
};

const MAX_CONTENT_RESULTS = 30;

const escapeRegExp = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** The words round the first term, cut at word boundaries. */
function snippetOf(text: string, terms: string[]): string {
  const lower = text.toLowerCase();
  const hits = terms.map((term) => lower.indexOf(term)).filter((i) => i >= 0);
  const at = hits.length ? Math.min(...hits) : 0;
  let start = Math.max(0, at - 50);
  let end = Math.min(text.length, at + 110);
  if (start > 0) start = text.indexOf(" ", start) + 1 || start;
  if (end < text.length) {
    const space = text.lastIndexOf(" ", end);
    if (space > at) end = space;
  }
  return `${start > 0 ? "… " : ""}${text.slice(start, end).trim()}${end < text.length ? " …" : ""}`;
}

/** `text` with every term marked. */
function highlight(text: string, terms: string[]) {
  if (!terms.length) return text;
  const pattern = new RegExp(`(${terms.map(escapeRegExp).join("|")})`, "gi");
  return text.split(pattern).map((part, i) =>
    i % 2 === 1 ? (
      <mark key={i} className="text-primary-ink bg-transparent font-medium">
        {part}
      </mark>
    ) : (
      part
    ),
  );
}

/** Sections whose heading or words hold every term, best first, at most two a page. */
function contentResults(index: IndexedPage[], terms: string[], skip: Set<string>): Result[] {
  const hits: (Result & { score: number })[] = [];
  for (const page of index) {
    const found: (Result & { score: number })[] = [];
    for (const section of page.sections) {
      const heading = section.h.toLowerCase();
      const words = section.t.toLowerCase();
      if (!terms.every((term) => heading.includes(term) || words.includes(term))) continue;
      const href = section.id ? `${page.href}#${section.id}` : page.href;
      if (skip.has(href)) continue;
      const score = terms.reduce(
        (sum, term) => sum + (heading.includes(term) ? 10 : 0) + Math.min(5, words.split(term).length - 1),
        0,
      );
      found.push({
        key: `content:${href}`,
        href,
        title: titleOf.get(page.href) ?? page.title,
        line: section.h || undefined,
        snippet: snippetOf(section.t || section.h, terms),
        score,
      });
    }
    hits.push(...found.sort((a, b) => b.score - a.score).slice(0, 2));
  }
  return hits.sort((a, b) => b.score - a.score).slice(0, MAX_CONTENT_RESULTS);
}

/**
 * ⌘K palette over every page.
 *
 * Titles, descriptions and keywords from the nav trees come first and need
 * nothing loaded. Page contents come after them, from a plain-text index of
 * every section built at build time (`scripts/gen-search-index.mjs`) and
 * fetched only when the palette is first opened; each of those results opens
 * the page at the section that matched. Until the index has arrived, or if it
 * can't be had, the palette says it searched titles only, because a search
 * that silently misses body matches is worse than an honest narrow one.
 */
export function DocsSearch() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [index, setIndex] = useState<IndexedPage[] | null | undefined>(undefined);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (!open) return;
    let live = true;
    void loadIndex().then((loaded) => {
      if (live) setIndex(loaded);
    });
    return () => {
      live = false;
    };
  }, [open]);

  const terms = useMemo(() => query.trim().toLowerCase().split(/\s+/).filter(Boolean), [query]);

  const results = useMemo<Result[]>(() => {
    const asResult = (item: NavItem): Result => ({
      key: item.href,
      href: item.href,
      title: item.title,
      line: item.description,
    });
    if (!terms.length) return searchable.map(asResult);
    const titles = searchable.filter((item) => {
      const haystack = [item.title, item.description ?? "", ...(item.keywords ?? [])].join(" ").toLowerCase();
      return terms.every((term) => haystack.includes(term));
    });
    const content =
      index && terms.join(" ").length >= 2
        ? contentResults(index, terms, new Set(titles.map((item) => item.href)))
        : [];
    return [...titles.map(asResult), ...content];
  }, [terms, index]);

  const titleCount = results.filter((result) => !result.snippet).length;
  const contentState = index === undefined ? "loading" : index === null ? "failed" : "ready";

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActiveIndex(0);
  }, []);

  const go = useCallback(
    (item: Result) => {
      close();
      router.push(item.href);
    },
    [close, router],
  );

  // Global ⌘K / Ctrl+K. Ignored while the user is typing somewhere else so
  // it can never hijack a real text field.
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setOpen((wasOpen) => !wasOpen);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  // Keep the highlighted row in view when arrowing past the fold.
  useEffect(() => {
    listRef.current?.children[activeIndex]?.scrollIntoView({ block: "nearest" });
  }, [activeIndex]);

  function onListKeyDown(event: React.KeyboardEvent) {
    if (event.key === "Escape") {
      event.preventDefault();
      close();
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((i) => (results.length === 0 ? 0 : (i + 1) % results.length));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((i) => (results.length === 0 ? 0 : (i - 1 + results.length) % results.length));
    } else if (event.key === "Enter") {
      event.preventDefault();
      const item = results[activeIndex];
      if (item) go(item);
    }
  }

  const coverage =
    contentState === "ready"
      ? "Searched page titles and page contents."
      : contentState === "loading"
        ? "Page contents are still loading, so only titles were searched."
        : "Page contents couldn't load, so only titles were searched.";

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Search the docs"
        className="border-border bg-card/60 text-muted-foreground hover:border-[#45453d] hover:text-foreground flex h-8 items-center gap-2 rounded-lg border pr-1.5 pl-2.5 text-[0.8rem] transition-colors sm:w-56"
      >
        <Search className="size-3.5 shrink-0" strokeWidth={2} />
        <span className="hidden sm:inline">Search the docs</span>
        <kbd className="border-border text-faint ml-auto hidden rounded border px-1.5 py-px font-sans text-[0.7rem] sm:inline">
          ⌘K
        </kbd>
      </button>

      {/* Portalled to <body>, and that is not a tidiness preference: the site
          header this lives in is `backdrop-blur-md`, and a backdrop-filter makes
          its element the containing block for `fixed` descendants. Rendered in
          place, the scrim's `inset-0` resolved to the header's own box — a strip
          of dimming across the top of the page rather than a modal over it. */}
      {open &&
        createPortal(
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
            onMouseDown={close}
          >
            {/* studio's modal scrim, to the value: bg-black/55 + a 4px blur. */}
            <div className="absolute inset-0 bg-black/55 backdrop-blur-[4px]" />
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Search the docs"
              className="border-border bg-card relative w-full max-w-xl overflow-hidden rounded-xl border shadow-[0_4px_12px_rgba(0,0,0,0.4),0_16px_40px_rgba(0,0,0,0.32)] [animation:rpin_.22s_ease]"
              onMouseDown={(event) => event.stopPropagation()}
              onKeyDown={onListKeyDown}
            >
              <div className="border-border flex items-center gap-2.5 border-b px-4">
                <Search className="text-faint size-4 shrink-0" strokeWidth={2} />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(event) => {
                    setQuery(event.target.value);
                    setActiveIndex(0);
                  }}
                  placeholder="Search titles and page contents"
                  aria-label="Search the docs"
                  className="placeholder:text-faint h-12 w-full bg-transparent text-[0.9rem] outline-none"
                />
                <kbd className="border-border text-faint rounded border px-1.5 py-px text-[0.7rem]">
                  esc
                </kbd>
              </div>

              {results.length === 0 ? (
                <p className="text-muted-foreground px-4 py-8 text-center text-[0.85rem]">
                  Nothing matches{" "}
                  <span className="text-foreground">&ldquo;{query.trim()}&rdquo;</span>.
                  <br />
                  <span className="text-faint text-[0.8rem]">{coverage}</span>
                </p>
              ) : (
                <ul ref={listRef} className="max-h-[min(24rem,50vh)] overflow-y-auto p-2">
                  {results.map((item, position) => (
                    <li key={item.key}>
                      {item.snippet && position === titleCount && (
                        <p className="text-faint px-3 pt-2 pb-1 text-[0.7rem] font-medium tracking-wide uppercase">
                          In page contents
                        </p>
                      )}
                      <button
                        type="button"
                        onClick={() => go(item)}
                        onMouseMove={() => setActiveIndex(position)}
                        className={cn(
                          "w-full rounded-lg px-3 py-2 text-left transition-colors",
                          position === activeIndex ? "bg-primary-tint" : "bg-transparent",
                        )}
                      >
                        <span
                          className={cn(
                            "block text-[0.875rem]",
                            position === activeIndex ? "text-primary-ink" : "text-foreground",
                          )}
                        >
                          {item.title}
                          {item.snippet && item.line && (
                            <span className="text-muted-foreground"> › {item.line}</span>
                          )}
                        </span>
                        {item.snippet ? (
                          <span className="text-muted-foreground mt-0.5 line-clamp-2 block text-[0.78rem]">
                            {highlight(item.snippet, terms)}
                          </span>
                        ) : (
                          item.line && (
                            <span className="text-muted-foreground mt-0.5 block truncate text-[0.78rem]">
                              {item.line}
                            </span>
                          )
                        )}
                      </button>
                    </li>
                  ))}
                </ul>
              )}

              <div className="border-border text-faint flex items-center gap-3 border-t px-4 py-2 text-[0.72rem]">
                <span className="hidden sm:inline">↑↓ to navigate</span>
                <span className="hidden sm:inline">↵ to open</span>
                <span className="ml-auto">
                  {!terms.length
                    ? `${searchable.length} pages`
                    : contentState === "ready"
                      ? `${titleCount} by title, ${results.length - titleCount} in page contents`
                      : contentState === "loading"
                        ? `${titleCount} by title, loading page contents…`
                        : `${titleCount} by title (page contents unavailable)`}
                </span>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
