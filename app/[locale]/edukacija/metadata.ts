import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (locale === "en") {
    return {
      title: "Education | Dedinje Institute",
      description: "Education at the Dedinje Institute: training, educational programmes, workshops and congresses in cardiovascular medicine.",
    };
  }
  return {
    title: "Едукација | Институт Дедиње",
    description:
      "Едукација Институт Дедиње – обука, едукативни програми, радионице и конгреси у области кардиоваскуларне медицине.",
  };
}
