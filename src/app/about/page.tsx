import type { Metadata } from "next";

import { alternates } from "@/lib/i18n";
import { AboutView } from "@/views/AboutView";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Veritas Clinical Research, a small, physician-led pulmonary research site led by Dr. Franco Parodi.",
  alternates: alternates("/about", "en"),
};

export default function AboutPage() {
  return <AboutView lang="en" />;
}
