import { createClient } from "@sanity/client";
import dotenv from "dotenv";

import { DATA as d } from "../app/[locale]/klinike/kardiohirurgija/data";

dotenv.config({ path: ".env.local" });

const client = createClient({
  projectId: "haygvfxq",
  dataset: "production",
  apiVersion: "2024-01-01",
  token: process.env.SANITY_API_TOKEN,
  useCdn: false,
});

const ID = "clinicPage-kardiohirurgija";

// Naslovi opisa u proceduresList.detailedItems moraju da se poklapaju sa naslovima kartica
// (areas) da bi kartica otvarala popup — i na SR i na EN. SR dolazi iz data.ts, a EN se
// kopira sa kartice sa istim SR naslovom.
async function migrate() {
  const doc = await client.fetch<{ areas: { title: { sr: string; en?: string } }[] }>(
    `*[_id == $id][0]{ areas[]{ title } }`,
    { id: ID },
  );
  const enBySr = new Map(doc.areas.map((a) => [a.title.sr, a.title.en]));
  const items = d.proceduresList!.detailedItems!;
  const patch = client.patch(ID);
  items.forEach((x, i) => {
    const base = `proceduresList.detailedItems[_key=="proc-${i + 1}"].title`;
    patch.set({ [`${base}.sr`]: x.title });
    const en = enBySr.get(x.title);
    if (en) patch.set({ [`${base}.en`]: en });
    else console.warn(`⚠️ nema EN naslova kartice za "${x.title}"`);
  });
  await patch.commit();
  console.log(`✅ ${ID} — ${items.length} naslova procedura usklađeno sa karticama (SR + EN)`);
}

migrate().catch((e) => {
  console.error(e);
  process.exit(1);
});
