import { PageBuilder, PageHeader } from "@/components/shared";
import { client } from "@/sanity/lib/client";
import { PAGE_BY_SLUG_QUERY } from "@/sanity/lib/queries";
import { localize, type Locale } from "@/sanity/lib/locale";
import { EDUCATION_CONTENT_PREVIEW } from "@/lib/education-preview";
import type { PatientPage } from "@/sanity/types";
import { DATA } from "./data";
import { DATA_EN } from "./data.en";

export { generateMetadata } from "./metadata";

export default async function NursingInternalEducationPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  let page: PatientPage | null = null;
  try {
    const raw = EDUCATION_CONTENT_PREVIEW ? null : await client.fetch<PatientPage>(
      PAGE_BY_SLUG_QUERY, { slug: "sestrinska-edukacija-interna-edukacija" },
    );
    page = raw ? localize(raw, locale as Locale) : null;
  } catch (error) {
    console.error("Education content fetch failed:", error instanceof Error ? error.message : "Unknown error");
  }
  const data = page ?? (locale === "en" ? DATA_EN : DATA);
  return (
    <>
      <PageHeader
        title={data.title}
        subtitle={data.subtitle}
        breadcrumbs={[
          { label: locale === "en" ? "Home" : "Почетна", href: "/" },
          { label: locale === "en" ? "Education" : "Едукација", href: "/edukacija" },
          { label: locale === "en" ? "Medical staff" : "Медицинско особље", href: "/edukacija/sestrinska-edukacija" },
          { label: locale === "en" ? "In-house education" : "Интерна едукација" },
        ]}
      />
      <PageBuilder blocks={data.pageBuilder} />
    </>
  );
}
