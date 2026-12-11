/**
 * Usklađivanje postojećih stranica sa folderom miljenko-materijal.
 * Podrazumevano prikazuje plan. --apply upisuje izmene u Sanity.
 * Čuva ostala polja, prevode i ključeve. Sve stranice menja atomarno,
 * uz proveru revizija i lokalnu rezervnu kopiju pre upisa.
 */
import { createClient } from "@sanity/client";
import dotenv from "dotenv";
import { mkdtemp, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { isDeepStrictEqual } from "node:util";
import { DATA as nio } from "../app/[locale]/nauka-istrazivanje/nio/data";
import { DATA as saige } from "../app/[locale]/nauka-istrazivanje/saige-projekat/data";
import { HUB_DATA, SUB_DATA } from "../app/[locale]/nauka-istrazivanje/3d-laboratorija/data";

dotenv.config({ path: ".env.local", quiet: true });

type Content = { [key: string]: unknown };
type StoredPage = Content & { _id: string; _rev: string; pageBuilder: Content[] };

const ids = ["page-nio", "page-saige-projekat", "page-3d-laboratorija", "page-3d-laboratorija-aditivne-tehnologije"];
const apply = process.argv.includes("--apply");
const client = createClient({
  projectId: "haygvfxq",
  dataset: "production",
  apiVersion: "2024-01-01",
  useCdn: false,
  perspective: "published",
  token: process.env.SANITY_API_TOKEN,
});

function locale(sr: string, en: string) {
  return { _type: "localeString", sr, en };
}

function sr(value: unknown): string {
  if (typeof value === "string") return value;
  return (value as { sr?: string } | undefined)?.sr ?? "";
}

function block(page: StoredPage, type: string, heading?: string): Content {
  const found = page.pageBuilder.find(
    (item) => item._type === type && (!heading || sr(item.heading) === heading),
  );
  if (!found) throw new Error(`${page._id}: nedostaje ${heading ?? type}`);
  return found;
}

// Ispravlja samo zapise naziva iz izvornog Word dokumenta.
function restoreNames(value: unknown): unknown {
  if (typeof value === "string") {
    return value
      .replaceAll("Пруф оф концепт, УТРЛ и Крос д геп", "Proof of Concept, UTRL и Cross the Gap")
      .replaceAll("Кливленд клиник иновејшнс", "Cleveland Clinic Innovations")
      .replaceAll("Кливленд клиник", "Cleveland Clinic")
      .replaceAll("Мастер споразум", "Master Agreement");
  }
  if (Array.isArray(value)) return value.map(restoreNames);
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, restoreNames(item)]));
  }
  return value;
}

function updatePage(page: StoredPage): StoredPage {
  const updated = structuredClone(page);
  if (page._id === "page-saige-projekat") {
    updated.pageBuilder = updated.pageBuilder.filter(
      (item) => !(item._type === "cardGridBlock" && sr(item.heading) === "Кључне области подршке кроз САИГЕ"),
    );
    const tabsBlock = block(updated, "tabsBlock");
    const tabs = restoreNames(tabsBlock.tabs) as Content[];
    const innovation = tabs.find((tab) => tab.tabId === "inovacije-i-komercijalizacija");
    if (!innovation) throw new Error("Nedostaje SAIGE tab o inovacijama");
    const source = saige.pageBuilder.find((item) => item._type === "tabsBlock");
    const steps = source?.tabs.find((tab) => tab.tabId === "inovacije-i-komercijalizacija")?.processSteps;
    if (!steps || steps.length !== 8) throw new Error("Očekivano je osam koraka inovacije");
    const english = ["Clinical problem", "Idea", "Solution", "Prototype", "Validation", "IP", "Industry partner", "Market"];
    innovation.processSteps = steps.map((step, index) => ({
      ...locale(step, english[index]), _key: `innovation-step-${index + 1}`,
    }));
    // Uklanja prethodni tekstualni duplikat dijagrama, uz čuvanje drugih paragrafa.
    const outro = (innovation.outroParagraphs as unknown[] | undefined)?.filter(
      (item) => !sr(item).includes("клинички проблем →"),
    );
    if (outro?.length) innovation.outroParagraphs = outro;
    else delete innovation.outroParagraphs;
    tabsBlock.tabs = tabs;
  }

  if (page._id === "page-3d-laboratorija") {
    updated.subtitle = locale(
      HUB_DATA.subtitle!,
      "Three laboratory areas dedicated to 3D printing, engineering and rapid prototyping in cardiovascular medicine",
    );
    block(updated, "introSection").highlighted = true;
    const areas = block(updated, "cardGridBlock", "Области рада");
    const source = HUB_DATA.pageBuilder.find((item) => item._type === "cardGridBlock");
    const subtitles = [
      "From digital model to physical product",
      "Design and development of innovative medical solutions",
      "From idea to functional prototype",
    ];
    if (!source || source.cards.length !== 3) throw new Error("Očekivane su tri oblasti laboratorije");
    for (const [index, card] of source.cards.entries()) {
      const existing = (areas.cards as Content[]).find((item) => item.href === card.href);
      if (!existing || !card.subtitle || !card.linkLabel) throw new Error(`Nedostaje kartica ${card.href}`);
      existing.subtitle = locale(card.subtitle, subtitles[index]);
      existing.linkLabel = locale(card.linkLabel, "Learn more");
    }
    if (sr(areas.subtitle) === "Кликом на картицу отвара се страница са детаљима") delete areas.subtitle;
  }

  if (page._id === "page-nio") {
    const source = nio.pageBuilder.find(
      (item) => item._type === "documentListBlock" && item.heading === "Списак истраживача за преузимање",
    );
    if (!source || source._type !== "documentListBlock" || !source.heading || !source.subtitle) {
      throw new Error("Nedostaje izvorni spisak istraživača");
    }
    const download = {
      _type: "documentListBlock",
      _key: "researchers-download-2026-09-03",
      heading: locale(source.heading, "Download the researcher list"),
      subtitle: locale(source.subtitle, "Complete list as of 3 September 2026 with titles, dates and ORCID identifiers"),
      items: source.items.map((item, index) => ({
        ...item, _key: `researcher-file-${index + 1}`,
        label: locale(item.label, "Researcher list as of 3 September 2026 (XLSX)"),
      })),
    };
    const existing = updated.pageBuilder.findIndex((item) => item._key === download._key);
    if (existing >= 0) updated.pageBuilder[existing] = download;
    else updated.pageBuilder.push(download);
  }

  if (page._id === "page-3d-laboratorija-aditivne-tehnologije") {
    const equipment = block(updated, "cardGridBlock", "Опрема");
    const printer = (equipment.cards as Content[]).find((item) => sr(item.title) === "Stratasys J5 Digital Anatomy");
    const source = SUB_DATA["aditivne-tehnologije"].pageBuilder.find(
      (item) => item._type === "cardGridBlock" && item.heading === "Опрема",
    );
    if (!printer || source?._type !== "cardGridBlock") throw new Error("Nedostaje kartica Stratasys štampača");
    const href = source.cards.find((item) => item.title === "Stratasys J5 Digital Anatomy")?.href;
    if (!href) throw new Error("Nedostaje link proizvođača");
    printer.href = href;
  }
  return updated;
}

async function main() {
  if (apply && !process.env.SANITY_API_TOKEN) throw new Error("SANITY_API_TOKEN nije podešen");
  const pages = await client.fetch<StoredPage[]>("*[_id in $ids]", { ids });
  if (pages.length !== ids.length) throw new Error("Nisu pronađene sve postojeće stranice");
  const changes = pages.map((page) => ({ before: page, after: updatePage(page) }))
    .filter(({ before, after }) => !isDeepStrictEqual(before, after));
  for (const { before, after } of changes) {
    console.log(`${apply ? "Upis" : "Plan"}: ${before._id}, blokovi ${before.pageBuilder.length} → ${after.pageBuilder.length}`);
  }
  if (!apply || !changes.length) {
    console.log(changes.length ? "Bez upisa. --apply primenjuje plan na postojeći CMS sadržaj." : "Sadržaj je već usklađen.");
    return;
  }
  const backup = await mkdtemp(join(tmpdir(), "dedinje-nauka-"));
  await writeFile(join(backup, "pages-before.json"), JSON.stringify(changes.map(({ before }) => before), null, 2));
  console.log(`Rezervna kopija: ${backup}`);
  let transaction = client.transaction();
  for (const { before, after } of changes) {
    transaction = transaction.patch(before._id, (patch) => patch
      .ifRevisionId(before._rev)
      .set({ pageBuilder: after.pageBuilder, subtitle: after.subtitle, enReviewed: false }));
  }
  await transaction.commit();
  console.log("Sve izmene su upisane atomarno. Postojeći prevodi su sačuvani.");
}

main().catch((error: unknown) => {
  // Sanity error objekat može sadržati zaglavlje sa tokenom.
  console.error(error instanceof Error ? error.message : "Usklađivanje nije uspelo");
  process.exitCode = 1;
});
