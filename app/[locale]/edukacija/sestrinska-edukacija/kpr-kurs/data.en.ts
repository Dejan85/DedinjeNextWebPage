import type { PatientPage } from "@/sanity/types";

export const DATA_EN: PatientPage = {
  title: "Applying standards in adult cardiopulmonary resuscitation",
  subtitle: "A cardiopulmonary resuscitation course for nurses and technicians",
  pageBuilder: [
    {
      _type: "introSection",
      heading: "About the course",
      paragraphs: [
        "Cardiopulmonary cerebral resuscitation (CPCR), or resuscitation (a term introduced by Dr Peter Safar, 1924–2003), is a set of emergency medical measures performed on a person who has suffered cardiac and/or respiratory arrest (cardiorespiratory arrest).",
        "The primary aim of resuscitation is to deliver oxygen to the brain, heart and other vital organs. These measures continue until more advanced medical procedures restore adequate cardiac function and spontaneous breathing.",
      ],
      icon: "fas fa-heart-pulse",
    },
    {
      _type: "checklistBlock",
      heading: "Course objectives",
      items: [
        "Become familiar with the latest national and international recommendations for basic and advanced life support in adults.",
        "Master the practical skills used during CPR.",
        "Learn resuscitation algorithms for specific circumstances.",
      ],
    },
    {
      _type: "checklistBlock",
      heading: "Programme and content",
      items: [
        "Theoretical lectures and professional demonstrations.",
        "Practising airway management.",
        "Correct administration of oxygen therapy.",
        "Safe defibrillation procedures.",
        "Simulation of resuscitation team activities.",
      ],
    },
    {
      _type: "cardGridBlock",
      heading: "Course organisation",
      cards: [
        {
          title: "An interactive approach",
          description: "The course is based on active, hands-on practice.",
        },
        { title: "Small groups", description: "6 participants." },
        {
          title: "Individual attention",
          description: "Training uses three resuscitation mannequins, with one instructor working with two participants on each mannequin.",
        },
        {
          title: "Teaching team",
          description: "One physician and two nurses or technicians.",
        },
      ],
    },
  ],
};
