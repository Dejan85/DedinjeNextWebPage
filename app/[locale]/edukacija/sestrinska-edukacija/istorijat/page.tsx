import { EDUCATION_CONTENT_PREVIEW } from "@/lib/education-preview";
import { PageBuilder, PageHeader } from "@/components/shared";
import { client } from "@/sanity/lib/client";
import { PAGE_BY_SLUG_QUERY } from "@/sanity/lib/queries";
import { localize, type Locale } from "@/sanity/lib/locale";
import type { PatientPage } from "@/sanity/types";
import { generateMetadata } from "./metadata";
import { DATA } from "./data";
import { DATA_EN } from "./data.en";

export { generateMetadata };

const SLUG = "sestrinska-edukacija-istorijat";

export default async function IstorijatSestrinskeEdukacijePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  let page: PatientPage | null = null;

  try {
    const raw = EDUCATION_CONTENT_PREVIEW ? null : await client.fetch<PatientPage>(PAGE_BY_SLUG_QUERY, { slug: SLUG });
    page = raw ? localize(raw, locale as Locale) : null;
  } catch (error) {
    console.error("Education content fetch failed:", error instanceof Error ? error.message : "Unknown error");
  }

  const data = page ?? (locale === "en" ? DATA_EN : DATA);

  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: locale === "en" ? "Home" : "Почетна", href: "/" },
          { label: locale === "en" ? "Education" : "Едукација", href: "/edukacija" },
          { label: locale === "en" ? "Medical staff" : "Медицинско особље", href: "/edukacija/sestrinska-edukacija" },
          { label: locale === "en" ? "History and international cooperation" : "Историјат и међународна сарадња" },
        ]}
        title={data.title}
        subtitle={data.subtitle}
      />
      <PageBuilder blocks={data.pageBuilder} />
    </>
  );
}
