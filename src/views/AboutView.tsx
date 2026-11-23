import Link from "next/link";

import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";
import { CAPABILITIES, CAPABILITIES_ES } from "@/lib/content/capabilities";
import { RECRUITING_COUNT, TRIAL_COUNT, countWord } from "@/lib/content/portfolio";
import { countWordEs } from "@/lib/content/portfolio-es";
import { subpageStyles } from "@/app/_styles/subpages";
import { type Lang, lp } from "@/lib/i18n";

type Member = {
  cap: string;
  role: string;
  name: string;
  blurb: string;
  /** Optional headshot in /public. Falls back to the hatched placeholder. */
  img?: string;
};

const TEAM_EN: Member[] = [
  {
    cap: "DR. PARODI",
    role: "Founder · PI",
    name: "Franco Parodi, MD, FCCP, ACRP",
    blurb:
      "Board certified in Internal Medicine, Pulmonary Diseases and Critical Care Medicine. Fellow of the American College of Chest Physicians and Member of the Association of Clinical Research Professionals.",
    img: "/dr-parodi.jpg",
  },
  {
    cap: "A. VASUDEVAN",
    role: "Lead Clinical Research Coordinator",
    name: "Aishwarya Vasudevan, PharmD, MS",
    blurb:
      "Doctor of Pharmacy with an MS in Pharmaceutical Sciences, with a major in pharmacology and toxicology.",
    img: "/aishwarya-vasudevan.jpg",
  },
];

const HISTORY_EN = [
  {
    year: "20",
    em: "22",
    note: "Veritas Clinical Research founded in Madison Heights. First trials as a Principal Investigator site begin.",
  },
  {
    year: "20",
    em: "23",
    note: "The portfolio grows across severe asthma and COPD — biologic and inhaled-therapy programs from Phase II to IV.",
  },
  {
    year: "20",
    em: "24",
    note: "IPF and bronchiectasis programs join the portfolio as the first Phase III programs complete.",
  },
  {
    year: "20",
    em: "25",
    note: "Long-term safety and extension studies continue across asthma and COPD cohorts.",
  },
  {
    year: "20",
    em: "26",
    note: `${countWord(TRIAL_COUNT)} trials conducted as a PI site${
      RECRUITING_COUNT > 0 ? `, ${countWord(RECRUITING_COUNT).toLowerCase()} enrolling now` : ""
    }.`,
  },
] as const;


const TEAM_ES: Member[] = [
  {
    cap: "DR. PARODI",
    role: "Fundador · Investigador principal",
    name: "Franco Parodi, MD, FCCP, ACRP",
    blurb:
      "Certificado como especialista (board certified) en Medicina Interna, Enfermedades Pulmonares y Medicina de Cuidados Intensivos. Fellow del American College of Chest Physicians y miembro de la Association of Clinical Research Professionals.",
    img: "/dr-parodi.jpg",
  },
  {
    cap: "A. VASUDEVAN",
    role: "Coordinadora principal de investigación clínica",
    name: "Aishwarya Vasudevan, PharmD, MS",
    blurb:
      "Doctora en Farmacia con una maestría en Ciencias Farmacéuticas, con especialización en farmacología y toxicología.",
    img: "/aishwarya-vasudevan.jpg",
  },
];

const HISTORY_ES = [
  {
    year: "20",
    em: "22",
    note: "Se funda Veritas Clinical Research en Madison Heights. Comienzan los primeros estudios como centro de investigador principal.",
  },
  {
    year: "20",
    em: "23",
    note: "La cartera crece en asma grave y EPOC, con programas de tratamientos biológicos e inhalados de fase II a IV.",
  },
  {
    year: "20",
    em: "24",
    note: "Se suman programas de fibrosis pulmonar idiopática y bronquiectasias, mientras finalizan los primeros programas de fase III.",
  },
  {
    year: "20",
    em: "25",
    note: "Continúan los estudios de seguridad a largo plazo y de extensión en pacientes con asma y EPOC.",
  },
  {
    year: "20",
    em: "26",
    note: `${countWordEs(TRIAL_COUNT)} estudios realizados como centro de investigador principal${
      RECRUITING_COUNT > 0 ? `, ${countWordEs(RECRUITING_COUNT).toLowerCase()} con inscripciones abiertas` : ""
    }.`,
  },
] as const;

const T = {
  en: {
    team: TEAM_EN,
    history: HISTORY_EN,
    caps: CAPABILITIES,
    crumb: "Home / About",
    h1: <>Pioneering the Future of Medicine, One <em>Trial</em> at a Time</>,
    lede: `At Veritas Clinical Research, we believe that the future
              of medicine is built on a foundation of truth. Our name — veritas,
              the Latin word for truth — reflects our unwavering commitment to
              honest, rigorous, and ethically grounded clinical research. We
              conduct Phase II–IV clinical trials in pulmonary medicine —
              asthma, COPD, IPF and bronchiectasis — partnering with sponsors, physicians, and
              patients to advance treatments that genuinely improve human health.
              Every study we undertake is guided by scientific integrity,
              transparency, and the highest standards of patient safety. At
              Veritas, good science and good ethics are never in conflict — they
              are one and the same.`,
    founded: "Founded",
    trialsPi: "Trials as PI site",
    areas: "Therapeutic areas",
    mission: "§ Mission",
    missionH: (
      <>
        Veritas Clinical Research exists because somewhere along
        the way, medicine stopped asking the hard questions{" "}
        <em>honestly</em> — and we intend to change that.
      </>
    ),
    p1: `We exist because the future of medicine is only as strong as the
                research behind it. Clinical trials are the bridge between
                scientific discovery and real patient care — and that bridge must
                be built on truth. Veritas Clinical Research was founded
                to ensure that bridge never crumbles. We conduct rigorous, ethical,
                and transparent clinical trials so that the treatments reaching
                patients tomorrow are ones the world can genuinely trust today.`,
    p2: `Clinical trial participants are the heartbeat of every study we
                run. We honor their contribution with radical transparency,
                genuine informed consent, and a level of care that goes well
                beyond protocol requirements.`,
    p3: `Veritas is different because we actually mean it — the honesty,
                the ethics, the commitment to truth. It's not a tagline.
                It's how we operate, every single day.`,
    s1: "§ 01 / Team",
    s1h: <>The <em>physician</em> who answers the phone.</>,
    s1tag: "Physician-led · Madison Heights, MI",
    s2: "§ 02 / History",
    s2h: <>Five years, <em>five moments.</em></>,
    s2tag: "Updated · 2026",
    s3: "§ 03 / Capabilities",
    s3h: <>What we have <em>on-site.</em></>,
    work: "◈ Work with us",
    ctaH: <>Let&apos;s start a <em>conversation.</em></>,
    ctaBody: `Whether you're a volunteer, a sponsor, or a referring
            physician, the same number reaches a real person at Veritas Clinical Research. No call
            tree, no triage queue.`,
    qualify: "See if you qualify →",
    talk: "Talk to a coordinator",
  },
  es: {
    team: TEAM_ES,
    history: HISTORY_ES,
    caps: CAPABILITIES_ES,
    crumb: "Inicio / Quiénes somos",
    h1: <>Abriendo camino al futuro de la medicina, un <em>estudio</em> a la vez</>,
    lede: `En Veritas Clinical Research creemos que el futuro de la medicina
              se construye sobre la verdad. Nuestro nombre, veritas, la palabra
              latina para «verdad», refleja nuestro firme compromiso con una
              investigación clínica honesta, rigurosa y ética. Realizamos estudios
              clínicos de fase II a IV en medicina pulmonar (asma, EPOC, fibrosis
              pulmonar idiopática y bronquiectasias) en colaboración con
              patrocinadores, médicos y pacientes, para impulsar tratamientos que
              realmente mejoren la salud de las personas. Cada estudio que
              realizamos se guía por la integridad científica, la transparencia y
              los más altos estándares de seguridad del paciente. En Veritas, la
              buena ciencia y la buena ética nunca están en conflicto: son una
              misma cosa.`,
    founded: "Fundación",
    trialsPi: "Estudios como centro IP",
    areas: "Áreas terapéuticas",
    mission: "§ Misión",
    missionH: (
      <>
        Veritas Clinical Research existe porque, en algún momento, la medicina
        dejó de hacerse las preguntas difíciles con <em>honestidad</em>, y
        nosotros queremos cambiar eso.
      </>
    ),
    p1: `Existimos porque el futuro de la medicina solo es tan sólido como la
                investigación que lo respalda. Los estudios clínicos son el puente
                entre el descubrimiento científico y la atención real de los
                pacientes, y ese puente debe construirse sobre la verdad. Veritas
                Clinical Research nació para que ese puente nunca se derrumbe.
                Realizamos estudios clínicos rigurosos, éticos y transparentes para
                que los tratamientos que lleguen a los pacientes mañana sean
                tratamientos en los que el mundo pueda confiar hoy.`,
    p2: `Los participantes son el corazón de cada estudio que realizamos.
                Honramos su contribución con total transparencia, un consentimiento
                informado genuino y un nivel de cuidado que va mucho más allá de lo
                que exige el protocolo.`,
    p3: `Veritas es diferente porque lo decimos en serio: la honestidad, la
                ética, el compromiso con la verdad. No es un eslogan. Es nuestra
                forma de trabajar, todos los días.`,
    s1: "§ 01 / Equipo",
    s1h: <>El <em>médico</em> que contesta el teléfono.</>,
    s1tag: "Dirigido por un médico · Madison Heights, MI",
    s2: "§ 02 / Historia",
    s2h: <>Cinco años, <em>cinco momentos.</em></>,
    s2tag: "Actualizado · 2026",
    s3: "§ 03 / Capacidades",
    s3h: <>Lo que tenemos <em>en el centro.</em></>,
    work: "◈ Trabaje con nosotros",
    ctaH: <>Empecemos una <em>conversación.</em></>,
    ctaBody: `Ya sea usted un voluntario, un patrocinador o un médico que refiere
            pacientes, el mismo número le comunica con una persona real en
            Veritas Clinical Research. Sin menús automáticos ni filas de espera.`,
    qualify: "Vea si califica →",
    talk: "Hable con un coordinador",
  },
};

export function AboutView({ lang }: { lang: Lang }) {
  const t = T[lang];
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: subpageStyles }} />
      <div className="sub-shell">
        <SiteNav active="about" lang={lang} altHref={lang === "en" ? "/es/about" : "/about"} />

        <header className="ph">
          <div>
            <div className="crumb">{t.crumb}</div>
            <h1>{t.h1}</h1>
          </div>
          <div className="right">
            <p>{t.lede}</p>
            <div className="ks">
              <div>
                <b>2022</b>
                <span>{t.founded}</span>
              </div>
              <div>
                <b>{TRIAL_COUNT}</b>
                <span>{t.trialsPi}</span>
              </div>
              <div>
                <b>4</b>
                <span>{t.areas}</span>
              </div>
            </div>
          </div>
        </header>

        <section className="sub-section">
          <div className="about-intro">
            <div className="left">
              <div className="eyebrow">{t.mission}</div>
              <h2>{t.missionH}</h2>
            </div>
            <div>
              <p className="first">{t.p1}</p>
              <p>{t.p2}</p>
              <p>{t.p3}</p>
            </div>
          </div>
        </section>

        <section className="sub-section bone">
          <div className="sh">
            <div className="num">{t.s1}</div>
            <h2>{t.s1h}</h2>
            <div className="tag">{t.s1tag}</div>
          </div>
          <div className="team-grid">
            {t.team.map((m) => (
              <div className="member" key={m.name}>
                <div className="portrait" data-cap={m.cap}>
                  {m.img ? <img src={m.img} alt={m.name} /> : null}
                </div>
                <div className="role">{m.role}</div>
                <h4>{m.name}</h4>
                <p>{m.blurb}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="sub-section">
          <div className="sh">
            <div className="num">{t.s2}</div>
            <h2>{t.s2h}</h2>
            <div className="tag">{t.s2tag}</div>
          </div>
          <div className="about-timeline">
            {t.history.map((h) => (
              <div className="yr" key={h.year + h.em}>
                <span className="n">
                  {h.year}
                  <em>{h.em}</em>
                </span>
                <p>{h.note}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="sub-section bone">
          <div className="sh">
            <div className="num">{t.s3}</div>
            <h2>{t.s3h}</h2>
            <div className="tag">Madison Heights, MI</div>
          </div>
          <div className="cap-table">
            {t.caps.map((c) => (
              <div className="cap-row" key={c.label}>
                <div className="lbl">{c.label}</div>
                <div>
                  <h5>{c.title}</h5>
                  <p>{c.desc}</p>
                </div>
                <div className="have">{c.have}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="sub-cta">
          <div className="sub-cta-blob" aria-hidden />
          <div className="eyebrow" style={{ position: "relative", zIndex: 2, marginBottom: 28 }}>
            {t.work}
          </div>
          <h2>{t.ctaH}</h2>
          <p>{t.ctaBody}</p>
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
      </div>
    </>
  );
}
