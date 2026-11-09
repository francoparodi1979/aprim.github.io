import type { Metadata } from "next";

import { alternates } from "@/lib/i18n";
import { PatientsView } from "@/views/PatientsView";

export const metadata: Metadata = {
  title: "For patients",
  description:
    "What it actually feels like to volunteer for a clinical trial at Veritas Clinical Research — every step from first call to closeout, plus the questions we hear every week.",
  alternates: alternates("/patients", "en"),
};

export default function PatientsPage() {
  return <PatientsView lang="en" />;
}
