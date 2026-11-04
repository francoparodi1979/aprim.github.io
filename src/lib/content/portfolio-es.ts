/**
 * Spanish display text for the trial portfolio. Kept separate from
 * portfolio.ts on purpose: scripts/sync-trial-status.mjs edits that file by
 * regex, and statuses must stay single-sourced there. Titles are keyed by
 * trialId() (the NCT number). A trial missing here shows its English title.
 */
import type { Trial, TrialStatus } from "./portfolio";

export const STATUS_LABEL_ES: Record<TrialStatus, string> = {
  recruiting: "Reclutando",
  upcoming: "Aún no recluta",
  active: "Activo · no recluta",
  paused: "En pausa",
  completed: "Finalizado",
  terminated: "Terminado",
};

export const TITLE_ES: Record<string, string> = {
  NCT07190209: "Lunsekimig frente a placebo en EPOC eosinofílica no controlada adecuadamente",
  NCT07868419: "Nalbufina de liberación prolongada para la tos crónica en la fibrosis pulmonar idiopática (OCEAN-2)",
  NCT07780643: "Felcorekibart (GSK5784283) como tratamiento adicional en asma no controlada (PERSIST ASTHMA-1)",
  NCT07793409: "Extensión a largo plazo de lunsekimig, con retiro de corticosteroides inhalados, en EPOC",
  NCT07547436: "SAR445399 en adultos con bronquiectasias no debidas a fibrosis quística",
  NCT06748053: "Estudio de búsqueda de dosis de un anticuerpo anti-TSLP (GSK5784283) en asma no controlada",
  NCT05748600: "Dexpramipexol en adolescentes y adultos con asma eosinofílica",
  NCT06208306: "Seguridad y tolerabilidad a largo plazo de itepekimab en EPOC",
  NCT03953300: "Estudio de remodelación de la vía aérea con benralizumab en asma eosinofílica grave",
  NCT06372496: "FF/UMEC/VI frente a tratamiento habitual con ICS-LABA no Ellipta en asma no controlada",
  NCT04718389: "Depemokimab (GSK3511294) frente a mepolizumab o benralizumab en asma eosinofílica grave",
  NCT04701983: "Eficacia, seguridad y tolerabilidad de itepekimab (SAR440340/REGN3500) en EPOC",
  NCT05326412: "Estudio del mecanismo de itepekimab sobre la inflamación de la vía aérea en EPOC",
  NCT06335303: "BI 1819479 para mejorar la función pulmonar en la fibrosis pulmonar idiopática (FPI)",
  NCT06280391: "Itepekimab (anticuerpo anti-IL-33) como prueba de concepto en bronquiectasias no debidas a fibrosis quística",
  NCT05813288: "Dexpramipexol en adolescentes y adultos con asma eosinofílica grave (EXHALE-3)",
  NCT06360094: "BI 1839100 para la tos en la fibrosis pulmonar idiopática o progresiva",
};

const CONDITION_ES: Record<string, string> = {
  COPD: "EPOC",
  IPF: "FPI",
  Asthma: "Asma",
  Bronchiectasis: "Bronquiectasias",
  "IPF / PPF": "FPI / FPP",
};

export function titleEs(t: Trial): string {
  return (t.nct && TITLE_ES[t.nct]) || t.title;
}

export function conditionEs(condition: string): string {
  return CONDITION_ES[condition] ?? condition;
}

/** "Phase III" → "Fase III", "Phase 3" → "Fase 3". */
export function phaseEs(phase: string): string {
  return phase.replace(/^Phase/, "Fase");
}

const WORDS_ES = [
  "Cero", "Uno", "Dos", "Tres", "Cuatro", "Cinco", "Seis", "Siete", "Ocho", "Nueve", "Diez",
  "Once", "Doce", "Trece", "Catorce", "Quince", "Dieciséis", "Diecisiete",
  "Dieciocho", "Diecinueve", "Veinte",
];

/** Spanish count word; falls back to digits past twenty. */
export function countWordEs(n: number): string {
  return WORDS_ES[n] ?? String(n);
}
