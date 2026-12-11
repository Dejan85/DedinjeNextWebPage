import type { PatientPage } from "@/sanity/types";

export const DATA_EN: PatientPage = {
  title: "In-house education for nurses and technicians",
  subtitle: "Continuing professional development for medical staff",
  pageBuilder: [
    {
      _type: "introSection",
      heading: "In-house education",
      paragraphs: [
        "Continuing medical education (CME) at the Dedinje Institute is organised to continually improve our employees' professional knowledge, skills and competencies. Through theoretical lectures and the development of practical skills, we keep pace with the latest global trends in nursing care for cardiovascular patients.",
      ],
      icon: "fas fa-graduation-cap",
    },
    {
      _type: "checklistBlock",
      heading: "The programme is intended for",
      items: [
        "Nurses and technicians (all training levels are adapted to their length of professional experience)",
        "Interns and volunteers preparing for the state licensing examination",
      ],
    },
    {
      _type: "introSection",
      heading: "Topics and lecturers (2024–2026)",
      paragraphs: [
        "An intensive care seminar for nurses and technicians was held as part of continuing medical education, in accordance with the programme adopted by the Institute's Education Team. The lectures from this seminar were recorded and made available on this platform to all nurses and technicians at the Dedinje Institute for Cardiovascular Diseases. The lectures aim to refresh existing knowledge and develop new knowledge and skills that can be applied immediately in everyday clinical practice. This approach will raise the overall level of knowledge, allow established treatment protocols to be reviewed and introduce new ones where necessary. This form of education helps improve teamwork, which is essential for better, higher-quality and more efficient work and more successful treatment.",
      ],
      icon: "fas fa-chalkboard-teacher",
    },
    {
      _type: "checklistBlock",
      heading: "Lecture topics",
      items: [
        "Introductory lectures",
        "Prevention of hospital-acquired infections",
        "Fundamentals of cardiovascular medicine",
        "Vascular surgery",
        "Cardiac surgery",
        "Rehabilitation",
        "Extended care",
      ],
    },
    {
      _type: "cardGridBlock",
      heading: "Register for education",
      intro: "We wish you every success in your further education.",
      cards: [
        {
          icon: "fas fa-envelope",
          title: "Register for education",
          description: "Contact the Institute for information about registration and available programmes.",
          href: "/kontakt",
          linkLabel: "Contact us",
        },
      ],
    },
  ],
};
