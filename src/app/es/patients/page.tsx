import type { Metadata } from "next";

import { alternates } from "@/lib/i18n";
import { PatientsView } from "@/views/PatientsView";

export const metadata: Metadata = {
  title: "Para pacientes",
  description:
    "Cómo es ser voluntario en un estudio clínico en Veritas Clinical Research: cada paso desde la primera llamada hasta el cierre, y las preguntas que escuchamos cada semana.",
  alternates: alternates("/patients", "es"),
};

export default function PatientsPageEs() {
  return <PatientsView lang="es" />;
}
