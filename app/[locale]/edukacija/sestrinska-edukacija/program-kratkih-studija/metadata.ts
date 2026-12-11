import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (locale === "en") {
    return {
      title: "Short study programme | Nursing education | Dedinje Institute",
      description: "A joint short study programme of the Faculty of Medical Sciences in Kragujevac and the Dedinje Institute for intensive care and biomedical technologies.",
    };
  }
  return {
    title: "Програм кратких студија | Едукација медицинских сестара | Институт Дедиње",
    description:
      "Заједнички програм кратких студија Факултета медицинских наука у Крагујевцу и Института Дедиње за рад у јединицама интензивног лечења и биомедицинске технологије.",
  };
}
