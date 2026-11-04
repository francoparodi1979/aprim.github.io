import type { Metadata } from "next";

import { alternates } from "@/lib/i18n";
import { HomeView } from "@/views/HomeView";

export const metadata: Metadata = { alternates: alternates("/", "es") };

export default function HomePageEs() {
  return <HomeView lang="es" />;
}
