import Image from "next/image";
import Link from "next/link";
import type { Route } from "next";

import { type Lang, lp } from "@/lib/i18n";

type NavKey =
  | "home"
  | "about"
  | "contact"
  | "patients"
  | "physicians"
  | "sponsors"
  | "studies";

const T = {
  en: {
    homeLabel: "Veritas Clinical Research — home",
    about: "Who We Are",
    patients: "Patients",
    physicians: "Physicians",
    sponsors: "Sponsors",
    involved: "Get Involved",
    patientsSub: "Join a study",
    physiciansB: "Medical Professionals",
    physiciansSub: "Refer a patient",
    sponsorsSub: "Partner with our site",
    contact: "Contact Us",
    cta: "See if you qualify →",
    switchLabel: "Español",
    switchAria: "Ver esta página en español",
    switchLang: "es",
  },
  es: {
    homeLabel: "Veritas Clinical Research — inicio",
    about: "Quiénes somos",
    patients: "Pacientes",
    physicians: "Médicos",
    sponsors: "Patrocinadores",
    involved: "Participe",
    patientsSub: "Participe en un estudio",
    physiciansB: "Profesionales médicos",
    physiciansSub: "Refiera a un paciente (en inglés)",
    sponsorsSub: "Colabore con nosotros (en inglés)",
    contact: "Contáctenos",
    cta: "Vea si califica →",
    switchLabel: "English",
    switchAria: "View this page in English",
    switchLang: "en",
  },
} as const;

/**
 * `altHref` is this page's counterpart in the other language (defaults to the
 * other language's home page).
 */
export function SiteNav({
  active,
  lang = "en",
  altHref,
}: {
  active?: NavKey;
  lang?: Lang;
  altHref?: string;
}) {
  const t = T[lang];
  const dropdownActive =
    active === "patients" || active === "physicians" || active === "sponsors";
  const switchHref = (altHref ?? (lang === "en" ? "/es" : "/")) as Route;
  return (
    <nav className="site-nav">
      <Link href={lp(lang, "/")} className="brand" aria-label={t.homeLabel}>
        <Image
          src="/veritas-logo-nav.webp"
          alt="Veritas Clinical Research"
          width={298}
          height={243}
          className="brand-logo"
          priority
        />
      </Link>

      <ul>
        <li>
          <Link href={lp(lang, "/about")} data-on={active === "about" ? "true" : undefined}>
            {t.about}
          </Link>
        </li>
        {/* Touch devices get direct links (hover dropdowns don't work there);
            desktop keeps the dropdown. CSS toggles the two via media query. */}
        <li className="mobile-only">
          <Link href={lp(lang, "/patients")} data-on={active === "patients" ? "true" : undefined}>
            {t.patients}
          </Link>
        </li>
        <li className="mobile-only">
          <Link href={lp(lang, "/physicians")} data-on={active === "physicians" ? "true" : undefined}>
            {t.physicians}
          </Link>
        </li>
        <li className="mobile-only">
          <Link href={lp(lang, "/sponsors")} data-on={active === "sponsors" ? "true" : undefined}>
            {t.sponsors}
          </Link>
        </li>
        <li className="nav-dropdown desktop-only">
          <span className="nav-dropdown-trigger" data-on={dropdownActive ? "true" : undefined}>
            {t.involved}
          </span>
          <ul className="nav-dropdown-menu">
            <li>
              <Link href={lp(lang, "/patients")}>
                <b>{t.patients}</b>
                <span>{t.patientsSub}</span>
              </Link>
            </li>
            <li>
              <Link href={lp(lang, "/physicians")}>
                <b>{t.physiciansB}</b>
                <span>{t.physiciansSub}</span>
              </Link>
            </li>
            <li>
              <Link href={lp(lang, "/sponsors")}>
                <b>{t.sponsors}</b>
                <span>{t.sponsorsSub}</span>
              </Link>
            </li>
          </ul>
        </li>
        <li>
          <Link href={lp(lang, "/contact")} data-on={active === "contact" ? "true" : undefined}>
            {t.contact}
          </Link>
        </li>
        <li>
          <Link
            href={switchHref}
            className="lang-switch"
            hrefLang={t.switchLang}
            lang={t.switchLang}
            aria-label={t.switchAria}
          >
            {t.switchLabel}
          </Link>
        </li>
      </ul>

      <Link className="cta-pill" href={lp(lang, "/patients")}>
        <span>{t.cta}</span>
      </Link>
    </nav>
  );
}
