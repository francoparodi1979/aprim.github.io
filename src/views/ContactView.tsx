import Image from "next/image";
import Link from "next/link";

import { ContactForm } from "@/components/ContactForm";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";
import { subpageStyles } from "@/app/_styles/subpages";
import { type Lang, lp } from "@/lib/i18n";

const T = {
  en: {
    crumb: "Home / Contact",
    h1: <>One <em>conversation</em><br /> starts it all.</>,
    lede: `Send us your details and a coordinator gets back to you within
              one business day — or skip the form entirely and call. A real
              person answers, no triage, no call tree.`,
    callCoord: "Call a coordinator",
    days: "Mon–Fri",
    hours: "9 a.m. – 5 p.m. ET",
    reply: "Message reply",
    writeUs: "◈ Write to us",
    s1: "§ 01 / Reach us",
    s1h: <>Three direct <em>lines.</em></>,
    byPhone: "By phone",
    byPhoneBody: `A coordinator answers — same day, every day we're open.
                If you reach voicemail, we return calls the next business day.
                Fax: (586) 210-0380.`,
    inPerson: "In person",
    inPersonBody: `Our research suite is open by appointment at 27483 Dequindre
                Rd. Suite 304, Madison Heights, MI 48071. Park free in the
                lot; the front desk hands you off to a coordinator on arrival.`,
    forSponsors: "For sponsors",
    siteQual: "Site qualification",
    sponsorsBody: `Our regulatory packet, capability statement, and metrics
                dashboard are available on request. One phone call — or one
                message through the form — gets you all three.`,
    s2: "§ 02 / Find us",
    s2h: <>Easy to <em>find.</em></>,
    s2tag: "Free parking · Suite 304",
    photoAlt: "The Professional Building at 27483 Dequindre Rd, Madison Heights — home of Veritas Clinical Research, Suite 304",
    caption: "The Professional Building · 27483 Dequindre Rd · Suite 304",
    mapAria: "Open Google Maps with driving directions to 27483 Dequindre Rd Suite 304, Madison Heights, MI 48071",
    mapTitle: "Map of Veritas Clinical Research, 27483 Dequindre Rd, Madison Heights, MI",
    directions: "Get directions ↗",
    browse: "◈ Or browse the studies",
    ctaH: <>See what&apos;s <em>open</em> right now.</>,
    ctaBody: `Each study page lists eligibility, visit cadence, and compensation
            — and a coordinator can tell you if you're a fit in one short
            phone call.`,
    seeActive: "See active studies →",
    forPatients: "For patients",
  },
  es: {
    crumb: "Inicio / Contacto",
    h1: <>Todo empieza con una <em>conversación.</em></>,
    lede: `Envíenos sus datos y nos comunicaremos con usted dentro de un día
              hábil, o si prefiere, llámenos directamente y pida hablar con el
              Dr. Parodi, quien atiende personalmente las llamadas en español.`,
    callCoord: "En español: pida al Dr. Parodi",
    days: "Lun–Vie",
    hours: "9 a.m. – 5 p.m. ET",
    reply: "Respuesta a mensajes",
    writeUs: "◈ Escríbanos",
    s1: "§ 01 / Contáctenos",
    s1h: <>Tres formas <em>directas.</em></>,
    byPhone: "Por teléfono",
    byPhoneBody: `Para atención en español, pida hablar con el Dr. Parodi: él le
                atenderá personalmente. Si le contesta el buzón de voz, le devolvemos la llamada
                el siguiente día hábil. Fax: (586) 210-0380.`,
    inPerson: "En persona",
    inPersonBody: `Nuestro centro de investigación atiende con cita previa en
                27483 Dequindre Rd. Suite 304, Madison Heights, MI 48071. El
                estacionamiento es gratuito; al llegar, la recepción le
                presentará a un coordinador.`,
    forSponsors: "Para patrocinadores",
    siteQual: "Calificación del centro",
    sponsorsBody: `Nuestro paquete regulatorio, la declaración de capacidades y el
                panel de indicadores están disponibles a solicitud. Con una
                llamada, o un mensaje por el formulario, le enviamos los tres.`,
    s2: "§ 02 / Cómo llegar",
    s2h: <>Fácil de <em>encontrar.</em></>,
    s2tag: "Estacionamiento gratuito · Suite 304",
    photoAlt: "The Professional Building en 27483 Dequindre Rd, Madison Heights, sede de Veritas Clinical Research, Suite 304",
    caption: "The Professional Building · 27483 Dequindre Rd · Suite 304",
    mapAria: "Abrir Google Maps con indicaciones para llegar a 27483 Dequindre Rd Suite 304, Madison Heights, MI 48071",
    mapTitle: "Mapa de Veritas Clinical Research, 27483 Dequindre Rd, Madison Heights, MI",
    directions: "Cómo llegar ↗",
    browse: "◈ O vea los estudios",
    ctaH: <>Vea qué estudios están <em>abiertos</em> hoy.</>,
    ctaBody: `Cada página de estudio indica los requisitos, la frecuencia de las
            visitas y la compensación, y un coordinador puede decirle si usted
            califica en una breve llamada.`,
    seeActive: "Ver estudios activos →",
    forPatients: "Para pacientes",
  },
};

export function ContactView({ lang }: { lang: Lang }) {
  const t = T[lang];
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: subpageStyles }} />
      <div className="sub-shell">
        <SiteNav active="contact" lang={lang} altHref={lang === "en" ? "/es/contact" : "/contact"} />

        <header className="ph ph-form">
          <div>
            <div className="crumb">{t.crumb}</div>
            <h1>{t.h1}</h1>
            <p className="ph-lede">{t.lede}</p>
            <div className="ks">
              <div className="ks-phone-cell">
                <b className="ks-phone">
                  <a href="tel:+15862100330">(586) 210-0330</a>
                </b>
                <span>{t.callCoord}</span>
              </div>
              <div>
                <b>{t.days}</b>
                <span>{t.hours}</span>
              </div>
              <div>
                <b>&lt; 24h</b>
                <span>{t.reply}</span>
              </div>
            </div>
          </div>
          <div className="right">
            <div className="ph-form-card">
              <div className="ph-form-label">{t.writeUs}</div>
              <ContactForm lang={lang} />
            </div>
          </div>
        </header>

        <section className="sub-section">
          <div className="sh">
            <div className="num">{t.s1}</div>
            <h2>{t.s1h}</h2>
            <div className="tag">Madison Heights, Michigan</div>
          </div>
          {/* steps-3 class (not inline style) so media queries can restack it */}
          <div className="steps-grid steps-3">
            <div className="step-card">
              <div className="big">i</div>
              <div className="t">{t.byPhone}</div>
              <h4>(586) 210-0330</h4>
              <p>{t.byPhoneBody}</p>
            </div>
            <div className="step-card">
              <div className="big">ii</div>
              <div className="t">{t.inPerson}</div>
              <h4>27483 Dequindre Rd. Suite 304</h4>
              <p>{t.inPersonBody}</p>
            </div>
            <div className="step-card">
              <div className="big">iii</div>
              <div className="t">{t.forSponsors}</div>
              <h4>{t.siteQual}</h4>
              <p>{t.sponsorsBody}</p>
            </div>
          </div>
        </section>

        <section className="sub-section bone">
          <div className="sh">
            <div className="num">{t.s2}</div>
            <h2>{t.s2h}</h2>
            <div className="tag">{t.s2tag}</div>
          </div>
          <div className="find-grid">
            <figure className="find-photo">
              <Image
                src="/building.jpg"
                alt={t.photoAlt}
                width={1100}
                height={734}
              />
              <figcaption>{t.caption}</figcaption>
            </figure>
            {/* The iframe is display-only (pointer-events: none) so any click
                on the map opens Google Maps with directions from the visitor's
                current location. */}
            <a
              className="find-map"
              href="https://www.google.com/maps/dir/?api=1&destination=27483+Dequindre+Rd+Suite+304,+Madison+Heights,+MI+48071"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.mapAria}
            >
              <iframe
                src="https://www.google.com/maps?q=27483+Dequindre+Rd,+Madison+Heights,+MI+48071&output=embed"
                title={t.mapTitle}
                loading="lazy"
                tabIndex={-1}
                aria-hidden
              />
              <span className="find-chip">{t.directions}</span>
            </a>
          </div>
        </section>

        <section className="sub-cta">
          <div className="sub-cta-blob" aria-hidden />
          <div
            className="eyebrow"
            style={{ position: "relative", zIndex: 2, marginBottom: 28 }}
          >
            {t.browse}
          </div>
          <h2>{t.ctaH}</h2>
          <p>{t.ctaBody}</p>
          <div className="cta-row">
            <Link className="cta-pill" href={lp(lang, "/#studies")}>
              <span>{t.seeActive}</span>
            </Link>
            <Link className="cta-ghost" href={lp(lang, "/patients")}>
              {t.forPatients}
            </Link>
          </div>
        </section>

        <SiteFooter lang={lang} />
      </div>
    </>
  );
}
