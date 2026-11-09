import type { Metadata } from "next";

import { alternates } from "@/lib/i18n";
import { HomeView } from "@/views/HomeView";

export const metadata: Metadata = { alternates: alternates("/", "en") };

export default function HomePage() {
  return <HomeView lang="en" />;
}
