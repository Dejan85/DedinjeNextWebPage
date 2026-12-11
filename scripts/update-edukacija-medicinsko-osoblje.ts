/**
 * Materijal iz pet priloga mejla prosleđenog 05.11.2026.
 * Podrazumevano samo plan. --apply atomarno upisuje ciljane stranice i naziv
 * jedne stavke menija, uz proveru revizija i rezervnu kopiju u temp folderu.
 * Prvo objaviti aplikaciju sa novom rutom i fotografijom.
 */
import { createClient } from "@sanity/client";
import dotenv from "dotenv";
import { mkdtemp, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { isDeepStrictEqual } from "node:util";
import { schemaTypes } from "../sanity/schemas";
import type { PatientPage } from "../sanity/types";
import { DATA as education } from "../app/[locale]/edukacija/data";
import { DATA as staff } from "../app/[locale]/edukacija/sestrinska-edukacija/data";
import { DATA as history } from "../app/[locale]/edukacija/sestrinska-edukacija/istorijat/data";
import { DATA as internal } from "../app/[locale]/edukacija/sestrinska-edukacija/interna-edukacija/data";
import { DATA as cpr } from "../app/[locale]/edukacija/sestrinska-edukacija/kpr-kurs/data";
import { DATA as internship } from "../app/[locale]/edukacija/sestrinska-edukacija/pripravnicki-staz/data";
import { DATA as studies } from "../app/[locale]/edukacija/sestrinska-edukacija/program-kratkih-studija/data";
import { DATA_EN as educationEn } from "../app/[locale]/edukacija/data.en";
import { DATA_EN as staffEn } from "../app/[locale]/edukacija/sestrinska-edukacija/data.en";
import { DATA_EN as historyEn } from "../app/[locale]/edukacija/sestrinska-edukacija/istorijat/data.en";
import { DATA_EN as internalEn } from "../app/[locale]/edukacija/sestrinska-edukacija/interna-edukacija/data.en";
import { DATA_EN as cprEn } from "../app/[locale]/edukacija/sestrinska-edukacija/kpr-kurs/data.en";
import { DATA_EN as internshipEn } from "../app/[locale]/edukacija/sestrinska-edukacija/pripravnicki-staz/data.en";
import { DATA_EN as studiesEn } from "../app/[locale]/edukacija/sestrinska-edukacija/program-kratkih-studija/data.en";

dotenv.config({ path: ".env.local", quiet: true });

type Content = Record<string, unknown>;
type StoredDocument = Content & { _id: string; _rev: string };
type Field = { name?: string; type: string; fields?: Field[]; of?: Field[] };
const definitions = new Map((schemaTypes as unknown as Field[]).map((field) => [field.name, field]));
const pages: { slug: string; data: PatientPage; english: PatientPage; optional?: boolean }[] = [
  { slug: "edukacija", data: education, english: educationEn },
  { slug: "sestrinska-edukacija", data: staff, english: staffEn },
  { slug: "sestrinska-edukacija-istorijat", data: history, english: historyEn },
  { slug: "sestrinska-edukacija-interna-edukacija", data: internal, english: internalEn, optional: true },
  { slug: "sestrinska-edukacija-kpr-kurs", data: cpr, english: cprEn },
  { slug: "sestrinska-edukacija-pripravnicki-staz", data: internship, english: internshipEn },
  { slug: "sestrinska-edukacija-program-kratkih-studija", data: studies, english: studiesEn },
];
const apply = process.argv.includes("--apply");
const client = createClient({
  projectId: "haygvfxq",
  dataset: "production",
  apiVersion: "2024-01-01",
  useCdn: false,
  perspective: "published",
  token: process.env.SANITY_API_TOKEN,
});

// Prati postojeću Sanity šemu, uključujući locale polja unutar nizova.
function encode(value: unknown, english: unknown, field: Field, path: string): unknown {
  if (field.type === "localeString" || field.type === "localeText") {
    if (typeof value !== "string") throw new Error(`Očekivan tekst u ${path}`);
    if (typeof english !== "string" || !english.trim()) throw new Error(`Nedostaje EN prevod u ${path}`);
    return { _type: field.type, sr: value, en: english };
  }
  if (field.type === "array" && Array.isArray(value)) {
    if (!Array.isArray(english) || english.length !== value.length) throw new Error(`Neusklađeni SR/EN nizovi u ${path}`);
    return value.map((item, index) => {
      const members = field.of ?? [];
      const member = members.length === 1 ? members[0] : members.find(
        (candidate) => (candidate.name ?? candidate.type) === (item as Content)?._type,
      );
      if (!member) throw new Error(`Nepoznat tip niza u ${path}`);
      const itemPath = `${path}-${index + 1}`;
      const encoded = encode(item, english[index], member, itemPath);
      return encoded && typeof encoded === "object" ? { ...encoded, _key: itemPath } : encoded;
    });
  }
  const fields = field.fields ?? definitions.get(field.type)?.fields;
  if (fields && value && typeof value === "object") {
    const result = { ...(value as Content) };
    for (const child of fields) {
      if (child.name && child.name in result) {
        result[child.name] = encode(result[child.name], (english as Content | undefined)?.[child.name], child, `${path}-${child.name}`);
      }
    }
    return result;
  }
  return value;
}

function sr(value: unknown): string {
  return typeof value === "string" ? value : (value as { sr?: string } | undefined)?.sr ?? "";
}

async function main() {
  if (apply && !process.env.SANITY_API_TOKEN) throw new Error("SANITY_API_TOKEN nije podešen");
  const ids = pages.map(({ slug }) => `page-${slug}`);
  const documents = await client.fetch<StoredDocument[]>(
    '*[_id in $ids || _type == "navigation"]', { ids },
  );
  const changes: { before?: StoredDocument; id: string; fields: Content }[] = [];
  for (const { slug, data, english, optional } of pages) {
    const id = `page-${slug}`;
    const before = documents.find((document) => document._id === id);
    if (!before && !optional) throw new Error(`Nedostaje postojeći dokument ${id}`);
    const encoded = encode(data, english, { type: "page" }, "content") as Content;
    let fields: Content = { title: encoded.title, subtitle: encoded.subtitle, pageBuilder: encoded.pageBuilder };
    if (slug === "edukacija") {
      // Na glavnoj stranici dodaje se samo ulazna kartica, čuva se ostali CMS sadržaj.
      const blocks = structuredClone(before!.pageBuilder) as Content[];
      const programs = blocks.find((block) => block._type === "cardGridBlock" && sr(block.heading) === "Едукативни програми");
      const localPrograms = (encoded.pageBuilder as Content[]).find((block) => block._type === "cardGridBlock" && sr(block.heading) === "Едукативни програми");
      const card = (localPrograms?.cards as Content[] | undefined)?.find((item) => item.href === "/edukacija/sestrinska-edukacija");
      if (!programs || !card) throw new Error("Nedostaje blok edukativnih programa");
      programs.cards = [{ ...card, _key: "medical-staff-entry" }, ...(programs.cards as Content[]).filter((item) => item.href !== card.href)];
      fields = { pageBuilder: blocks };
    }
    if (Object.entries(fields).some(([key, value]) => !isDeepStrictEqual(before?.[key], value))) {
      changes.push({ before, id, fields });
    }
  }
  const navigation = documents.find((document) => document._type === "navigation");
  if (!navigation) throw new Error("Nedostaje navigacija");
  const menu = structuredClone(navigation.mainMenu) as Content[];
  const staffItems = menu.flatMap((item) => (item.submenu as Content[] | undefined) ?? [])
    .filter((item) => item.link === "/edukacija/sestrinska-edukacija");
  if (staffItems.length !== 1) throw new Error("Očekivana je jedna postojeća stavka menija za medicinsko osoblje");
  staffItems[0].title = { _type: "localeString", sr: "Медицинско особље", en: "Medical staff" };
  if (!isDeepStrictEqual(menu, navigation.mainMenu)) {
    changes.push({ before: navigation, id: navigation._id, fields: { mainMenu: menu } });
  }
  for (const change of changes) console.log(`${apply ? "Upis" : "Plan"}: ${change.id} (${change.before ? "izmena" : "nov dokument"})`);
  if (!apply || !changes.length) {
    console.log(changes.length ? "Bez upisa. --apply primenjuje plan nakon objave aplikacije." : "Sadržaj je već usklađen.");
    return;
  }
  const backup = await mkdtemp(join(tmpdir(), "dedinje-education-"));
  await writeFile(join(backup, "before.json"), JSON.stringify(changes.map(({ before }) => before ?? null), null, 2));
  console.log(`Rezervna kopija: ${backup}`);
  let transaction = client.transaction();
  for (const { before, id, fields } of changes) {
    if (before) {
      transaction = transaction.patch(id, (patch) => patch.ifRevisionId(before._rev).set({ ...fields, enReviewed: false }));
    } else {
      const slug = pages.find((page) => `page-${page.slug}` === id)!.slug;
      transaction = transaction.create({
        _id: id,
        _type: "page",
        slug: { _type: "slug", current: slug },
        section: "edukacija",
        ...fields,
        enReviewed: false,
        publishedAt: new Date().toISOString(),
      });
    }
  }
  await transaction.commit();
  console.log("Stranice i naziv stavke menija upisani su atomarno.");
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : "Ažuriranje edukacije nije uspelo");
  process.exitCode = 1;
});
