"use client";

import { useCallback, useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { transliterate } from "@/lib/transliteration/cyrillicToLatin";
import { Link, usePathname } from "@/i18n/navigation";
import {
  Container,
  Image,
  PageHeader,
  Section,
} from "@/components/shared";
import styles from "./ClinicPageTemplate.module.css";

export interface ClinicArea {
  icon: string;
  title: string;
  desc: string;
}

export interface ClinicStaffMember {
  name: string;
  role?: string;
}

export interface ClinicStaffGroup {
  heading?: string;
  names?: string[];
  members?: ClinicStaffMember[];
}

export interface ClinicStat {
  value: string;
  label: string;
  icon?: string;
}

export interface ClinicHighlight {
  icon?: string;
  text: string;
}

export interface ProcedureDetail {
  title: string;
  desc: string;
  image?: string;
  photos?: { src: string; caption?: string }[];
}

// Lista procedura / novih tehnologija. Sa `popup: true` svaka stavka sa opisom je
// dugme koje otvara prozor sa opisom; inače se opisi prikazuju direktno na stranici.
export interface ProceduresListData {
  title: string;
  items: string[];
  detailedItems?: ProcedureDetail[];
  popup?: boolean;
}

export interface ClinicPageData {
  breadcrumbLabel: string;
  title: string;
  subtitle: string;
  introIcon: string;
  introTitle: string;
  introText: string;
  introParagraphs?: string[];
  organizationalStructure?: string;
  areas: ClinicArea[];
  areasTitle?: string;
  areasSubtitle?: string;
  areasIcon?: string;
  extraBanner?: { value: string; label: string; desc: string };
  stats?: ClinicStat[];
  highlights?: ClinicHighlight[];
  proceduresList?: ProceduresListData;
  technologies?: ProceduresListData;
  staffList?: { title: string; groups: ClinicStaffGroup[] };
  sections?: { icon?: string; title: string; paragraphs: string[]; image?: string; images?: string[] }[];
  patientInstructions?: { title: string; paragraphs: string[] };
}

// Opis procedure: redovi koji počinju sa "• " prikazuju se kao lista, redovi sa "## " kao
// podnaslov, redovi oblika "![potpis](/putanja/slika.jpg)" kao slika sa potpisom, ostali kao pasus.
export function ProcedureDesc({ text }: { text: string }) {
  const blocks: { kind: "p" | "ul" | "h" | "img"; lines: string[] }[] = [];
  const isImg = (b?: { kind: string }) => b?.kind === "img";
  for (const line of text.split("\n").filter(Boolean)) {
    const last = blocks[blocks.length - 1];
    const img = /^!\[(.*)\]\((.+)\)$/.exec(line);
    if (img) {
      blocks.push({ kind: "img", lines: [img[1], img[2]] });
    } else if (line.startsWith("• ")) {
      if (last?.kind === "ul") last.lines.push(line.slice(2));
      else blocks.push({ kind: "ul", lines: [line.slice(2)] });
    } else if (line.startsWith("## ")) {
      blocks.push({ kind: "h", lines: [line.slice(3)] });
    } else {
      blocks.push({ kind: "p", lines: [line] });
    }
  }
  // uzastopne slike idu jedna do druge u red
  const groups: (typeof blocks)[] = [];
  for (const b of blocks) {
    const last = groups[groups.length - 1];
    if (isImg(b) && isImg(last?.[0])) last.push(b);
    else groups.push([b]);
  }
  const renderBlock = (b: (typeof blocks)[number], i: number) =>
        b.kind === "img" ? (
          <figure key={i} className={styles.figure}>
            <Image
              src={b.lines[1]}
              alt={b.lines[0]}
              width={1200}
              height={800}
              sizes="(max-width: 768px) 100vw, 900px"
              className={styles.photo}
            />
            {b.lines[0] && <figcaption>{b.lines[0]}</figcaption>}
          </figure>
        ) : b.kind === "ul" ? (
          <ul key={i} className={styles.procedureBullets}>
            {b.lines.map((l, li) => (
              <li key={li}>{l}</li>
            ))}
          </ul>
        ) : b.kind === "h" ? (
          <h5 key={i} className={styles.procedureSubheading}>
            {b.lines[0]}
          </h5>
        ) : (
          <p key={i}>{b.lines[0]}</p>
        );
  return (
    <>
      {groups.map((g, gi) =>
        g.length > 1 ? (
          <div key={gi} className={styles.photoRow}>
            {g.map((b, i) => renderBlock(b, i))}
          </div>
        ) : (
          renderBlock(g[0], gi)
        ),
      )}
    </>
  );
}

// Na stranicama klinika prikazuje se samo rukovodstvo (upravnik/načelnik) i glavna sestra/tehničar —
// ne ceo tim. Prepoznavanje je po ključnim rečima u imenu/ulozi (podaci nemaju eksplicitnu oznaku).
const HEAD_RE =
  /управник|начелник|руководилац|одговорни\s+техничар|главн[аи]\s+\S+|\b(head|chief|director|manager)\b/i;
const NOT_HEAD_RE = /заменик|операционог|минимално|шеф\s|deputy|operating|minimally/i;
const isHead = (text: string) => HEAD_RE.test(text) && !NOT_HEAD_RE.test(text);

function getLeadership(groups: ClinicStaffGroup[]): ClinicStaffMember[] {
  const out: ClinicStaffMember[] = [];
  for (const g of groups) {
    const headingHead = !!g.heading && g.heading.length < 40 && HEAD_RE.test(g.heading);
    for (const m of g.members ?? []) {
      if (isHead(`${m.name} ${m.role ?? ""}`)) out.push(m);
    }
    for (const n of g.names ?? []) {
      if (isHead(n) || (headingHead && !NOT_HEAD_RE.test(n))) {
        // "Име — uloga" / "Име, uloga" → ime + uloga
        const m = /^(.+?)\s+[—–]\s+(.+)$/.exec(n) ?? /^(.+?),\s+(.+)$/.exec(n);
        out.push(m ? { name: m[1], role: m[2] } : { name: n, role: headingHead ? g.heading : undefined });
      }
    }
  }
  return out;
}

const isNurse = (text: string) => /сестр|техничар|nurse|technician/i.test(text);

const TOGGLE_SECTION_RE = /^(Нове технологије|Будући правци|New technolog|Future)/i;
const TEAM_SECTION_RE = /^(Тим|Team)$/i;

function ProcedureMedia({ item }: { item: ProcedureDetail }) {
  return (
    <>
      {item.photos && item.photos.length > 0 && (
        <div className={styles.photoRow}>
          {item.photos.map((photo, pIdx) => (
            <figure key={pIdx} className={styles.figure}>
              <Image
                src={photo.src}
                alt={photo.caption || item.title}
                width={1200}
                height={800}
                sizes="(max-width: 768px) 100vw, 900px"
                className={styles.photo}
              />
              {photo.caption && <figcaption>{photo.caption}</figcaption>}
            </figure>
          ))}
        </div>
      )}
      {item.image && (
        <Image
          src={item.image}
          alt={item.title}
          width={1200}
          height={800}
          sizes="(max-width: 768px) 100vw, 900px"
          className={styles.photo}
        />
      )}
    </>
  );
}

function ProcedureModal({ item, onClose }: { item: ProcedureDetail; onClose: () => void }) {
  const t = useTranslations("ClinicPage");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <div className={styles.modalBackdrop} onClick={onClose}>
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-label={item.title}
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className={styles.modalClose} onClick={onClose} aria-label={t("close")}>
          <i className="fas fa-xmark" aria-hidden />
        </button>
        <h4>{item.title}</h4>
        <ProcedureDesc text={item.desc} />
        <ProcedureMedia item={item} />
      </div>
    </div>
  );
}

// Podrazumevani šablon: stavke sa opisom (`detailedItems`) otvaraju popup sa kratkim
// tekstom i slikama. Inline prikaz samo ako je eksplicitno `popup: false`.
// `exclude` — naslovi koji se već otvaraju sa kartica oblasti (areas), pa se ovde ne ponavljaju.
function ProceduresBlock({ list, exclude }: { list: ProceduresListData; exclude?: Set<string> }) {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const closeModal = useCallback(() => setOpenIdx(null), []);
  const all = list.detailedItems && list.detailedItems.length > 0 ? list.detailedItems : null;
  const detailed = all && exclude ? all.filter((d) => !exclude.has(d.title)) : all;
  const open = detailed && openIdx !== null ? detailed[openIdx] : null;
  if (all && detailed?.length === 0) return null;

  return (
    <div className={styles.proceduresBlock}>
      <h3>{list.title}</h3>
      {detailed && list.popup !== false ? (
        <ul className={styles.procedureButtons}>
          {detailed.map((item, idx) => (
            <li key={idx}>
              <button type="button" onClick={() => setOpenIdx(idx)} aria-haspopup="dialog">
                <span>{item.title}</span>
                <i className="fas fa-circle-info" aria-hidden />
              </button>
            </li>
          ))}
        </ul>
      ) : detailed ? (
        <div className={styles.procedureDetails}>
          {detailed.map((item, idx) => (
            <div key={idx} className={styles.procedureDetail}>
              <h4>{item.title}</h4>
              <ProcedureDesc text={item.desc} />
              <ProcedureMedia item={item} />
            </div>
          ))}
        </div>
      ) : (
        <ul className={styles.proceduresList}>
          {list.items.map((item, idx) => (
            <li key={idx}>
              <i className="fas fa-check" aria-hidden />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}

      {open && <ProcedureModal item={open} onClose={closeModal} />}
    </div>
  );
}

export function ClinicPageTemplate({ data }: { data: ClinicPageData }) {
  const t = useTranslations("ClinicPage");
  const locale = useLocale();
  // imena lekara nisu lokalizovana u Sanity-ju — na /en idu u latinici
  const personName = (n: string) => (locale === "en" ? transliterate(n) : n);
  const pathname = usePathname();
  const slug = pathname.split("/").filter(Boolean).pop();
  const instructionsHref = `/za-pacijente/uputstva${slug ? `#${slug}` : ""}`;

  // Kartica oblasti čiji se naslov poklapa sa naslovom opisa procedure otvara popup sa tim opisom.
  const [areaModal, setAreaModal] = useState<ProcedureDetail | null>(null);
  const closeAreaModal = useCallback(() => setAreaModal(null), []);
  const detailByTitle = new Map(
    [...(data.proceduresList?.detailedItems ?? []), ...(data.technologies?.detailedItems ?? [])].map((d) => [d.title, d]),
  );
  const linkedTitles = new Set(data.areas.map((a) => a.title).filter((title) => detailByTitle.has(title)));
  const leadership = data.staffList ? getLeadership(data.staffList.groups) : [];
  const visibleSections = (data.sections ?? []).filter((s) => !TEAM_SECTION_RE.test(s.title.trim()));
  const regularSections = visibleSections.filter((s) => !TOGGLE_SECTION_RE.test(s.title.trim()));
  const toggleSections = visibleSections.filter((s) => TOGGLE_SECTION_RE.test(s.title.trim()));
  const renderSectionBody = (section: NonNullable<ClinicPageData["sections"]>[number]) => (
    <>
      {section.paragraphs.map((para, pIdx) => (
        <ProcedureDesc key={pIdx} text={para} />
      ))}
      {(() => {
        const photos = section.images?.length ? section.images : section.image ? [section.image] : [];
        return photos.length > 0 ? (
          <div className={styles.gallery}>
            {photos.map((src, pIdx) => (
              <Image
                key={pIdx}
                src={src}
                alt={section.title}
                width={900}
                height={720}
                sizes="(max-width: 768px) 100vw, 480px"
                className={styles.galleryPhoto}
              />
            ))}
          </div>
        ) : null;
      })()}
    </>
  );

  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: t("home"), href: "/" },
          { label: t("clinics"), href: "/klinike" },
          { label: data.breadcrumbLabel },
        ]}
        title={data.title}
        subtitle={data.subtitle}
      />

      <Section padding="medium" background="white">
        <Container>
          <div className={styles.intro}>
            <div className={styles.introIcon}>
              <i className={data.introIcon} aria-hidden />
            </div>
            <div className={styles.introContent}>
              <h2>{data.introTitle}</h2>
              <p>{data.introText}</p>
              {data.introParagraphs?.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
              {data.organizationalStructure && (
                <>
                  <h3 className={styles.subheading}>{t("orgStructure")}</h3>
                  <p>{data.organizationalStructure}</p>
                </>
              )}
            </div>
          </div>

          {(leadership.length > 0 || data.patientInstructions) && (
            <div className={styles.infoBoxes}>
              {leadership.map((member, idx) => {
                const nurse = isNurse(`${member.name} ${member.role ?? ""}`);
                return (
                  <div key={idx} className={styles.infoBox}>
                    <div className={styles.infoBoxIcon}>
                      <i className={nurse ? "fas fa-user-nurse" : "fas fa-user-tie"} aria-hidden />
                    </div>
                    <div>
                      <span className={styles.infoBoxLabel}>
                        {member.role ?? (nurse ? t("headNurse") : t("leadership"))}
                      </span>
                      <strong>{personName(member.name)}</strong>
                    </div>
                  </div>
                );
              })}
              {data.patientInstructions && (
                <Link href={instructionsHref} className={`${styles.infoBox} ${styles.infoBoxLink}`}>
                  <div className={styles.infoBoxIcon}>
                    <i className="fas fa-file-medical" aria-hidden />
                  </div>
                  <div>
                    <span className={styles.infoBoxLabel}>{t("patientInfo")}</span>
                    <strong>{t("allInstructions")}</strong>
                  </div>
                  <i className={`fas fa-arrow-right ${styles.infoBoxArrow}`} aria-hidden />
                </Link>
              )}
            </div>
          )}

          {data.stats && data.stats.length > 0 && (
            <div className={styles.statsGrid}>
              {data.stats.map((stat, idx) => (
                <div key={idx} className={styles.statCard}>
                  <div className={styles.statIcon}>
                    <i className={stat.icon} aria-hidden />
                  </div>
                  <div className={styles.statValue}>{stat.value}</div>
                  <div className={styles.statLabel}>{stat.label}</div>
                </div>
              ))}
            </div>
          )}

          {data.extraBanner && (
            <div className={styles.banner}>
              <div className={styles.bannerValue}>{data.extraBanner.value}</div>
              <div>
                <strong>{data.extraBanner.label}</strong>
                <p>{data.extraBanner.desc}</p>
              </div>
            </div>
          )}

          {data.proceduresList && <ProceduresBlock list={data.proceduresList} exclude={linkedTitles} />}
          {data.technologies && <ProceduresBlock list={data.technologies} exclude={linkedTitles} />}
        </Container>
      </Section>

      {data.highlights && data.highlights.length > 0 && (
        <section className={styles.highlightSection}>
          <Container>
            <div className={styles.highlightHeader}>
              <div className={styles.highlightHeaderIcon}>
                <i className="fas fa-trophy" aria-hidden />
              </div>
              <h2>{t("results")}</h2>
            </div>
            <div className={styles.highlightGrid}>
              {data.highlights.map((item, idx) => (
                <div key={idx} className={styles.highlightCard}>
                  <span className={styles.highlightCardIcon}>
                    <i className={item.icon} aria-hidden />
                  </span>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>
          </Container>
        </section>
      )}

      {data.areas.length > 0 && (
      <Section padding="medium" background="gray">
        <Container>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionIconWrap}>
              <i className={data.areasIcon || "fas fa-crosshairs"} aria-hidden />
            </span>
            <div>
              <h2>{data.areasTitle || t("areasTitle")}</h2>
              <p>{data.areasSubtitle || t("areasSubtitle")}</p>
            </div>
          </div>

          <div className={styles.areasGrid}>
            {data.areas.map((item, idx) => {
              const detail = detailByTitle.get(item.title);
              const content = (
                <>
                  <div className={styles.areaCardIcon}>
                    <i className={item.icon} aria-hidden />
                  </div>
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                  {detail && (
                    <span className={styles.areaCardMore}>
                      {t("moreInfo")} <i className="fas fa-circle-info" aria-hidden />
                    </span>
                  )}
                </>
              );
              return detail ? (
                <button
                  key={idx}
                  type="button"
                  className={`${styles.areaCard} ${styles.areaCardButton}`}
                  onClick={() => setAreaModal(detail)}
                  aria-haspopup="dialog"
                >
                  {content}
                </button>
              ) : (
                <div key={idx} className={styles.areaCard}>
                  {content}
                </div>
              );
            })}
          </div>
        </Container>
      </Section>
      )}

      {areaModal && <ProcedureModal item={areaModal} onClose={closeAreaModal} />}

      {regularSections.map((section, idx) => (
        <Section
          key={idx}
          padding="small"
          className={styles.textBlock}
          background={idx % 2 === 0 ? "gray" : "white"}
        >
          <Container>
            <div className={styles.textSection}>
              <h3>
                {section.icon && <i className={section.icon} aria-hidden />}
                {section.title}
              </h3>
              {renderSectionBody(section)}
            </div>
          </Container>
        </Section>
      ))}

      {toggleSections.length > 0 && (
        <Section padding="small" className={styles.textBlock} background={regularSections.length % 2 === 0 ? "gray" : "white"}>
          <Container>
            <div className={styles.toggleList}>
              {toggleSections.map((section, idx) => (
                <details key={idx} className={styles.toggle}>
                  <summary>
                    {section.icon && <i className={section.icon} aria-hidden />}
                    <span>{section.title}</span>
                    <i className={`fas fa-chevron-down ${styles.toggleChevron}`} aria-hidden />
                  </summary>
                  <div className={styles.toggleBody}>{renderSectionBody(section)}</div>
                </details>
              ))}
            </div>
          </Container>
        </Section>
      )}

    </>
  );
}
