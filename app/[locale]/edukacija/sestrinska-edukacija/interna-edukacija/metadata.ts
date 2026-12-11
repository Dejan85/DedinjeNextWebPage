import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (locale === "en") {
    return {
      title: "In-house education for medical staff | Dedinje Institute",
      description: "Continuing education for nurses, technicians, interns and volunteers: topics, lecture areas and registration.",
    };
  }
  return {
    title: "Интерна едукација медицинског особља | Институт Дедиње",
    description:
      "Континуирана едукација медицинских сестара и техничара, приправника и волонтера — теме, области предавања и пријава.",
  };
}
