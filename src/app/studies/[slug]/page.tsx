import type { Metadata } from "next";

import { alternates } from "@/lib/i18n";
import { getAllStudies, getStudyBySlug } from "@/lib/content/studies";
import { StudyView } from "@/views/StudyView";

export const dynamicParams = false;

export async function generateStaticParams() {
  const studies = await getAllStudies();
  return studies.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = await getStudyBySlug(slug);
  if (!study) return { title: "Study not found" };
  return {
    title: study.title,
    description: study.shortSummary,
    alternates: alternates(`/studies/${slug}`, "en"),
  };
}

export default async function StudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <StudyView slug={slug} lang="en" />;
}
