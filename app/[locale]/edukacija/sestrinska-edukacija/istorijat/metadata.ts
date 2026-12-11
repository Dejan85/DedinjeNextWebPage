import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (locale === "en") {
    return {
      title: "History and international cooperation | Nursing education | Dedinje Institute",
      description: "The development of education for nurses and technicians at the Dedinje Institute: international training and mentoring from 1976 to the present day.",
    };
  }
  return {
    title: "Историјат и међународна сарадња | Едукација медицинских сестара | Институт Дедиње",
    description:
      "Развој едукације медицинских сестара и техничара Института Дедиње — међународне обуке и систем менторства од 1976. до данас.",
  };
}
