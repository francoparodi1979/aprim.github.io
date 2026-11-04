import Image from "next/image";
import Link from "next/link";
import type { Route } from "next";

import { HeroParticles } from "@/components/HeroParticles";
import { LungAnatomy } from "@/components/LungAnatomy";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";
import { homePageStyles } from "@/app/_styles/home";
import { type Lang, lp } from "@/lib/i18n";
import {
  STATUS_LABEL_ES,
  conditionEs,
  countWordEs,
  phaseEs,
  titleEs,
} from "@/lib/content/portfolio-es";
import {
  PORTFOLIO,
  RECRUITING_COUNT,
  STATUS_LABEL,
  TRIAL_COUNT,
  countWord,
  trialId,
  type Trial,
} from "@/lib/content/portfolio";

const T = {
  en: {
    h1: (
      <>
        <span className="line">
          <span className="word">Where</span>
        </span>
        <span className="line">
          <span className="word">
            <em>Science</em>
          </span>
        </span>
        <span className="line">
          <span className="word">Meets <em>Hope.</em></span>
        </span>
      </>
    ),
    lede: `Veritas Clinical Research exists for one reason: to get it
              right. We conduct clinical trials with an uncompromising dedication to
              honest science and ethical principles — because the future of medicine
              depends on research the world can trust. No shortcuts. No spin. Just
              rigorous, transparent, patient-centered research that moves medicine
              forward.`,
    findStudy: "Find a study →",
    meetDoc: "Meet Dr. Parodi",
    years: "Years of service",
    since: "since 2022",
    ticker: ["Pulmonary Medicine", "Asthma", "COPD", "Idiopathic Pulmonary Fibrosis", "Bronchiectasis"],
    metrics: <>More than <em>20 years</em> of pulmonary medicine behind every protocol.</>,
    method: "◈ Our method",
    rhythm: <>A rhythm of <em>rigor</em> — on every visit.</>,
    methodBody: `Every protocol we run anchors on the same three disciplines: careful
              phenotyping at baseline, standardized spirometry at every visit,
              and close follow-up for as long as the protocol requires.`,
    teamLink: "Learn more about our team →",
    trialsHead: (n: number, r: number) => (
      <>
        {countWord(n)} trials.{" "}
        <em>{r === 0 ? "New studies coming soon." : `${countWord(r)} enrolling now.`}</em>
      </>
    ),
    trialsMeta: `Our full portfolio as a Principal Investigator site — asthma, COPD,
            IPF, and bronchiectasis, from Phase II to Phase IV. Recruiting
            studies accept direct volunteer referrals; screening is free and
            travel is reimbursed.`,
    docAlt: "Dr. Franco Parodi, Principal Investigator at Veritas Clinical Research",
    pi: "◈ Principal investigator",
    education: "Education",
    educationBody: "Universidad de San Martin de Porres, Lima, Peru · Henry Ford Hospital, Detroit — Internal Medicine Residency & Fellowship in Pulmonary Diseases and Critical Care Medicine",
    memberships: "Memberships",
    membershipsBody: "Fellow of the American College of Chest Physicians · Member of the Association of Clinical Research Professionals",
    appointments: "Appointments",
    appointmentsBody: "Associate Professor of Medicine, Michigan State University College of Osteopathic Medicine",
    quote: "At Veritas Clinical Research, our work begins and ends with people. We are a clinical research site dedicated to advancing the future of medicine through carefully conducted clinical trials — driven not by shortcuts, but by a genuine commitment to truth and ethical responsibility. We believe every participant in our studies deserves transparency, respect, and care, and that every sponsor deserves research they can trust. By holding ourselves to the highest standards of scientific and moral integrity, we help bring tomorrow's most promising therapies safely and confidently into the world.",
    role: "Founder and PI",
    journeyEyebrow: "◈ What being a volunteer feels like",
    journeyHead: <>Four careful <em>steps</em>.</>,
    journeyBody: `We don't believe in mystery. Here is exactly what happens from
            the first phone call to the last follow-up visit — with the option
            to stop at any step, no questions asked.`,
    nodes: [
      {
        dot: "i",
        h: "Conversation, not commitment",
        p: `A call of about 20 minutes with a Veritas Clinical Research coordinator. We describe the trial,
              you describe your story, and we check whether there's a
              mutual fit.`,
        dur: "Day 01",
      },
      {
        dot: "ii",
        h: "Screening visit",
        p: `Spirometry, bloodwork, medication review. You leave with a full
              copy of your pulmonary workup — whether you enroll or not.`,
        dur: "Week 01",
      },
      {
        dot: "iii",
        h: "Treatment phase",
        p: `Regular visits on a predictable cadence. Our coordinator is one
              text away, every weekday.`,
        dur: "Weeks 02–48",
      },
      {
        dot: "iv",
        h: "Long-term follow-up",
        p: `Optional annual visits up to five years, so the science — and
              your health — keeps moving forward together.`,
        dur: "Years 1–5",
      },
    ],
    startHere: "◈ Start here",
    bigHead: <>Let&apos;s <em>breathe</em> forward.</>,
    bigBody: `Whether you're a pulmonologist with a patient to refer, a
          sponsor evaluating sites, or a volunteer considering a trial — a
          single conversation starts the whole thing.`,
    qualify: "See if you qualify →",
    talk: "Talk to a coordinator",
  },
  es: {
    h1: (
      <>
        <span className="line">
          <span className="word">Donde la</span>
        </span>
        <span className="line">
          <span className="word">
            <em>ciencia</em>
          </span>
        </span>
        <span className="line">
          <span className="word">da <em>esperanza.</em></span>
        </span>
      </>
    ),
    lede: `Veritas Clinical Research existe por una sola razón: hacer las cosas
              bien. Realizamos estudios clínicos con una dedicación absoluta a la
              ciencia honesta y a los principios éticos, porque el futuro de la
              medicina depende de investigaciones en las que el mundo pueda confiar.
              Sin atajos. Sin rodeos. Solo investigación rigurosa, transparente y
              centrada en el paciente, que hace avanzar la medicina.`,
    findStudy: "Buscar un estudio →",
    meetDoc: "Conozca al Dr. Parodi",
    years: "Años de servicio",
    since: "desde 2022",
    ticker: ["Medicina pulmonar", "Asma", "EPOC", "Fibrosis pulmonar idiopática", "Bronquiectasias"],
    metrics: <>Más de <em>20 años</em> de medicina pulmonar respaldan cada protocolo.</>,
    method: "◈ Nuestro método",
    rhythm: <>Un ritmo de <em>rigor</em>, en cada visita.</>,
    methodBody: `Cada protocolo que realizamos se apoya en las mismas tres
              disciplinas: una caracterización cuidadosa de cada paciente al
              inicio, espirometría estandarizada en cada visita y un seguimiento
              cercano durante todo el tiempo que el protocolo lo requiera.`,
    teamLink: "Conozca a nuestro equipo →",
    trialsHead: (n: number, r: number) => (
      <>
        {countWordEs(n)} estudios.{" "}
        <em>
          {r === 0
            ? "Nuevos estudios muy pronto."
            : `${countWordEs(r)} con inscripciones abiertas.`}
        </em>
      </>
    ),
    trialsMeta: `Nuestra trayectoria completa como centro de investigador principal:
            asma, EPOC, fibrosis pulmonar idiopática (FPI) y bronquiectasias, de
            fase II a fase IV. Los estudios que están reclutando aceptan
            voluntarios directamente; la evaluación es gratuita y se reembolsan
            los gastos de traslado.`,
    docAlt: "Dr. Franco Parodi, investigador principal de Veritas Clinical Research",
    pi: "◈ Investigador principal",
    education: "Formación",
    educationBody: "Universidad de San Martín de Porres, Lima, Perú · Henry Ford Hospital, Detroit — Residencia en Medicina Interna y subespecialidad en Enfermedades Pulmonares y Medicina de Cuidados Intensivos",
    memberships: "Afiliaciones",
    membershipsBody: "Fellow del American College of Chest Physicians · Miembro de la Association of Clinical Research Professionals",
    appointments: "Cargos académicos",
    appointmentsBody: "Profesor Asociado de Medicina, Michigan State University College of Osteopathic Medicine",
    quote: "En Veritas Clinical Research, nuestro trabajo empieza y termina con las personas. Somos un centro de investigación clínica dedicado a impulsar el futuro de la medicina mediante estudios clínicos realizados con esmero, guiados no por atajos, sino por un compromiso genuino con la verdad y la responsabilidad ética. Creemos que cada participante de nuestros estudios merece transparencia, respeto y cuidado, y que cada patrocinador merece una investigación en la que pueda confiar. Al exigirnos los más altos estándares de integridad científica y moral, ayudamos a que las terapias más prometedoras del mañana lleguen al mundo de forma segura y confiable.",
    role: "Fundador e investigador principal",
    journeyEyebrow: "◈ Cómo es ser voluntario",
    journeyHead: <>Cuatro <em>pasos</em> cuidadosos.</>,
    journeyBody: `No creemos en los misterios. Esto es exactamente lo que sucede
            desde la primera llamada hasta la última visita de seguimiento, con
            la opción de retirarse en cualquier momento, sin dar explicaciones.`,
    nodes: [
      {
        dot: "i",
        h: "Una conversación, no un compromiso",
        p: `Una llamada de unos 20 minutos con un coordinador de Veritas
              Clinical Research. Le explicamos el estudio, usted nos cuenta su
              historia y vemos juntos si es una buena opción para usted.`,
        dur: "Día 01",
      },
      {
        dot: "ii",
        h: "Visita de evaluación",
        p: `Espirometría, análisis de sangre y revisión de medicamentos. Usted
              se lleva una copia completa de su evaluación pulmonar, se inscriba
              o no.`,
        dur: "Semana 01",
      },
      {
        dot: "iii",
        h: "Fase de tratamiento",
        p: `Visitas regulares con un calendario predecible. Nuestro coordinador
              está a un mensaje de distancia, todos los días hábiles.`,
        dur: "Semanas 02–48",
      },
      {
        dot: "iv",
        h: "Seguimiento a largo plazo",
        p: `Visitas anuales opcionales hasta por cinco años, para que la
              ciencia, y su salud, sigan avanzando juntas.`,
        dur: "Años 1–5",
      },
    ],
    startHere: "◈ Empiece aquí",
    bigHead: <><em>Respiremos</em> hacia adelante.</>,
    bigBody: `Ya sea usted un neumólogo con un paciente para referir, un
          patrocinador que evalúa centros o un voluntario que está considerando
          participar en un estudio, todo empieza con una sola conversación.`,
    qualify: "Vea si califica →",
    talk: "Hable con un coordinador",
  },
};

export function HomeView({ lang }: { lang: Lang }) {
  const t = T[lang];
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: homePageStyles }} />
      <SiteNav active="home" lang={lang} altHref={lang === "en" ? "/es" : "/"} />

      {/* ========== HERO ========== */}
      <section className="hero">
        <div className="hero-bg" aria-hidden>
          <div className="orb a" />
          <div className="orb b" />
          <div className="orb c" />
          <HeroParticles />
        </div>

        <div className="hero-grid">
          <div>
            <div className="eyebrow" style={{ marginBottom: 32 }}>
              ◈ Madison Heights, MI · 2022
            </div>
            <h1 className="kinetic">{t.h1}</h1>
            <p className="lede">{t.lede}</p>
            <div className="hero-actions">
              <Link className="cta-pill" href="#studies">
                <span>{t.findStudy}</span>
              </Link>
              <Link className="cta-ghost" href={lp(lang, "/about")}>
                {t.meetDoc}
              </Link>
            </div>
          </div>

          {/* REALISTIC BREATHING LUNGS */}
          <div className="hero-visual">
            <div className="lung-stage">
              <div className="lung-aura" aria-hidden />
              <div className="lung-diaphragm" aria-hidden />

              <div className="lung-rise">
                <div className="lung-expand">
                  <LungAnatomy />
                </div>
              </div>

              <div className="breath-mist" aria-hidden>
                <span style={{ ["--x" as string]: "18%", ["--d" as string]: "6.5s", ["--del" as string]: "0s" }} />
                <span style={{ ["--x" as string]: "32%", ["--d" as string]: "7.5s", ["--del" as string]: "1.2s" }} />
                <span style={{ ["--x" as string]: "48%", ["--d" as string]: "6s", ["--del" as string]: "2.4s" }} />
                <span style={{ ["--x" as string]: "62%", ["--d" as string]: "8s", ["--del" as string]: "0.8s" }} />
                <span style={{ ["--x" as string]: "78%", ["--d" as string]: "7s", ["--del" as string]: "3.5s" }} />
              </div>

              <svg className="lung-ecg" viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden>
                <path
                  d="M 0,30 L 80,30 L 96,30 L 104,12 L 116,48 L 124,18 L 132,30 L 200,30 L 216,30 L 224,12 L 236,48 L 244,18 L 252,30 L 320,30 L 336,30 L 344,12 L 356,48 L 364,18 L 372,30 L 400,30"
                  fill="none"
                  stroke="#d07a45"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        </div>

        <div className="hero-readout">
          <div className="readout-item">
            <span className="k">{t.years}</span>
            <span className="v">
              <em>{t.since}</em>
            </span>
          </div>
        </div>
      </section>

      {/* ========== TICKER ========== */}
      <div className="ticker" aria-hidden>
        <div className="ticker-track">
          {[...Array(2)].map((_, n) => (
            <span key={n} style={{ display: "contents" }}>
              {t.ticker.map((item) => (
                <span className="ticker-item" key={item}>
                  <span className="mono">◈</span>
                  {item}
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* ========== METRICS ========== */}
      <section className="metrics">
        <div className="metrics-head">
          <h2>{t.metrics}</h2>
        </div>
      </section>

      {/* ========== WAVEFORM ========== */}
      <section className="waveform">
        <div className="waveform-inner">
          <div>
            <div className="eyebrow" style={{ color: "var(--color-clay-soft)", marginBottom: 24 }}>
              {t.method}
            </div>
            <h2>{t.rhythm}</h2>
            <p>{t.methodBody}</p>
            <Link className="link" href={lp(lang, "/about")}>
              {t.teamLink}
            </Link>
          </div>
          <div className="wave-stage">
            <svg className="wave-svg" viewBox="0 0 600 340" preserveAspectRatio="none">
              <defs>
                <linearGradient id="wgrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor="#d07a45" stopOpacity="0" />
                  <stop offset=".1" stopColor="#d07a45" stopOpacity="1" />
                  <stop offset=".9" stopColor="#d07a45" stopOpacity="1" />
                  <stop offset="1" stopColor="#d07a45" stopOpacity="0" />
                </linearGradient>
              </defs>
              <g stroke="rgba(242,237,227,0.08)" strokeWidth="1">
                <line x1="0" y1="85" x2="600" y2="85" />
                <line x1="0" y1="170" x2="600" y2="170" />
                <line x1="0" y1="255" x2="600" y2="255" />
                <line x1="150" y1="0" x2="150" y2="340" />
                <line x1="300" y1="0" x2="300" y2="340" />
                <line x1="450" y1="0" x2="450" y2="340" />
              </g>
              <path
                className="wave-path ghost"
                d="M0,200 Q 40,185 80,192 T 160,210 T 240,225 T 320,240 T 400,255 T 480,270 T 600,285"
              />
              <g>
                <path
                  className="wave-path"
                  stroke="url(#wgrad)"
                  strokeWidth="2"
                  d="M0,200 Q 40,150 80,160 T 160,145 T 240,130 T 320,120 T 400,110 T 480,100 T 600,90"
                >
                  <animate
                    attributeName="d"
                    dur="6s"
                    repeatCount="indefinite"
                    values="M0,200 Q 40,150 80,160 T 160,145 T 240,130 T 320,120 T 400,110 T 480,100 T 600,90;
                            M0,200 Q 40,165 80,145 T 160,155 T 240,120 T 320,135 T 400,100 T 480,115 T 600,95;
                            M0,200 Q 40,150 80,160 T 160,145 T 240,130 T 320,120 T 400,110 T 480,100 T 600,90"
                  />
                </path>
              </g>
              <g>
                <circle r="5" fill="#d07a45">
                  <animateMotion
                    dur="8s"
                    repeatCount="indefinite"
                    path="M0,200 Q 40,150 80,160 T 160,145 T 240,130 T 320,120 T 400,110 T 480,100 T 600,90"
                  />
                </circle>
                <circle r="12" fill="none" stroke="#d07a45" strokeWidth="1" opacity=".4">
                  <animateMotion
                    dur="8s"
                    repeatCount="indefinite"
                    path="M0,200 Q 40,150 80,160 T 160,145 T 240,130 T 320,120 T 400,110 T 480,100 T 600,90"
                  />
                  <animate attributeName="r" dur="1.6s" repeatCount="indefinite" values="8;18;8" />
                  <animate attributeName="opacity" dur="1.6s" repeatCount="indefinite" values=".5;0;.5" />
                </circle>
              </g>
            </svg>
          </div>
        </div>
      </section>

      {/* ========== STUDIES ========== */}
      {/* id anchor: every former /studies link now points to /#studies */}
      <section className="home-studies" id="studies">
        <div className="studies-head">
          <h2>{t.trialsHead(TRIAL_COUNT, RECRUITING_COUNT)}</h2>
          <div className="meta">{t.trialsMeta}</div>
        </div>
        <div className="trial-grid">
          {PORTFOLIO.map((trial) => (
            <TrialCard key={trialId(trial)} trial={trial} lang={lang} />
          ))}
        </div>
      </section>

      {/* ========== DOCTOR ========== */}
      <section className="doctor">
        <div className="doctor-grid">
          <div className="doc-portrait">
            <Image
              src="/dr-parodi.jpg"
              alt={t.docAlt}
              fill
              sizes="(max-width: 1440px) 40vw, 580px"
              className="doc-portrait-img"
              priority={false}
            />
            <div className="ring" />
            <div className="ring b" />
          </div>
          <div>
            <div className="eyebrow" style={{ marginBottom: 28 }}>
              {t.pi}
            </div>
            <h2>
              Dr. Franco <em>Parodi</em>
            </h2>
            <div className="credentials">
              <div>
                <b>{t.education}</b>
                {t.educationBody}
              </div>
              <div>
                <b>{t.memberships}</b>
                {t.membershipsBody}
              </div>
              <div>
                <b>{t.appointments}</b>
                {t.appointmentsBody}
              </div>
            </div>
            <q>{t.quote}</q>
            <div className="sig">
              <div>
                <div className="name">Franco Parodi, MD, FCCP, ACRP</div>
                <div className="role">{t.role}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== JOURNEY ========== */}
      <section className="journey">
        <div className="journey-head">
          <div className="eyebrow" style={{ marginBottom: 20 }}>
            {t.journeyEyebrow}
          </div>
          <h2>{t.journeyHead}</h2>
          <p>{t.journeyBody}</p>
        </div>
        <div className="timeline">
          <div className="node">
            <div className="dot">i</div>
            <h4>Conversation, not commitment</h4>
            <p>
              A call of about 20 minutes with a Veritas Clinical Research coordinator. We describe the trial,
              you describe your story, and we check whether there&apos;s a
              mutual fit.
            </p>
            <div className="dur">Day 01</div>
          </div>
          <div className="node">
            <div className="dot">ii</div>
            <h4>Screening visit</h4>
            <p>
              Spirometry, bloodwork, medication review. You leave with a full
              copy of your pulmonary workup — whether you enroll or not.
            </p>
            <div className="dur">Week 01</div>
          </div>
          <div className="node">
            <div className="dot">iii</div>
            <h4>Treatment phase</h4>
            <p>
              Regular visits on a predictable cadence. Our coordinator is one
              text away, every weekday.
            </p>
            <div className="dur">Weeks 02–48</div>
          </div>
          <div className="node">
            <div className="dot">iv</div>
            <h4>Long-term follow-up</h4>
            <p>
              Optional annual visits up to five years, so the science — and
              your health — keeps moving forward together.
            </p>
            <div className="dur">Years 1–5</div>
          </div>
        </div>
      </section>

      {/* ========== BIG CTA ========== */}
      <section className="bigcta">
        <div className="bigcta-blob" aria-hidden />
        <div className="eyebrow" style={{ position: "relative", zIndex: 2, marginBottom: 32 }}>
          {t.startHere}
        </div>
        <h2>{t.bigHead}</h2>
        <p>{t.bigBody}</p>
        <div className="cta-row">
          <Link className="cta-pill" href={lp(lang, "/patients")}>
            <span>{t.qualify}</span>
          </Link>
          <Link className="cta-ghost" href={lp(lang, "/contact")}>
            {t.talk}
          </Link>
        </div>
      </section>

      <SiteFooter lang={lang} />
    </>
  );
}

function TrialCard({ trial: t, lang }: { trial: Trial; lang: Lang }) {
  const { nct, status } = t;
  const es = lang === "es";
  const title = es ? titleEs(t) : t.title;
  const phase = es ? phaseEs(t.phase) : t.phase;
  const condition = es ? conditionEs(t.condition) : t.condition;
  const href = t.href && lp(lang, t.href);
  const inner = (
    <>
      <div className="trial-top">
        <span className="trial-status">
          <span className="dot" />
          {(es ? STATUS_LABEL_ES : STATUS_LABEL)[status]}
        </span>
        <span className="trial-nct">{trialId(t)}</span>
      </div>
      <h3>{title}</h3>
      <div className="trial-foot">
        <div className="trial-tags">
          <span>{phase}</span>
          <span>{condition}</span>
        </div>
        <span className="trial-go">{href ? (es ? "Ver detalles →" : "View details →") : nct ? "NCT ↗" : es ? "NCT pendiente" : "NCT pending"}</span>
      </div>
    </>
  );

  // Internal detail pages use Next's typed Link; portfolio-only trials deep-link
  // to their public ClinicalTrials.gov record in a new tab. Trials awaiting
  // registration render as a plain (non-link) card.
  if (href) {
    return (
      <Link href={href as Route} className="trial" data-status={status}>
        {inner}
      </Link>
    );
  }
  if (!nct) {
    return (
      <div className="trial" data-status={status}>
        {inner}
      </div>
    );
  }
  return (
    <a
      href={`https://clinicaltrials.gov/study/${nct}`}
      className="trial"
      data-status={status}
      target="_blank"
      rel="noopener noreferrer"
    >
      {inner}
    </a>
  );
}
