import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (locale === "en") {
    return {
      title: "Internship | Nursing education | Dedinje Institute",
      description: "Internships for nurses and technicians at the Dedinje Institute: applications, required documents and cooperation with secondary medical schools.",
    };
  }
  return {
    title: "Приправнички стаж | Едукација медицинских сестара | Институт Дедиње",
    description:
      "Стажирање медицинских сестара и техничара у ИКВБ Дедиње — пријава, потребна документација и сарадња са средњим медицинским школама.",
  };
}
