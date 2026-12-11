import type { PatientPage } from "@/sanity/types";

export const DATA_EN: PatientPage = {
  title: "Education",
  subtitle: "Training, workshops and congresses in cardiovascular medicine",
  pageBuilder: [
    {
      _type: "introSection",
      icon: "fas fa-graduation-cap",
      heading: "About education",
      paragraphs: [
        "The Dedinje National Heart and Vascular Institute is a centre for the education and professional development of cardiovascular specialists. Our educational programmes, workshops and congresses provide continuing education opportunities for physicians and medical staff.",
        "Since its foundation, the Institute has placed particular emphasis on the education of nurses, technicians and physicians. Long-standing cooperation with medical centres in Houston and the training of more than 60 of our specialists during the 1990s enabled the launch of heart and liver transplantation programmes. Professional development continues today in cardiology, anaesthesiology and cardiovascular surgery through academic programmes at the University of Belgrade Faculty of Medicine and international education centres. The Institute serves as a teaching hospital for several Serbian universities and organises international congresses.",
      ],
      stats: [
        { value: "3", label: "Schools" },
        { value: "5+", label: "Congresses per year" },
        { value: "200+", label: "Participants" },
        { value: "15+", label: "Years of experience" },
      ],
    },
    {
      _type: "cardGridBlock",
      heading: "Educational programmes",
      subtitle: "Accredited schools for professional development",
      cards: [
        {
          icon: "fas fa-user-nurse",
          title: "Medical staff",
          description: "Education for nurses and technicians: history, in-house education, CPR training, internships and the short study programme.",
          href: "/edukacija/sestrinska-edukacija",
        },
        {
          icon: "fas fa-heart-pulse",
          title: "School of Echocardiography",
          href: "/edukacija/programi/skola-ehokardiografije-prof-dr-aleksandra-nikolic",
        },
        {
          icon: "fas fa-heart",
          title: "School of Hypertension and Cardiovascular Risk Factor Reduction",
          href: "/edukacija/programi/skola-hipertenzije-i-redukcije-kardiovaskularnih-faktora-rizika",
        },
        {
          icon: "fas fa-wave-square",
          title: "School of Vascular Ultrasound",
          href: "/edukacija/programi/skola-vaskularnog-ultrazvuka",
        },
      ],
    },
    {
      _type: "cardGridBlock",
      heading: "Congresses, workshops and other activities",
      subtitle: "All educational activities at the Dedinje Institute",
      cards: [
        {
          icon: "fas fa-calendar-alt",
          title: "CME 2024",
          description: "Congress of cardiologists and electrophysiologists: accredited CME teaching and lectures.",
          href: "/edukacija/kme-2024",
        },
        {
          icon: "fas fa-users",
          title: "In-house education",
          description: "Multidisciplinary continuing education for nurses, technicians and junior physicians.",
          href: "/edukacija/interna-edukacija",
        },
        {
          icon: "fas fa-laptop-medical",
          title: "Workshops",
          description: "Specialised practical workshops in cardiovascular medicine and surgery.",
          href: "/edukacija/radionice",
        },
        {
          icon: "fas fa-microphone",
          title: "Congresses",
          description: "The Institute's annual congress and the cardiovascular prevention congress.",
          href: "/edukacija/kongresi",
        },
        {
          icon: "fas fa-globe",
          title: "International congresses",
          description: "Participation in leading international scientific meetings and knowledge exchange.",
          href: "/edukacija/medjunarodni-kongresi",
        },
      ],
    },
  ],
};
