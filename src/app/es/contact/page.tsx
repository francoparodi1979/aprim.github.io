import type { Metadata } from "next";

import { alternates } from "@/lib/i18n";
import { ContactView } from "@/views/ContactView";

export const metadata: Metadata = {
  title: "Contacto",
  description: "Comuníquese con el equipo de Veritas Clinical Research en Madison Heights, Michigan.",
  alternates: alternates("/contact", "es"),
};

export default function ContactPageEs() {
  return <ContactView lang="es" />;
}
