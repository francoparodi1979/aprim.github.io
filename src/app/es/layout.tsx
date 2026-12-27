import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    // absolute: the root layout's "%s · Veritas Clinical Research" template
    // would otherwise be applied to this default too.
    absolute: "Veritas Clinical Research · Estudios clínicos pulmonares en Madison Heights, MI",
    template: "%s · Veritas Clinical Research",
  },
  description:
    "Estudios clínicos pulmonares centrados en el paciente en Madison Heights, Michigan (área metropolitana de Detroit). Estudios de EPOC, asma, fibrosis pulmonar idiopática y bronquiectasias dirigidos por el neumólogo Dr. Franco Parodi.",
  // Next.js replaces (does not merge) the root layout's openGraph object, so
  // the shared share-image, site name, and type must be repeated here or
  // every Spanish page loses its link-preview image.
  openGraph: {
    type: "website",
    siteName: "Veritas Clinical Research",
    locale: "es_US",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Veritas Clinical Research" }],
  },
};

/**
 * Spanish section. The root layout owns <html lang="en">; a static export
 * can't vary it per route without splitting the app into separate root
 * layouts, so this switches it to "es" before first paint. Search engines
 * also get the language from hreflang alternates and the page content.
 */
export default function SpanishLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        dangerouslySetInnerHTML={{ __html: 'document.documentElement.lang="es";' }}
      />
      <div lang="es">{children}</div>
    </>
  );
}
