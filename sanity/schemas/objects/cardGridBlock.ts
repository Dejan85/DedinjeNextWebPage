import { defineType, defineField } from "sanity";

export default defineType({
  name: "cardGridBlock",
  title: "Grid kartica",
  type: "object",
  icon: () => "🗂️",
  fields: [
    defineField({
      name: "heading",
      title: "Naslov sekcije",
      type: "localeString",
    }),
    defineField({
      name: "subtitle",
      title: "Podnaslov sekcije",
      type: "localeString",
    }),
    defineField({
      name: "intro",
      title: "Uvodni tekst pre kartica (opciono)",
      type: "localeText",
    }),
    defineField({
      name: "numbered",
      title: "Prikaži redni broj na karticama (koraci)",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "cards",
      title: "Kartice",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "icon", title: "Ikonica", type: "string" },
            { name: "title", title: "Naslov", type: "localeString" },
            { name: "subtitle", title: "Podnaslov (opciono)", type: "localeString" },
            { name: "linkLabel", title: "Tekst linka (opciono)", type: "localeString" },
            {
              name: "value",
              title: "Vrednost (opciono, npr. \"1200\" za kcal)",
              type: "string",
            },
            { name: "description", title: "Opis", type: "localeText" },
            { name: "href", title: "Link (opciono — kartica postaje klikabilna)", type: "string" },
            { name: "date", title: "Datum (opciono, npr. za vesti/aktuelnosti)", type: "string" },
            { name: "category", title: "Kategorija (opciono, npr. za vesti/aktuelnosti)", type: "localeString" },
            { name: "contactPerson", title: "Kontakt osoba (opciono)", type: "string" },
            { name: "phone", title: "Telefon (opciono)", type: "string" },
            { name: "email", title: "Email (opciono)", type: "string" },
          ],
          preview: { select: { title: "title.sr", subtitle: "description.sr" } },
        },
      ],
      validation: (Rule) => Rule.required().min(1),
    }),
  ],
  preview: {
    select: { title: "heading.sr" },
    prepare({ title }) {
      return { title: `🗂️ ${title || "Grid kartica"}` };
    },
  },
});
