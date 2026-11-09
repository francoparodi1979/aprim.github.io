import type { Metadata } from "next";

import { alternates } from "@/lib/i18n";
import { ContactView } from "@/views/ContactView";

export const metadata: Metadata = {
  title: "Contact",
  description: "Reach the Veritas Clinical Research team in Madison Heights, Michigan.",
  alternates: alternates("/contact", "en"),
};

export default function ContactPage() {
  return <ContactView lang="en" />;
}
