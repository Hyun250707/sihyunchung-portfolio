import { setRequestLocale } from "next-intl/server";
import { type Locale } from "@/i18n/routing";
import { getProfile, getProjects } from "@/lib/content";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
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

  return (
    <>
      <Hero profile={profile} />
      <About profile={profile} />
      <Projects projects={projects} locale={locale} />
      <Contact profile={profile} />
    </>
  );
}
