/**
 * Shared helpers for keeping the Spanish site (/es/) in step with English.
 * Used by scripts/check-translations.mjs (runs before every build) and
 * scripts/sync-trial-status.mjs (daily ClinicalTrials.gov sync).
 */
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";

/**
 * Fingerprint of the English study text a Spanish file was translated from:
 * title + shortSummary + body. Status/phase/NCT are not included — the
 * Spanish page reads those straight from the English file.
 */
export function englishHash(mdxSource) {
  const fm = mdxSource.match(/^---\n([\s\S]*?)\n---\n?/);
  const front = fm ? fm[1] : "";
  const body = fm ? mdxSource.slice(fm[0].length) : mdxSource;
  const field = (k) => (front.match(new RegExp(`^${k}:\\s*(.*)$`, "m")) ?? [, ""])[1].trim();
  const norm = [field("title"), field("shortSummary"), body.replace(/\s+/g, " ").trim()].join("\n");
  return createHash("sha256").update(norm).digest("hex").slice(0, 12);
}

/** Read the `sourceHash:` stamp from a Spanish study file. */
export function readSourceHash(esSource) {
  return (esSource.match(/^sourceHash:\s*"?([0-9a-f]+)"?\s*$/m) ?? [])[1] ?? null;
}

/** Set (or add) the `sourceHash:` stamp in a Spanish study file on disk. */
export function stampSourceHash(esPath, hash) {
  let src = readFileSync(esPath, "utf8");
  if (/^sourceHash:.*$/m.test(src)) {
    src = src.replace(/^sourceHash:.*$/m, `sourceHash: "${hash}"`);
  } else {
    src = src.replace(/^---\n/, `---\nsourceHash: "${hash}"\n`);
  }
  writeFileSync(esPath, src);
}

/**
 * Standard "Status at Veritas" wording for each status the daily sync can
 * apply, in both languages. The sync rewrites this section on both the
 * English and Spanish study pages whenever a status changes.
 */
export const STATUS_SECTION = {
  en: {
    heading: "## Status at Veritas",
    active:
      "This study is **active but no longer enrolling new participants**. People already enrolled continue their study visits.",
    paused:
      'The sponsor has **temporarily paused** this study (listed as "Suspended" on ClinicalTrials.gov), and it is not enrolling new participants. If you are already taking part, our study team will contact you about next steps — you can also call your coordinator directly.',
    completed:
      "This study has been **completed**. It is no longer enrolling, and it is listed here as part of Veritas Clinical Research's track record as a research site.",
    terminated:
      "This study was **ended early by the sponsor** and is no longer enrolling. It is listed here as part of Veritas Clinical Research's track record as a research site.",
    before: "## Learn more",
  },
  es: {
    heading: "## Estado en Veritas",
    active:
      "Este estudio está **activo, pero ya no inscribe nuevos participantes**. Las personas ya inscritas continúan con sus visitas del estudio.",
    paused:
      'El patrocinador **pausó temporalmente** este estudio (figura como "Suspended" en ClinicalTrials.gov) y no está inscribiendo nuevos participantes. Si usted ya participa, nuestro equipo del estudio se comunicará con usted sobre los próximos pasos; también puede llamar directamente a su coordinador.',
    completed:
      "Este estudio **ha finalizado**. Ya no inscribe participantes y se incluye aquí como parte de la trayectoria de Veritas Clinical Research como centro de investigación.",
    terminated:
      "El patrocinador **dio por terminado este estudio de forma anticipada** y ya no inscribe participantes. Se incluye aquí como parte de la trayectoria de Veritas Clinical Research como centro de investigación.",
    before: "## Más información",
  },
};

/**
 * Replace (or insert) the status section of a study's MDX source with the
 * standard wording for `status`. Returns the new source, unchanged if the
 * status has no standard wording.
 */
export function setStatusSection(src, lang, status) {
  const t = STATUS_SECTION[lang];
  const text = t[status];
  if (!text) return src;
  const block = `${t.heading}\n\n${text}\n`;
  const start = src.indexOf(t.heading);
  if (start !== -1) {
    const next = src.indexOf("\n## ", start + t.heading.length);
    return src.slice(0, start) + block + (next === -1 ? "" : src.slice(next));
  }
  const before = src.indexOf(t.before);
  if (before !== -1) return src.slice(0, before) + block + "\n" + src.slice(before);
  return src.replace(/\s*$/, "\n\n") + block;
}
