import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (locale === "en") {
    return {
      title: "CPR course | Nursing education | Dedinje Institute",
      description: "Applying standards in adult cardiopulmonary resuscitation: course objectives, programme and organisation for nurses and technicians.",
    };
  }
  return {
    title: "Курс КПР | Едукација медицинских сестара | Институт Дедиње",
    description:
      "Примена стандарда у кардиопулмоналној реанимацији одраслих особа — циљеви, програм и организација курса за медицинске сестре и техничаре.",
  };
}
