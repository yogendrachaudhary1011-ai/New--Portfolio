import type { PersonalCategoryData } from "./types";

export const personalCategories: PersonalCategoryData[] = [
  {
    id: "photography",
    title: { en: "Photography", cs: "Fotografie" },
    intro: {
      en: "A selection of photographs created mostly during my studies, exploring light, composition, and visual atmosphere.",
      cs: "Výběr fotografií vzniklých převážně během studia, kdy jsem zkoušel pracovat se světlem, kompozicí a atmosférou obrazu.",
    },
    cover: "/images/fotografie/ulrychk-priroda1.webp",
    coverAlt: { en: "Photography", cs: "Fotografie" },
    galleryKey: "personal-photography",
  },
  {
    id: "2d",
    title: { en: "2D & Graphic", cs: "2D a grafika" },
    intro: {
      en: "Posters, typography, and visual studies.",
      cs: "Plakáty, typografie a vizuální studie.",
    },
    cover: "/images/2d-work/max-charles-poster.png",
    coverAlt: {
      en: "F1 poster — Verstappen and Leclerc",
      cs: "F1 plakát — Verstappen a Leclerc",
    },
    galleryKey: "personal-2d",
  },
  {
    id: "3d",
    title: { en: "3D Design", cs: "3D design" },
    intro: {
      en: "Models, renders, and digital objects.",
      cs: "Modely, rendery a digitální objekty.",
    },
    cover: "/images/articles/ferrari/ferrari1.png",
    coverAlt: {
      en: "Ferrari 499P 3D render",
      cs: "3D render Ferrari 499P",
    },
    galleryKey: "personal-3d",
  },
];
