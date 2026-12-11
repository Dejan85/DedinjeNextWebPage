import type { PatientPage } from "@/sanity/types";

export const DATA_EN: PatientPage = {
  title: "Medical staff",
  subtitle: "Education for nurses and technicians is the foundation of a safe, modern and effective healthcare system",
  pageBuilder: [
    {
      _type: "cardGridBlock",
      cards: [
        {
          icon: "fas fa-clock-rotate-left",
          title: "History and international cooperation",
          description: "The development of nursing education from the 1970s to the present day",
          href: "/edukacija/sestrinska-edukacija/istorijat",
        },
        {
          icon: "fas fa-graduation-cap",
          title: "In-house education (CME)",
          description: "Continuing education for nurses, technicians, interns and volunteers",
          href: "/edukacija/sestrinska-edukacija/interna-edukacija",
        },
        {
          icon: "fas fa-heart-pulse",
          title: "CPR course",
          description: "Applying standards in adult cardiopulmonary resuscitation",
          href: "/edukacija/sestrinska-edukacija/kpr-kurs",
        },
        {
          icon: "fas fa-user-nurse",
          title: "Internship",
          description: "Internships for nurses and technicians at the Dedinje Institute",
          href: "/edukacija/sestrinska-edukacija/pripravnicki-staz",
        },
        {
          icon: "fas fa-book-medical",
          title: "Short study programme",
          description: "A joint programme with the Faculty of Medical Sciences in Kragujevac",
          href: "/edukacija/sestrinska-edukacija/program-kratkih-studija",
        },
      ],
    },
  ],
};
