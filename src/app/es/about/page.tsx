import type { Metadata } from "next";

import { alternates } from "@/lib/i18n";
import { AboutView } from "@/views/AboutView";

export const metadata: Metadata = {
  title: "Quiénes somos",
  description:
    "Conozca Veritas Clinical Research, un centro de investigación pulmonar dirigido por el neumólogo Dr. Franco Parodi.",
  alternates: alternates("/about", "es"),
};

export default function AboutPageEs() {
  return <AboutView lang="es" />;
}
