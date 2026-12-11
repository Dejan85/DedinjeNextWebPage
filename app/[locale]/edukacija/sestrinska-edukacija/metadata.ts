import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (locale === "en") {
    return {
      title: "Medical staff | Education | Dedinje Institute",
      description: "History, in-house education, CPR training, internships and the short study programme for nurses and technicians at the Dedinje Institute.",
    };
  }
  return {
    title: "Медицинско особље | Едукација | Институт Дедиње",
    description:
      "Историјат, интерна едукација, курс КПР, приправнички стаж и програм кратких студија за медицинске сестре и техничаре Института Дедиње.",
  };
}
