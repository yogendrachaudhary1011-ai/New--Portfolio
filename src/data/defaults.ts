import { aboutAlbums, aboutPhotos, aboutSkills, aboutTools } from "./about";
import { articles } from "./articles";
import { galleries } from "./galleries";
import { dictionaries } from "./locales";
import { personalCategories } from "./personal";
import { projects } from "./projects";
import { siteMeta } from "./site";
import type {
  Article,
  GalleryItem,
  PersonalCategoryId,
  PersonalFilterTag,
  PersonalItemDoc,
  PortfolioDictionary,
  Project,
  ServiceItem,
  SiteConfigData,
  TestimonialItem,
} from "./types";

export const DEFAULT_HERO_PORTRAIT = "/images/hero_portrait.jpeg";

export const DEFAULT_FEATURED_SLIDES: string[] = [
  "/images/eqvista/eqvista_1.jpg",
  "/images/veevoy/Hanging Vertical Banner Mockup.png",
  "/images/boldideas/thumbnails/boldideas-04.png",
  "/images/eqvista/eqvista_3.jpg",
  "/images/veevoy/kindest_veevoy.jpg",
  "/images/boldideas/thumbnails/boldideas-08.png",
  "/images/mapwhizz/mapwhizz-commute-analysis-macbook.png",
  "/images/eqvista/closeup.png",
];

export const DEFAULT_SERVICES: ServiceItem[] = [
  {
    index: "01",
    title: { en: "Product design", cs: "Produktový design" },
    description: {
      en: "End-to-end UX and UI for digital products — from early concepts and user flows to polished interfaces ready to ship. I focus on clarity, structure and details that make products easier to use.",
      cs: "Komplexní UX a UI pro digitální produkty — od prvních konceptů a uživatelských toků až po vyladěná rozhraní připravená pro vývoj. Soustředím se na přehlednost, strukturu a detaily, které dělají produkty snáz použitelnými.",
    },
  },
  {
    index: "02",
    title: { en: "Design systems", cs: "Designové systémy" },
    description: {
      en: "Scalable design systems with clear foundations, reusable components and practical documentation. Built to support both designers and developers, so the system stays useful beyond handoff.",
      cs: "Škálovatelné designové systémy s jasnými základy, opakovaně použitelnými komponentami a praktickou dokumentací. Stavím je tak, aby pomáhaly designérům i vývojářům a zůstaly užitečné dlouho po předání projektu.",
    },
  },
  {
    index: "03",
    title: { en: "Interface direction", cs: "Vizuální směr rozhraní" },
    description: {
      en: "Visual direction for digital products that need a distinct and consistent presence. From typography and motion to imagery and UI details, I help shape interfaces that feel cohesive and memorable.",
      cs: "Vizuální směr pro digitální produkty, které potřebují svébytný a konzistentní výraz. Od typografie a práce s pohybem přes obraz až po detaily UI pomáhám utvářet rozhraní, která působí soudržně a zůstanou v paměti.",
    },
  },
  {
    index: "04",
    title: { en: "Web design", cs: "Webový design" },
    description: {
      en: "Thoughtful websites for studios, founders and brands — with a strong sense of typography, structure and visual clarity. Designed to feel considered, expressive and easy to navigate.",
      cs: "Promyšlené weby pro studia, zakladatele a značky — s důrazem na typografii, strukturu a vizuální přehlednost. Navržené tak, aby působily uváženě, výrazně a snadno se procházely.",
    },
  },
  {
    index: "05",
    title: { en: "Brand identity", cs: "Vizuální identita" },
    description: {
      en: "Visual identities and brand systems for digital products and modern businesses. Usually developed alongside the product, so brand and interface feel like one coherent experience.",
      cs: "Vizuální identity a značkové systémy pro digitální produkty i moderní firmy. Obvykle je navrhuji souběžně s produktem, aby značka a rozhraní působily jako jeden celek.",
    },
  },
  {
    index: "06",
    title: { en: "Advisory & audits", cs: "Konzultace a audity" },
    description: {
      en: "Focused design support for teams that need an outside perspective. UX/UI reviews, design system audits and hands-on feedback to identify gaps, sharpen decisions and move work forward.",
      cs: "Cílená designová podpora pro týmy, které potřebují pohled zvenčí. UX/UI revize, audity designových systémů a konkrétní zpětná vazba, která pomáhá odhalit slabá místa, zpřesnit rozhodnutí a posunout práci dál.",
    },
  },
];

export const DEFAULT_TESTIMONIALS: TestimonialItem[] = [
  {
    quote: {
      en: "I’ve been working with Kristián for over two years, and he always delivers top-notch work. He has contributed to the creation of the visual identity, graphic materials, animations, and 3D designs for our virtual F1 league, and his work has had a significant impact on the growth and perception of the entire community. I appreciate his prompt communication, creativity, technical precision, and ability to deliver high-quality results even under tight deadlines. I can wholeheartedly recommend working with him.",
      cs: "S Kristiánem spolupracuji více než dva roky a vždy odvádí špičkovou práci. Podílel se na tvorbě vizuální identity, grafických materiálů, animací i 3D návrhů pro naši virtuální F1 ligu a jeho práce měla výrazný dopad na růst a vnímání celé komunity. Oceňuji jeho rychlou komunikaci, kreativitu, technickou preciznost a schopnost dodat kvalitní výstupy i v náročných termínech. Spolupráci s ním mohu bez výhrad doporučit.",
    },
    author: "Tomáš Šmaha",
    affiliations: [
      { en: "IT Specialist, Škoda Auto a.s.", cs: "IT specialista, Škoda Auto a.s." },
      { en: "Owner, ForteXxGaming League", cs: "Majitel, ForteXxGaming League" },
    ],
  },
];

export const DEFAULT_SITE_CONFIG: SiteConfigData = {
  siteMeta: {
    name: siteMeta.name,
    role: siteMeta.role,
    location: siteMeta.location,
    studio: siteMeta.studio,
    email: siteMeta.email,
    emailDisplay: siteMeta.emailDisplay,
    social: { ...siteMeta.social },
    navEnabled: { ...siteMeta.navEnabled },
  },
  heroPortrait: DEFAULT_HERO_PORTRAIT,
  featuredSlides: [...DEFAULT_FEATURED_SLIDES],
  services: structuredClone(DEFAULT_SERVICES),
  testimonials: structuredClone(DEFAULT_TESTIMONIALS),
  about: {
    introImage: "/images/me-working.jpg",
    photos: aboutPhotos.map((p) => ({ src: p.src, alt: p.alt })),
    skills: [...aboutSkills],
    tools: [...aboutTools],
    albums: [...aboutAlbums],
  },
  personalCategories: structuredClone(personalCategories),
  dictionaries: {
    en: structuredClone(dictionaries.en) as unknown as PortfolioDictionary,
    cs: structuredClone(dictionaries.cs) as unknown as PortfolioDictionary,
  },
};

export const DEFAULT_PROJECTS: Project[] = projects.map((p, idx) => ({
  ...structuredClone(p),
  sortOrder: idx,
  hidden: Boolean(p.hidden),
}));

export const DEFAULT_ARTICLES: Article[] = articles.map((a, idx) => ({
  ...structuredClone(a),
  sortOrder: idx,
  hidden: false,
}));

function buildPersonalItems(): PersonalItemDoc[] {
  const result: PersonalItemDoc[] = [];
  const categoryMap: Array<{ key: string; categoryId: PersonalCategoryId }> = [
    { key: "personal-photography", categoryId: "photography" },
    { key: "personal-2d", categoryId: "2d" },
    { key: "personal-3d", categoryId: "3d" },
  ];

  const validTags = new Set<PersonalFilterTag>([
    "sport",
    "people",
    "nature",
    "product",
    "other",
  ]);

  for (const mapping of categoryMap) {
    const list: GalleryItem[] = galleries[mapping.key] ?? [];
    list.forEach((item, index) => {
      if (item.type === "ambient" || item.type === "comparison") return;
      const rawCat =
        "category" in item && typeof item.category === "string"
          ? (item.category as PersonalFilterTag)
          : undefined;
      result.push({
        id: `${mapping.categoryId}-${String(index + 1).padStart(3, "0")}`,
        categoryId: mapping.categoryId,
        filterTag:
          rawCat && validTags.has(rawCat)
            ? rawCat
            : mapping.categoryId === "photography"
              ? "other"
              : undefined,
        sortOrder: index,
        type: item.type === "video" ? "video" : "image",
        src: item.src,
        alt: "alt" in item && item.alt ? item.alt : undefined,
        caption: item.caption,
        width: "width" in item ? item.width : undefined,
        height: "height" in item ? item.height : undefined,
        hidden: false,
      });
    });
  }

  return result;
}

export const DEFAULT_PERSONAL_ITEMS: PersonalItemDoc[] = buildPersonalItems();
