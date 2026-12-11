import type { PatientPage } from "@/sanity/types";

export const DATA_EN: PatientPage = {
  title: "History and international cooperation",
  subtitle: "The development of education for nurses and technicians",
  pageBuilder: [
    {
      _type: "introSection",
      heading: "Education",
      paragraphs: [
        "Education for nurses and technicians is the foundation of a safe, modern and effective healthcare system. Our staff actively participate in all diagnostic and therapeutic procedures, both independently and in support of physicians. Daily work at our institution requires exceptional precision, a high level of professional knowledge and complete dedication to every patient.",
        "The Institute's nurses and technicians are highly trained professionals whose skills enable them to meet every challenge in cardiovascular care.",
      ],
      icon: "fas fa-user-nurse",
    },
    {
      _type: "timelineBlock",
      heading: "History and international cooperation",
      intro: "The importance of a trained nurse as a key member of the cardiovascular surgery team was recognised as early as the 1970s. Before the first coronary artery bypass operations were performed, our nurses underwent specialised training at renowned European centres:",
      items: [
        { year: "1976.", title: "Slovenia" },
        { year: "1979.", title: "Prague" },
        { year: "1995.", title: "Hannover" },
      ],
    },
    {
      _type: "timelineBlock",
      heading: "Continuous development and keeping pace with global trends",
      intro: "Continuous development and keeping pace with global trends have continued through professional training at leading medical centres of a new generation:",
      items: [
        { year: "2018.", title: "Vienna" },
        { year: "2023.", title: "Budapest" },
      ],
    },
    {
      _type: "introSection",
      heading: "Support and mentoring for new staff",
      paragraphs: [
        "To help new colleagues integrate more quickly, confidently and effectively into the specialised field of cardiovascular surgery, the Institute introduced the role of nurse and technician educator in 1995.",
        "This mentoring system ensures the continuous transfer of valuable experience and maintains the highest standards of care. The following educators have led and developed this important role:",
      ],
      icon: "fas fa-people-group",
    },
    {
      _type: "checklistBlock",
      heading: "Educators for nurses and technicians",
      items: [
        "Biljana Radosavljević (1995)",
        "Svetlana Josifović (1996-1998)",
        "Svetlana Simić (1998-2011)",
        "Dragica Tokodi (2011-2016)",
        "Sonja Nikolić (2017-2019)",
        "Mira Ranković (2019- )",
        "Dalibor Aksić (2019- )",
      ],
    },
    {
      _type: "introSection",
      heading: "Supporting the development of education",
      paragraphs: [
        "The nursing management team and the Institute's Education Centre are deeply grateful to the Institute's Director, Academician Professor Milovan Bojić, MD, who supports every form of education and every initiative by nurses and technicians to achieve their professional goals.",
        "We are especially grateful to Vera Vilotić, a nursing teacher who generously shares ideas with us, supports their implementation and gives us encouragement. We have been through much together, and much still lies ahead, but we are always ready for new challenges, new knowledge and the creation of a new vision for nursing.",
      ],
      icon: "fas fa-hand-holding-heart",
    },
  ],
};
