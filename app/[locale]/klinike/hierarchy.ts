/**
 * Hijerarhija klinika na hub-u `/klinike` (po dokumentu vlasnika).
 * Klinika sa odeljenjima = "kutija" sa klikabilnim odeljenjima; ostalo su samostalne kartice.
 * Slug-ovi ukazuju na `clinicPage` dokumente; slug bez stranice se ne prikazuje.
 */
export type HubEntry =
  | { kind: "single"; slug: string }
  | {
      kind: "group";
      /** Ako klinika ima sopstvenu stranicu, naslov kutije vodi na nju (i uzima naslov iz nje). */
      slug?: string;
      title?: { sr: string; en: string };
      icon: string;
      children: string[];
    };

export const HUB_ENTRIES: HubEntry[] = [
  {
    kind: "group",
    slug: "kardiologija",
    icon: "fas fa-heart",
    children: [
      "elektrofiziologija",
      "centar-strukturne-bolesti-srca",
      "preoperativna-priprema",
      "neurokardioloska-laboratorija",
    ],
  },
  { kind: "single", slug: "kardiohirurgija" },
  { kind: "single", slug: "vaskularna-hirurgija" },
  { kind: "single", slug: "anesteziologija" },
  { kind: "single", slug: "cusmo" },
  { kind: "single", slug: "neinvazivna-dijagnostika-srca" },
  { kind: "single", slug: "centar-srcana-slabost" },
  { kind: "single", slug: "poliklinika" },
  {
    kind: "group",
    title: {
      sr: "Служба за КТ и МР дијагностику",
      en: "CT and MR Diagnostics Service",
    },
    icon: "fas fa-x-ray",
    children: ["kv-dijagnostika", "invazivna-dijagnostika"],
  },
  { kind: "single", slug: "telemedicina" },
  { kind: "single", slug: "edukacija-prevencija" },
  {
    kind: "group",
    title: {
      sr: "Клиника за рехабилитацију",
      en: "Rehabilitation Clinic",
    },
    icon: "fas fa-person-walking",
    children: ["fizikalna-medicina", "kardiovaskularna-rehabilitacija"],
  },
  { kind: "single", slug: "apteka" },
  { kind: "single", slug: "laboratorija" },
  { kind: "single", slug: "transfuzija" },
];
