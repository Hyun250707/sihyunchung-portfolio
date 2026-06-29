import { setRequestLocale } from "next-intl/server";
import { type Locale } from "@/i18n/routing";
import { getProfile, getProjects, getExperiences } from "@/lib/content";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { ExperienceSection } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { Contact } from "@/components/Contact";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  const locale = localeParam as Locale;

  setRequestLocale(locale);

  const profile = getProfile(locale);
  const projects = getProjects().filter((project) => project.featured);
  const experiences = getExperiences();

  return (
    <>
      <Hero profile={profile} />
      <About profile={profile} />
      <ExperienceSection experiences={experiences} locale={locale} />
      <Projects projects={projects} locale={locale} />
      <Contact profile={profile} />
    </>
  );
}
