import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";

import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";
import {
  STUDY_STATUS_LABEL,
  STUDY_STATUS_LABEL_ES,
  getStudyBySlug,
  getStudyEs,
} from "@/lib/content/studies";
import { subpageStyles } from "@/app/_styles/subpages";
import { type Lang, lp } from "@/lib/i18n";

const CONDITION_ES: Record<string, string> = {
  copd: "EPOC",
  asthma: "Asma",
  ipf: "FPI",
  bronchiectasis: "Bronquiectasias",
  other: "Otros",
};

const T = {
  en: {
    crumb: "Home / Studies",
    phase: "Phase",
    status: "Status",
    statusLabels: STUDY_STATUS_LABEL,
    eyebrowRecruiting: "◈ This study is enrolling now",
    eyebrowUpcoming: "◈ Enrollment opening soon",
    eyebrowOther: "◈ Interested in future studies?",
    hRecruiting: <>Think you might <em>qualify?</em></>,
    hUpcoming: <>Want to hear <em>first?</em></>,
    hOther: <>Get on <em>the list.</em></>,
    pRecruiting:
      "A coordinator can tell you in one short phone call — or send us your details and we'll call you.",
    pUpcoming:
      "This study hasn't started enrolling at our site yet. Leave your details and a coordinator will reach out once it opens.",
    pClosed:
      "This study has ended at our site, but new trials open month to month. Leave your details and we'll reach out when something matches.",
    pOther:
      "This study isn't enrolling, but new trials open month to month. Leave your details and we'll reach out when something matches.",
    contact: "Contact a coordinator →",
    all: "All studies",
    untranslated: "",
  },
  es: {
    crumb: "Inicio / Estudios",
    phase: "Fase",
    status: "Estado",
    statusLabels: STUDY_STATUS_LABEL_ES,
    eyebrowRecruiting: "◈ Este estudio tiene inscripciones abiertas",
    eyebrowUpcoming: "◈ Inscripciones muy pronto",
    eyebrowOther: "◈ ¿Le interesan estudios futuros?",
    hRecruiting: <>¿Cree que podría <em>calificar?</em></>,
    hUpcoming: <>¿Quiere ser de los <em>primeros?</em></>,
    hOther: <>Únase a <em>la lista.</em></>,
    pRecruiting:
      "Llámenos y pida hablar con el Dr. Parodi, quien le atenderá en español, o envíenos sus datos y nosotros le llamamos.",
    pUpcoming:
      "Este estudio todavía no ha comenzado a inscribir participantes en nuestro centro. Déjenos sus datos y un coordinador se comunicará con usted cuando se abra.",
    pClosed:
      "Este estudio ya terminó en nuestro centro, pero cada mes se abren nuevos estudios. Déjenos sus datos y le avisaremos cuando haya uno adecuado para usted.",
    pOther:
      "Este estudio no está inscribiendo participantes, pero cada mes se abren nuevos estudios. Déjenos sus datos y le avisaremos cuando haya uno adecuado para usted.",
    contact: "Contacte a un coordinador →",
    all: "Todos los estudios",
    untranslated: "La descripción de este estudio todavía está disponible solo en inglés.",
  },
};

export async function StudyView({ slug, lang }: { slug: string; lang: Lang }) {
  const study = lang === "es" ? await getStudyEs(slug) : await getStudyBySlug(slug);
  if (!study) notFound();
  const t = T[lang];
  const es = lang === "es";
  const conditionLabel = es
    ? (CONDITION_ES[study.condition] ?? study.condition).toUpperCase()
    : study.condition.toUpperCase();

  const recruiting = study.status === "recruiting";
  const upcoming = study.status === "upcoming";
  const closed = study.status === "completed" || study.status === "terminated";

  // schema.org MedicalStudyStatus values.
  const jsonLdStatus = recruiting
    ? "Recruiting"
    : upcoming
      ? "NotYetRecruiting"
      : study.status === "completed"
        ? "Completed"
        : study.status === "terminated"
          ? "Terminated"
          : study.status === "paused"
            ? "Suspended"
            : "ActiveNotRecruiting";

  // Structured data so search engines understand this page describes a
  // clinical study at our Madison Heights site.
  const studyJsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalStudy",
    name: study.title,
    description: study.shortSummary,
    status: jsonLdStatus,
    ...(study.nctId ? { identifier: study.nctId } : {}),
    ...(study.sponsor ? { sponsor: { "@type": "Organization", name: study.sponsor } } : {}),
    healthCondition: { "@type": "MedicalCondition", name: study.condition.toUpperCase() },
    studyLocation: {
      "@type": "AdministrativeArea",
      name: "Madison Heights, Michigan, US",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(studyJsonLd) }}
      />
      <style dangerouslySetInnerHTML={{ __html: subpageStyles }} />
      <div className="sub-shell">
        <SiteNav
          active="studies"
          lang={lang}
          altHref={es ? `/studies/${slug}` : `/es/studies/${slug}`}
        />

        <header className="ph">
          <div>
            <div className="crumb">
              <Link href={lp(lang, "/#studies")}>{t.crumb}</Link> /{" "}
              {conditionLabel}
            </div>
            {/* Official protocol titles run long — .study-title renders well
                below the usual 116px display size (and shrinks on mobile). */}
            <h1 className="study-title">{study.title}</h1>
          </div>
          <div className="right">
            <p>{study.shortSummary}</p>
            <div className="ks">
              <div>
                <b>{(es && study.phase ? study.phase.replace(/^Phase/, "Fase") : study.phase) ?? "—"}</b>
                <span>{t.phase}</span>
              </div>
              <div>
                <b>{t.statusLabels[study.status]}</b>
                <span>{t.status}</span>
              </div>
              <div>
                <b>
                  {study.nctId ? (
                    <a
                      href={`https://clinicaltrials.gov/study/${study.nctId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {study.nctId} ↗
                    </a>
                  ) : (
                    "—"
                  )}
                </b>
                <span>ClinicalTrials.gov</span>
              </div>
            </div>
          </div>
        </header>

        <section className="sub-section">
          <article className="study-article">
            {es && "translated" in study && !study.translated ? (
              <p>
                <em>{t.untranslated}</em>
              </p>
            ) : null}
            <MDXRemote source={study.body} />
          </article>
        </section>

        <section className="sub-cta">
          <div className="sub-cta-blob" aria-hidden />
          <div
            className="eyebrow"
            style={{ position: "relative", zIndex: 2, marginBottom: 28 }}
          >
            {recruiting ? t.eyebrowRecruiting : upcoming ? t.eyebrowUpcoming : t.eyebrowOther}
          </div>
          <h2>
            {recruiting ? t.hRecruiting : upcoming ? t.hUpcoming : t.hOther}
          </h2>
          <p>
            {recruiting ? t.pRecruiting : upcoming ? t.pUpcoming : closed ? t.pClosed : t.pOther}
          </p>
          <div className="cta-row">
            <Link className="cta-pill" href={lp(lang, "/contact")}>
              <span>{t.contact}</span>
            </Link>
            <Link className="cta-ghost" href={lp(lang, "/#studies")}>
              {t.all}
            </Link>
          </div>
        </section>

        <SiteFooter lang={lang} />
      </div>
    </>
  );
}
