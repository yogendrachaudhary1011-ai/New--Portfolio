import type { PersonalCategoryData } from "./types";

export const personalCategories: PersonalCategoryData[] = [
  {
    id: "photography",
    title: { en: "Photography", ne: "फोटोग्राफी" },
    intro: {
      en: "A selection of photographs created mostly during my studies, exploring light, composition, and visual atmosphere.",
      ne: "मुख्यतः अध्ययनका क्रममा खिचिएका तस्बिरहरूको छनोट, जहाँ प्रकाश, कम्पोजिसन र भिजुअल वातावरणको खोजी गरिएको छ।",
    },
    cover: "/images/fotografie/ulrychk-priroda1.webp",
    coverAlt: { en: "Photography", ne: "फोटोग्राफी" },
    galleryKey: "personal-photography",
  },
  {
    id: "2d",
    title: { en: "2D & Graphic", ne: "2D र ग्राफिक" },
    intro: {
      en: "Posters, typography, and visual studies.",
      ne: "पोस्टर, टाइपोग्राफी र भिजुअल अध्ययनहरू।",
    },
    cover: "/images/2d-work/max-charles-poster.png",
    coverAlt: {
      en: "F1 poster — Verstappen and Leclerc",
      ne: "F1 पोस्टर — भेर्स्टापेन र लेक्लर्क",
    },
    galleryKey: "personal-2d",
  },
  {
    id: "3d",
    title: { en: "3D Design", ne: "3D डिजाइन" },
    intro: {
      en: "Models, renders, and digital objects.",
      ne: "मोडेल, रेन्डर र डिजिटल वस्तुहरू।",
    },
    cover: "/images/articles/ferrari/ferrari1.png",
    coverAlt: {
      en: "Ferrari 499P 3D render",
      ne: "Ferrari 499P 3D रेन्डर",
    },
    galleryKey: "personal-3d",
  },
];
