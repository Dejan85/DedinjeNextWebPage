import {
  PageHeader,
  VideoPlayer,
  ClinicCard,
  ClinicCardGrid,
  ClinicGroupCard,
  Section,
  Container,
} from "@/components/shared";
import { getTranslations } from "next-intl/server";
import { client } from "@/sanity/lib/client";
import { CLINICS_LIST_QUERY } from "@/sanity/lib/queries";
import { localize, type Locale } from "@/sanity/lib/locale";
import type { ClinicPage as ClinicPageDoc } from "@/sanity/types";
import { HUB_ENTRIES } from "./hierarchy";
import { metadata } from "./metadata";
import styles from "./page.module.css";

export { metadata };

const FALLBACK_CLINICS: { icon: string; title: string; subtitle: string; slug: string }[] = [
  { icon: "fas fa-heart-pulse", title: "Клиника за кардиохирургију", subtitle: "Оперативно лечење срчаних обољења", slug: "kardiohirurgija" },
  { icon: "fas fa-stethoscope", title: "Клиника за васкуларну хирургију", subtitle: "Лечење крвних судова", slug: "vaskularna-hirurgija" },
  { icon: "fas fa-syringe", title: "Клиника за анестезију и интензивно лечење", subtitle: "Анестезија и постоперативна нега", slug: "anesteziologija" },
  { icon: "fas fa-heartbeat", title: "Инвазивна и интервентна кардиоваскуларна дијагностика и терапија", subtitle: "Модерне дијагностичке методе", slug: "invazivna-dijagnostika" },
  { icon: "fas fa-wave-square", title: "Одељење за електрофизиологију и електростимулацију", subtitle: "Дијагностика и лечење поремећаја срчаног ритма", slug: "elektrofiziologija" },
  { icon: "fas fa-brain", title: "Неурокардиолошка лабораторија", subtitle: "Дијагностика криза свести и поремећаја аутономног нервног система", slug: "neurokardioloska-laboratorija" },
  { icon: "fas fa-heart-circle-check", title: "Центар за урођене срчане мане код одраслих (ЦУСМО)", subtitle: "Дијагностика и праћење одраслих са урођеним срчаним манама", slug: "cusmo" },
  { icon: "fas fa-heart", title: "Одељење за неинвазивну дијагностику срца", subtitle: "Ехокардиографија и структурне интервентне процедуре", slug: "neinvazivna-dijagnostika-srca" },
  { icon: "fas fa-heart-circle-check", title: "Центар за срчану слабост", subtitle: "Специјализована нега за срце", slug: "centar-srcana-slabost" },
  { icon: "fas fa-heart-circle-check", title: "Центар за структурне болести срца", subtitle: "ТАВИ, МитраКлип, ТрикВалв и друге структурне интервенције", slug: "centar-strukturne-bolesti-srca" },
  { icon: "fas fa-clipboard-check", title: "Одељење преоперативне припреме", subtitle: "Пријем, процена ризика и припрема за кардиохируршку процедуру", slug: "preoperativna-priprema" },
  { icon: "fas fa-hospital", title: "Поликлиника Института", subtitle: "Амбулантне здравствене услуге", slug: "poliklinika" },
  { icon: "fas fa-heart", title: "Клиника за кардиологију", subtitle: "Дијагностика и лечење срца", slug: "kardiologija" },
  { icon: "fas fa-x-ray", title: "Кардиоваскуларна компјутеризована дијагностика КВ КТ и КВ МР", subtitle: "Напредне технологије дијагностике", slug: "kv-dijagnostika" },
  { icon: "fas fa-laptop-medical", title: "Телемедицина", subtitle: "Здравствене услуге на даљину", slug: "telemedicina" },
  { icon: "fas fa-graduation-cap", title: "Едукација и превенција кардиоваскуларних болести", subtitle: "Превентива и здравствена едукација", slug: "edukacija-prevencija" },
  { icon: "fas fa-dumbbell", title: "Физикална медицина и рехабилитација", subtitle: "Опоравак и рехабилитација", slug: "fizikalna-medicina" },
  { icon: "fas fa-person-walking", title: "Центар за кардиоваскуларну рехабилитацију", subtitle: "Прехабилитација, рана и амбулантна рехабилитација", slug: "kardiovaskularna-rehabilitacija" },
  { icon: "fas fa-pills", title: "Аптека и медицинско снабдевање", subtitle: "Лекови и медицинска средства", slug: "apteka" },
  { icon: "fas fa-flask", title: "Лабораторијска дијагностика", subtitle: "Лабораторијске анализе", slug: "laboratorija" },
  { icon: "fas fa-droplet", title: "Болничка банка крви - трансфузија", subtitle: "Трансфузиона медицина", slug: "transfuzija" },
];

export default async function KlinikePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations("KlinikePage");
  let clinics: Pick<ClinicPageDoc, "title" | "subtitle" | "introIcon" | "slug">[] = [];

  try {
    const raw = await client.fetch(CLINICS_LIST_QUERY);
    clinics = raw ? localize(raw, locale as Locale) : [];
  } catch (error) {
    console.error("⚠️ Sanity fetch failed:", error);
  }

  const clinicCards = clinics.length > 0
    ? clinics.map((c) => ({ icon: c.introIcon ?? "fas fa-heart", title: c.title, subtitle: c.subtitle, slug: c.slug.current }))
    : FALLBACK_CLINICS;
  const bySlug = new Map(clinicCards.map((c) => [c.slug, c]));
  const loc = locale === "en" ? "en" : "sr";

  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: t("breadcrumbHome"), href: "/" }, { label: t("breadcrumbClinics") }]}
        title={t("title")}
        subtitle={t("subtitle")}
      />

      {/* About */}
      <Section padding="medium" background="white">
        <Container>
          <div className={styles.aboutGrid}>
            <div className={styles.aboutContent}>
              <div className={styles.aboutBadge}>
                <i className="fas fa-hospital" aria-hidden />
                <span>{t("aboutBadge")}</span>
              </div>
              <h2 className={styles.aboutHeading}>
                {t("aboutHeading")}
              </h2>
              <p className={styles.aboutLead}>
                {t("aboutLead")}
              </p>
              <p className={styles.aboutBody}>
                {t("aboutBody")}
              </p>
            </div>
            <div className={styles.aboutVideo}>
              <VideoPlayer
                videoSrc="/videos/klinike-video.mp4"
                overlayText={t("videoOverlay")}
                caption={t("videoCaption")}
              />
            </div>
          </div>
        </Container>
      </Section>

      {/* Clinics Grid */}
      <Section padding="medium" background="gray">
        <Container>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionIconWrap}>
              <i className="fas fa-hospital-user" aria-hidden />
            </span>
            <div>
              <h2>{t("allTitle")}</h2>
              <p>
                {t("allSubtitle")}
              </p>
            </div>
          </div>

          <ClinicCardGrid>
            {HUB_ENTRIES.map((entry) => {
              if (entry.kind === "single") {
                const clinic = bySlug.get(entry.slug);
                if (!clinic) return null;
                return (
                  <ClinicCard
                    key={clinic.slug}
                    icon={clinic.icon}
                    title={clinic.title}
                    subtitle={clinic.subtitle}
                    href={`/klinike/${clinic.slug}`}
                  />
                );
              }
              const parent = entry.slug ? bySlug.get(entry.slug) : undefined;
              const title = parent?.title ?? entry.title?.[loc];
              const items = entry.children.flatMap((slug) => {
                const child = bySlug.get(slug);
                return child
                  ? [{ title: child.title, href: `/klinike/${child.slug}`, icon: child.icon }]
                  : [];
              });
              if (!title || items.length === 0) return null;
              return (
                <ClinicGroupCard
                  key={entry.slug ?? title}
                  icon={entry.icon}
                  title={title}
                  subtitle={parent?.subtitle}
                  href={parent ? `/klinike/${parent.slug}` : undefined}
                  items={items}
                />
              );
            })}
          </ClinicCardGrid>
        </Container>
      </Section>
    </>
  );
}
