import type { PatientPage } from "@/sanity/types";

export const DATA_EN: PatientPage = {
  title: "Internship",
  subtitle: "Internships for nurses and technicians at the Dedinje Institute",
  pageBuilder: [
    {
      _type: "introSection",
      heading: "About the internship",
      paragraphs: [
        "An internship at the Dedinje Institute for Cardiovascular Diseases is the first step towards professional development and leadership in healthcare. Our goal is to educate and support new generations of nurses and technicians who will continue our tradition of excellence. We believe in knowledge, teamwork and continuous professional development as the foundation of modern cardiovascular medicine. An internship at the Dedinje Institute is more than the first step in your career: it is an opportunity to lay the foundations of your professional development and become part of a team that changes lives.",
      ],
      icon: "fas fa-user-graduate",
      image: "/images/edukacija/pripravnicki-staz.jpg",
      imageAlt: "Nurses and technicians at the Dedinje Institute",
    },
    {
      _type: "checklistBlock",
      heading: "Application and required documents",
      items: [
        "An application for an internship",
        "A certified copy of your diploma",
        "An electronic ID card readout",
        "A vaccination record",
        "A sanitary health booklet",
      ],
      intro: "You can apply in person at the Dedinje Institute's Legal and Human Resources Department or send your documents by email to dedinje@ikvbd.com. Your application must include the following documents:",
    },
    {
      _type: "cardGridBlock",
      heading: "Internship contact",
      intro: "For questions and advice, please contact Dalibor Aksić.",
      cards: [
        { icon: "fas fa-user", title: "Dalibor Aksić", phone: "064 175 3309" },
        {
          icon: "fas fa-envelope",
          title: "Legal and Human Resources Department",
          email: "dedinje@ikvbd.com",
        },
      ],
    },
    {
      _type: "introSection",
      heading: "Guest lectures at medical schools",
      paragraphs: [
        "To support students' professional development and career guidance, visits were organised to the following secondary medical schools: Nadežda Petrović in Zemun, Beograd in Zvezdara, Sestre Ninković Medical School with a student residence in Kragujevac, Dr Andra Jovanović in Šabac, the Medical School in Kraljevo and 7. April in Novi Sad. Lectures introduced the professional practice and internship programme at the Dedinje Institute for Cardiovascular Diseases. One of the most important aspects of these meetings was interaction with students through questions and discussion, giving them an opportunity to share their concerns and receive useful advice. The visits were organised in cooperation with school management and teaching staff, who recognised the value of these activities in enriching students' education.",
      ],
      icon: "fas fa-school",
    },
    {
      _type: "introSection",
      heading: "Visits to the Institute",
      paragraphs: [
        "Final-year students from the 7. April Medical School in Novi Sad and the Medical School in Užice visited the Institute. They had the opportunity to explore the working environment, tour relevant departments and deepen their knowledge through direct contact with healthcare professionals. This visit represents an important step towards strengthening the connection between theoretical knowledge and practical experience.",
      ],
      icon: "fas fa-calendar-days",
    },
  ],
};
