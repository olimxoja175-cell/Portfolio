import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectView from "@/components/ProjectView";
import ProjectCover from "@/components/ProjectCover";
import { defaultLocale, isLocale, locales } from "@/i18n/config";
import { loadContent } from "@/i18n/load";
import { loadSite } from "@/lib/site-data";

// Every project is prerendered below, and the page curtain covers the navigation,
// so this route may resolve its slug without a streaming placeholder.
export const instant = false;

export async function generateStaticParams() {
  const site = await loadSite();
  return site.projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/work/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const locale = isLocale(lang) ? lang : defaultLocale;
  const project = (await loadContent(locale)).projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: project.name,
    description: project.description,
    alternates: {
      canonical: `/${locale}/work/${slug}`,
      languages: Object.fromEntries(locales.map((l) => [l, `/${l}/work/${slug}`])),
    },
    openGraph: { title: project.name, description: project.description, url: `/${locale}/work/${slug}` },
  };
}

export default async function ProjectPage({ params }: PageProps<"/[lang]/work/[slug]">) {
  const { lang, slug } = await params;
  const { projects } = await loadContent(isLocale(lang) ? lang : defaultLocale);
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const nextIndex = (index + 1) % projects.length;
  const next = projects[nextIndex];

  return (
    <ProjectView
      project={project}
      index={index}
      next={next}
      cover={<ProjectCover project={project} index={index} sizes="100vw" priority />}
      nextCover={<ProjectCover project={next} index={nextIndex} />}
    />
  );
}
