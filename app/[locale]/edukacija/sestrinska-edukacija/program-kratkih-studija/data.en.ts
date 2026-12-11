import type { PatientPage } from "@/sanity/types";

export const DATA_EN: PatientPage = {
  title: "Short study programme",
  subtitle: "A joint programme of the Faculty of Medical Sciences in Kragujevac and the Dedinje Institute",
  pageBuilder: [
    {
      _type: "introSection",
      heading: "About the programme",
      paragraphs: [
        "The Faculty of Medical Sciences in Kragujevac and the Dedinje Institute for Cardiovascular Diseases have launched a unique short study programme. This programme addresses shortcomings in the traditional education system. For the first time, it systematically trains staff for the most demanding roles.",
      ],
      icon: "fas fa-book-medical",
    },
    {
      _type: "checklistBlock",
      heading: "Why this programme?",
      items: [
        "Working in intensive care units in accordance with modern international standards.",
        "Biomedical technologies: extracorporeal circulation and mechanically assisted circulation.",
      ],
      intro: "The existing system of secondary schools, higher education colleges and universities did not offer a dedicated programme for:",
    },
    {
      _type: "cardGridBlock",
      heading: "Combining theory and practice",
      intro: "These two renowned institutions have brought together all their resources to provide high-quality education.",
      cards: [
        {
          title: "An expert team",
          description: "Teaching staff, associates, researchers and experienced nursing staff.",
        },
        {
          title: "State-of-the-art equipment",
          description: "Modern working conditions at the Dedinje Institute provide an ideal learning environment.",
        },
        {
          title: "Simulation-based learning",
          description: "Training is based on the simulation of real clinical scenarios and learning on the job.",
        },
        {
          title: "A unique model",
          description: "The Dedinje Institute's education team applies the most effective form of education in the region.",
        },
      ],
    },
    {
      _type: "cardGridBlock",
      heading: "Study structure and duration",
      intro: "The programme follows an officially accredited curriculum:",
      cards: [
        { title: "Duration", description: "6 months of intensive study." },
        { title: "Credits", description: "A maximum of 60 ECTS credits." },
        {
          title: "Schedule",
          description: "Theoretical lectures on Saturdays and practical training during the working week.",
        },
      ],
    },
    {
      _type: "cardGridBlock",
      heading: "Final examination",
      intro: "The examination is designed to motivate participants and assess knowledge that can be applied in practice, in two stages:",
      numbered: true,
      cards: [
        { title: "A final test with 50 questions." },
        { title: "Preparation and defence of a professional seminar paper." },
      ],
    },
  ],
};
