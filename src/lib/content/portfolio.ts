/**
 * Veritas Clinical Research trial portfolio — the single source of truth for
 * the home-page grid, the sponsors table, and every trial count on the site.
 * `PORTFOLIO` is sorted at load time by how actionable each trial is for a
 * visitor (recruiting, upcoming, active, paused, completed, terminated), so entries in
 * `TRIALS` can sit in any order and a status change re-sorts automatically.
 *
 * Statuses are kept in sync with ClinicalTrials.gov by
 * scripts/sync-trial-status.mjs (daily GitHub Action). It only moves a trial
 * forward (recruiting → active → completed/terminated); setting a trial to
 * "recruiting" is always a manual decision, because it means Veritas itself
 * is enrolling. Keep each `status:` on its own line so the script can edit it.
 *
 * Trials not yet registered carry a sponsor `protocol` number and no `nct`;
 * add the NCT once assigned. Every trial now has an on-site detail page
 * (src/content/studies/*.mdx) linked via `href`; the page links out to the
 * ClinicalTrials.gov record. New trials need both a PORTFOLIO entry and an MDX
 * page so every card shows "Details →".
 */
export type TrialStatus = "recruiting" | "upcoming" | "active" | "paused" | "completed" | "terminated";

export interface Trial {
  /** ClinicalTrials.gov ID. Omit until the sponsor registers the study. */
  nct?: string;
  /** Sponsor protocol number, shown in place of the NCT while it is pending. */
  protocol?: string;
  title: string;
  phase: string;
  condition: string;
  status: TrialStatus;
  /** Internal study page for trials that accept referrals; external NCT link otherwise. */
  href?: string;
}

export const STATUS_LABEL: Record<TrialStatus, string> = {
  recruiting: "Recruiting",
  upcoming: "Not yet recruiting",
  active: "Active · not recruiting",
  paused: "Paused by sponsor",
  completed: "Completed",
  terminated: "Terminated",
};

/** Card/row identifier: the NCT when registered, otherwise the protocol number. */
export function trialId(t: Trial): string {
  return t.nct ?? t.protocol ?? t.title;
}

const TRIALS: Trial[] = [
  {
    nct: "NCT07190209",
    title: "Lunsekimig vs. placebo in inadequately controlled eosinophilic COPD",
    phase: "Phase III",
    condition: "COPD",
    status: "recruiting",
    href: "/studies/copd-lunsekimig-301",
  },
  {
    nct: "NCT07868419",
    protocol: "NAL03-302",
    title: "Nalbuphine ER for chronic cough in idiopathic pulmonary fibrosis (OCEAN-2)",
    phase: "Phase III",
    condition: "IPF",
    status: "recruiting",
    href: "/studies/ipf-nalbuphine-ocean-2",
  },
  {
    nct: "NCT07780643",
    protocol: "300742",
    title: "Felcorekibart (GSK5784283) as add-on therapy in uncontrolled asthma (PERSIST ASTHMA-1)",
    phase: "Phase III",
    condition: "Asthma",
    status: "upcoming",
    href: "/studies/asthma-felcorekibart-persist-asthma-1",
  },
  {
    nct: "NCT07793409",
    protocol: "LTS18211",
    title: "Long-term extension of lunsekimig, including inhaled corticosteroid withdrawal, in COPD",
    phase: "Phase III",
    condition: "COPD",
    status: "active",
    href: "/studies/copd-lunsekimig-lts18211",
  },
  {
    nct: "NCT07547436",
    protocol: "PDY19372",
    title: "SAR445399 in adults with non-cystic-fibrosis bronchiectasis",
    phase: "Phase II",
    condition: "Bronchiectasis",
    status: "paused",
    href: "/studies/bronchiectasis-sar445399-pdy19372",
  },
  {
    nct: "NCT06748053",
    title: "Dose-finding study of an anti-TSLP antibody (GSK5784283) in uncontrolled asthma",
    phase: "Phase II",
    condition: "Asthma",
    status: "active",
    href: "/studies/asthma-gsk5784283-201",
  },
  {
    nct: "NCT05748600",
    title: "Dexpramipexole in adolescents and adults with eosinophilic asthma",
    phase: "Phase III",
    condition: "Asthma",
    status: "active",
    href: "/studies/asthma-dexpramipexole-exhale-4",
  },
  {
    nct: "NCT06208306",
    title: "Long-term safety and tolerability of itepekimab in COPD",
    phase: "Phase III",
    condition: "COPD",
    status: "completed",
    href: "/studies/copd-itepekimab-aerify-4",
  },
  {
    nct: "NCT03953300",
    title: "Benralizumab airway remodeling study in severe eosinophilic asthma",
    phase: "Phase IV",
    condition: "Asthma",
    status: "completed",
    href: "/studies/asthma-benralizumab-chinook",
  },
  {
    nct: "NCT06372496",
    title: "FF/UMEC/VI vs. non-Ellipta usual-care ICS-LABA in uncontrolled asthma",
    phase: "Phase IV",
    condition: "Asthma",
    status: "active",
    href: "/studies/asthma-ff-umec-vi-perform",
  },
  {
    nct: "NCT04718389",
    title: "Depemokimab (GSK3511294) vs. mepolizumab or benralizumab in severe eosinophilic asthma",
    phase: "Phase III",
    condition: "Asthma",
    status: "completed",
    href: "/studies/asthma-depemokimab-nimble",
  },
  {
    nct: "NCT04701983",
    title: "Efficacy, safety, and tolerability of itepekimab (SAR440340/REGN3500) in COPD",
    phase: "Phase III",
    condition: "COPD",
    status: "completed",
    href: "/studies/copd-itepekimab-aerify-1",
  },
  {
    nct: "NCT05326412",
    title: "Mechanistic study of itepekimab on airway inflammation in COPD",
    phase: "Phase II",
    condition: "COPD",
    status: "completed",
    href: "/studies/copd-itepekimab-aerify-3",
  },
  {
    nct: "NCT06335303",
    title: "BI 1819479 for improvement of lung function in idiopathic pulmonary fibrosis (IPF)",
    phase: "Phase II",
    condition: "IPF",
    status: "completed",
    href: "/studies/ipf-bi-1819479",
  },
  {
    nct: "NCT06280391",
    title: "Itepekimab (anti-IL-33 mAb) proof-of-concept in non-cystic-fibrosis bronchiectasis",
    phase: "Phase II",
    condition: "Bronchiectasis",
    status: "completed",
    href: "/studies/bronchiectasis-itepekimab-act18018",
  },
  {
    nct: "NCT05813288",
    title: "Dexpramipexole in adolescents and adults with severe eosinophilic asthma (EXHALE-3)",
    phase: "Phase III",
    condition: "Asthma",
    status: "terminated",
    href: "/studies/asthma-dexpramipexole-exhale-3",
  },
  {
    nct: "NCT06360094",
    title: "BI 1839100 for cough in idiopathic or progressive pulmonary fibrosis",
    phase: "Phase II",
    condition: "IPF / PPF",
    status: "terminated",
    href: "/studies/ipf-bi-1839100-cough",
  },
];

const STATUS_ORDER: Record<TrialStatus, number> = {
  recruiting: 0,
  upcoming: 1,
  active: 2,
  paused: 3,
  completed: 4,
  terminated: 5,
};

/** All trials, most actionable first (stable within a status). */
export const PORTFOLIO: Trial[] = [...TRIALS].sort(
  (a, b) => STATUS_ORDER[a.status] - STATUS_ORDER[b.status],
);

export const TRIAL_COUNT = PORTFOLIO.length;
export const RECRUITING_COUNT = PORTFOLIO.filter((t) => t.status === "recruiting").length;

const WORDS = [
  "Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten",
  "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen",
  "Eighteen", "Nineteen", "Twenty",
];

/** "Fourteen" for 14; falls back to digits past twenty. */
export function countWord(n: number): string {
  return WORDS[n] ?? String(n);
}
