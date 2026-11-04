import Link from "next/link";

import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";
import { subpageStyles } from "@/app/_styles/subpages";
import { type Lang, lp } from "@/lib/i18n";

const STEPS_EN = [
  {
    big: "i",
    t: "Day 1 · Call",
    title: "A short, no-pressure conversation.",
    body: "About 20 minutes with a coordinator. You describe your breathing, current meds, and history. We flag anything that might fit — and we say so plainly if nothing does.",
  },
  {
    big: "ii",
    t: "Week 1–2 · Screening",
    title: "A 90-minute clinic visit.",
    body: "Full pulmonary function testing on-site, a chart review with Dr. Parodi, and a plain-English walkthrough of the protocol. You sign consent only when ready.",
  },
  {
    big: "iii",
    t: "Months 1–12 · Study",
    title: "Scheduled visits, covered costs.",
    body: "Typically monthly. Medication, labs, and imaging are covered by the sponsor. Compensation per protocol. You can withdraw at any point, for any reason.",
  },
  {
    big: "iv",
    t: "Month 12+ · Closeout",
    title: "A warm handoff, not a drop-off.",
    body: "Final safety visit, written summary of what the study learned, and — where eligible — a path to open-label access to the therapy that was tested.",
  },
] as const;

const SAFETY_EN = [
  {
    n: "01 · Independence",
    title: "An independent review board watches over every study.",
    body: "No trial at Veritas Clinical Research runs without ongoing oversight from an IRB that has no financial stake in the outcome. If they pause a study, we pause it the same day.",
  },
  {
    n: "02 · Transparency",
    title: "Your data is yours, always.",
    body: "Lab results, imaging, pulmonary function scores — all of it. We send copies to your primary doctor and your pulmonologist on request. No black box.",
  },
  {
    n: "03 · Exit",
    title: "You can leave any study, any day.",
    body: "No questions, no guilt, no administrative delay. A short form, and your standard care continues uninterrupted. We stay friendly either way.",
  },
] as const;

const FAQ_EN = [
  {
    q: "Is it",
    qEm: "safe?",
    a: "Every study is reviewed by an independent IRB and continuously monitored. No first-in-human dosing happens at Veritas Clinical Research — only Phase 2+ programs with established safety data. You can withdraw at any time, for any reason.",
  },
  {
    q: "What's the",
    qEm: "cost?",
    a: "Zero. All study-related visits, medications, labs, and imaging are covered by the sponsor. Every study offers compensation for your participation. Most studies offer reimbursement for time and travel expenses.",
  },
  {
    q: "Do I keep my",
    qEm: "own doctor?",
    a: "Yes. Veritas Clinical Research works alongside your primary care physician and pulmonologist. We send visit summaries to whoever you designate and coordinate directly on anything that changes.",
  },
  {
    q: "What if I",
    qEm: "don't qualify?",
    a: "We tell you clearly and quickly. With your permission, we keep your information on file for a future study that might be a better fit.",
  },
  {
    q: "Will I get the",
    qEm: "real drug?",
    a: "It depends on the study design. Some are placebo-controlled; others are open-label. We walk through exactly what each protocol involves during your screening visit — before you sign anything.",
  },
  {
    q: "Can I",
    qEm: "quit?",
    a: "Anytime. No questions, no penalty, no impact on your care. A short form, and your standard treatment resumes uninterrupted.",
  },
] as const;


const STEPS_ES = [
  {
    big: "i",
    t: "Día 1 · Llamada",
    title: "Una conversación breve y sin presiones.",
    body: "Unos 20 minutos con un coordinador. Usted nos cuenta cómo respira, qué medicamentos toma y su historia médica. Le decimos si algún estudio podría ser adecuado para usted, y si ninguno lo es, se lo decimos con claridad.",
  },
  {
    big: "ii",
    t: "Semana 1–2 · Evaluación",
    title: "Una visita de 90 minutos en la clínica.",
    body: "Pruebas completas de función pulmonar en nuestro centro, una revisión de su historial con el Dr. Parodi y una explicación del protocolo en palabras sencillas. Usted firma el consentimiento solo cuando esté listo.",
  },
  {
    big: "iii",
    t: "Meses 1–12 · Estudio",
    title: "Visitas programadas, costos cubiertos.",
    body: "Por lo general, una vez al mes. El patrocinador cubre los medicamentos, los análisis y los estudios de imagen. La compensación es la que indica cada protocolo. Puede retirarse en cualquier momento y por cualquier motivo.",
  },
  {
    big: "iv",
    t: "Mes 12 en adelante · Cierre",
    title: "Un cierre cuidadoso, sin dejarlo solo.",
    body: "Una visita final de seguridad, un resumen por escrito de lo que aprendió el estudio y, si usted califica, la posibilidad de seguir recibiendo el tratamiento estudiado en una fase abierta.",
  },
] as const;

const SAFETY_ES = [
  {
    n: "01 · Independencia",
    title: "Un comité de ética independiente supervisa cada estudio.",
    body: "Ningún estudio en Veritas Clinical Research se realiza sin la supervisión continua de un comité de ética (IRB) que no tiene ningún interés económico en los resultados. Si el comité pausa un estudio, nosotros lo pausamos ese mismo día.",
  },
  {
    n: "02 · Transparencia",
    title: "Sus datos son suyos, siempre.",
    body: "Resultados de laboratorio, estudios de imagen, pruebas de función pulmonar: todo. Si usted lo pide, enviamos copias a su médico de cabecera y a su neumólogo. Nada queda oculto.",
  },
  {
    n: "03 · Libertad",
    title: "Puede dejar cualquier estudio, cualquier día.",
    body: "Sin preguntas, sin culpa y sin demoras administrativas. Un formulario breve, y su atención médica habitual continúa sin interrupción. Seguimos en buenos términos, siempre.",
  },
] as const;

const FAQ_ES = [
  {
    q: "¿Es",
    qEm: "seguro?",
    a: "Cada estudio es revisado por un comité de ética (IRB) independiente y se supervisa de forma continua. En Veritas Clinical Research no se administran medicamentos por primera vez en humanos: solo realizamos estudios de fase 2 en adelante, con datos de seguridad ya establecidos. Puede retirarse en cualquier momento y por cualquier motivo.",
  },
  {
    q: "¿Cuánto",
    qEm: "cuesta?",
    a: "Nada. El patrocinador cubre todas las visitas, los medicamentos, los análisis y los estudios de imagen relacionados con el estudio. Todos los estudios ofrecen una compensación por su participación, y la mayoría reembolsa su tiempo y sus gastos de traslado.",
  },
  {
    q: "¿Sigo con mi",
    qEm: "propio médico?",
    a: "Sí. Veritas Clinical Research trabaja en conjunto con su médico de cabecera y su neumólogo. Enviamos resúmenes de cada visita a quien usted indique y nos coordinamos directamente con ellos ante cualquier cambio.",
  },
  {
    q: "¿Y si",
    qEm: "no califico?",
    a: "Se lo decimos con claridad y rapidez. Con su permiso, guardamos su información para un estudio futuro que pueda ser más adecuado para usted.",
  },
  {
    q: "¿Recibiré el",
    qEm: "medicamento real?",
    a: "Depende del diseño del estudio. Algunos comparan el medicamento con un placebo; en otros, todos los participantes reciben el medicamento. En su visita de evaluación le explicamos exactamente qué incluye cada protocolo, antes de que firme cualquier documento.",
  },
  {
    q: "¿Puedo",
    qEm: "retirarme?",
    a: "Cuando quiera. Sin preguntas, sin penalidades y sin afectar su atención médica. Un formulario breve, y su tratamiento habitual continúa sin interrupción.",
  },
] as const;

const T = {
  en: {
    steps: STEPS_EN,
    safety: SAFETY_EN,
    faq: FAQ_EN,
    crumb: "Home / For Patients",
    h1: <>Participation,<br /> <em>demystified.</em></>,
    lede: `Four steps, one clear timeline, no gotchas. Below is what
              actually happens from the first phone call to the day a study
              closes — plus the answers to the questions we get every week.`,
    free: "Free",
    toScreen: "To screen",
    reply: "Coordinator reply",
    s1: "§ 01 / Steps",
    s1h: <>The <em>four</em> stages.</>,
    s1tag: "From inquiry to closeout",
    s2: "§ 02 / Safety",
    s2h: <>Three <em>promises</em> on visit one.</>,
    s2tag: "IRB-monitored · GCP-trained staff",
    s3: "§ 03 / FAQ",
    s3h: <>Questions we hear <em>every week.</em></>,
    s3tag: "Plain English · no acronyms",
    ready: "◈ Ready when you are",
    ctaH: <>Start with a <em>conversation.</em></>,
    ctaBody: `About 20 minutes on the phone. No commitment, no consent forms, no
            paperwork. You leave knowing whether anything fits — and we leave
            knowing how to help.`,
    call: "Call a coordinator →",
    see: "See the studies",
  },
  es: {
    steps: STEPS_ES,
    safety: SAFETY_ES,
    faq: FAQ_ES,
    crumb: "Inicio / Para pacientes",
    h1: <>Participar,<br /> <em>sin misterios.</em></>,
    lede: `Cuatro pasos, un calendario claro y ninguna sorpresa. Aquí le
              contamos lo que realmente sucede desde la primera llamada hasta el
              día en que termina un estudio, y respondemos las preguntas que nos
              hacen cada semana.`,
    free: "Gratis",
    toScreen: "La evaluación",
    reply: "Respuesta del coordinador",
    s1: "§ 01 / Pasos",
    s1h: <>Las <em>cuatro</em> etapas.</>,
    s1tag: "De la consulta al cierre",
    s2: "§ 02 / Seguridad",
    s2h: <>Tres <em>promesas</em> desde la primera visita.</>,
    s2tag: "Supervisado por un IRB · Personal capacitado en BPC",
    s3: "§ 03 / Preguntas frecuentes",
    s3h: <>Preguntas que escuchamos <em>cada semana.</em></>,
    s3tag: "En palabras sencillas",
    ready: "◈ Cuando usted esté listo",
    ctaH: <>Empiece con una <em>conversación.</em></>,
    ctaBody: `Unos 20 minutos por teléfono, en español con el Dr. Parodi. Sin compromisos, sin formularios de
            consentimiento, sin papeleo. Usted sabrá si algún estudio es adecuado
            para usted, y nosotros sabremos cómo ayudarle.`,
    call: "Llame a un coordinador →",
    see: "Ver los estudios",
  },
};

export function PatientsView({ lang }: { lang: Lang }) {
  const t = T[lang];
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: subpageStyles }} />
      <div className="sub-shell">
        <SiteNav active="patients" lang={lang} altHref={lang === "en" ? "/es/patients" : "/patients"} />

        <header className="ph">
          <div>
            <div className="crumb">{t.crumb}</div>
            <h1>{t.h1}</h1>
          </div>
          <div className="right">
            <p>{t.lede}</p>
            <div className="ks">
              <div>
                <b>{t.free}</b>
                <span>{t.toScreen}</span>
              </div>
              <div>
                <b>24h</b>
                <span>{t.reply}</span>
              </div>
            </div>
          </div>
        </header>

        <section className="sub-section">
          <div className="sh">
            <div className="num">{t.s1}</div>
            <h2>{t.s1h}</h2>
            <div className="tag">{t.s1tag}</div>
          </div>
          <div className="steps-grid">
            {t.steps.map((s) => (
              <div className="step-card" key={s.big}>
                <div className="big">{s.big}</div>
                <div className="t">{s.t}</div>
                <h4>{s.title}</h4>
                <p>{s.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="sub-section ink">
          <div className="sh">
            <div className="num" style={{ color: "var(--color-clay-soft)" }}>
              {t.s2}
            </div>
            <h2>{t.s2h}</h2>
            <div className="tag" style={{ color: "rgba(242,237,227,0.55)" }}>
              {t.s2tag}
            </div>
          </div>
          <div className="safety-grid">
            {t.safety.map((s) => (
              <div className="safety-card" key={s.n}>
                <div className="n">{s.n}</div>
                <h4>{s.title}</h4>
                <p>{s.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="sub-section bone" id="faq">
          <div className="sh">
            <div className="num">{t.s3}</div>
            <h2>{t.s3h}</h2>
            <div className="tag">{t.s3tag}</div>
          </div>
          <div className="faq-list">
            {t.faq.map((f, i) => (
              <div className="faq-row" key={f.qEm}>
                <div className="n">{String(i + 1).padStart(2, "0")}</div>
                <h4>
                  {f.q} <em>{f.qEm}</em>
                </h4>
                <p>{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="sub-cta">
          <div className="sub-cta-blob" aria-hidden />
          <div className="eyebrow" style={{ position: "relative", zIndex: 2, marginBottom: 28 }}>
            {t.ready}
          </div>
          <h2>{t.ctaH}</h2>
          <p>{t.ctaBody}</p>
          <div className="cta-row">
            <Link className="cta-pill" href={lp(lang, "/contact")}>
              <span>{t.call}</span>
            </Link>
            <Link className="cta-ghost" href={lp(lang, "/#studies")}>
              {t.see}
            </Link>
          </div>
        </section>

        <SiteFooter lang={lang} />
      </div>
    </>
  );
}
