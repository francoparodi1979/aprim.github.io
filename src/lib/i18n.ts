import type { Route } from "next";

/**
 * Site languages. English lives at the root; Spanish mirrors the
 * patient-facing pages under /es/ (home, about, patients, contact, and every
 * study page). Physician, sponsor, and legal pages are English-only — Spanish
 * links to them fall back to the English page.
 */
export type Lang = "en" | "es";

/** English paths that have a Spanish counterpart under /es/. */
const TRANSLATED = ["/", "/about", "/patients", "/contact"];

function isTranslated(path: string): boolean {
  const bare = path.split("#")[0].replace(/\/$/, "") || "/";
  return TRANSLATED.includes(bare) || bare.startsWith("/studies/");
}

/**
 * Localized href for an English path: "/about" → "/es/about",
 * "/#studies" → "/es/#studies". Untranslated pages keep the English path.
 */
export function lp(lang: Lang, path: string): Route {
  if (lang === "en" || !isTranslated(path)) return path as Route;
  if (path === "/") return "/es" as Route;
  if (path.startsWith("/#")) return `/es/${path.slice(1)}` as Route;
  return `/es${path}` as Route;
}

/** hreflang alternates for a page's metadata. `path` is the English path. */
export function alternates(path: string, lang: Lang) {
  const es = path === "/" ? "/es/" : `/es${path}/`;
  const en = path === "/" ? "/" : `${path}/`;
  return {
    canonical: lang === "es" ? es : en,
    languages: { en, es, "x-default": en },
  };
}
