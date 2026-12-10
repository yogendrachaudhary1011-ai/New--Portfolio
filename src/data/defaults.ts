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
    title: { en: "UI & Visual Design", ne: "UI र भिजुअल डिजाइन" },
    description: {
      en: "High-fidelity interfaces, responsive web and mobile layouts, typography, color theory, and grid systems designed to feel functional, clean, and cohesive.",
      ne: "कार्यात्मक, स्पष्ट र आकर्षक देखिने हाई-फिडेलिटी इन्टरफेस, रेस्पोन्सिभ वेब र मोबाइल लेआउट, टाइपोग्राफी, रङ प्रणाली र ग्रिड सिस्टम।",
    },
  },
  {
    index: "02",
    title: { en: "UX Research & Flows", ne: "UX अनुसन्धान र युजर फ्लो" },
    description: {
      en: "User research, personas, journey mapping, information architecture, and wireframes that simplify multi-step registration, booking, and SaaS workflows.",
      ne: "बहु-चरण दर्ता, बुकिङ र SaaS कार्यप्रवाहलाई सरल बनाउने युजर रिसर्च, पर्सोना, जर्नी म्यापिङ, इन्फर्मेसन आर्किटेक्चर र वायरफ्रेम।",
    },
  },
  {
    index: "03",
    title: { en: "Design Systems", ne: "डिजाइन प्रणाली" },
    description: {
      en: "Scalable Figma component libraries, reusable variants, design tokens, and complete edge states—empty, pending, locked, and error—for consistent growth.",
      ne: "निरन्तर र स्केलेबल विकासका लागि Figma कम्पोनेन्ट लाइब्रेरी, पुनः प्रयोग हुने भेरिएन्ट र empty, pending, locked तथा error जस्ता सम्पूर्ण इन्टरफेस अवस्थाहरू।",
    },
  },
  {
    index: "04",
    title: { en: "B2B SaaS Workflows", ne: "B2B SaaS कार्यप्रवाह" },
    description: {
      en: "Structuring data-heavy modules including structured tables, filters, role permissions, document verification, and safe confirmations for irreversible actions.",
      ne: "डेटा तालिका, फिल्टर, युजर रोल र अनुमति, डकुमेन्ट प्रमाणीकरण र संवेदनशील कार्यका लागि स्पष्ट कन्फर्मेसन ढाँचासहितका जटिल मोड्युलहरूको संरचना।",
    },
  },
  {
    index: "05",
    title: { en: "Usability & Prototyping", ne: "प्रोटोटाइपिङ र परीक्षण" },
    description: {
      en: "Interactive Figma prototypes, accessibility checks, and usability reviews that validate screen layouts and interaction patterns prior to engineering.",
      ne: "विकासअघि नै स्क्रिन लेआउट र अन्तरक्रिया शैली प्रमाणित गर्न अन्तरक्रियात्मक Figma प्रोटोटाइप, पहुँचयोग्यता (Accessibility) र युजेबिलिटी परीक्षण।",
    },
  },
  {
    index: "06",
    title: { en: "AI-Assisted Handoff", ne: "AI-सहायक डिजाइन र ह्यान्डअफ" },
    description: {
      en: "Using Claude, ChatGPT, and Figma AI alongside structured documentation to speed up UX synthesis, content structure, and developer collaboration.",
      ne: "UX अनुसन्धान, डिजाइन डकुमेन्टेसन, कन्टेन्ट संरचना र डेभलपरहरूसँगको सहकार्य छिटो र सटीक बनाउन Claude, ChatGPT र Figma AI को प्रयोग।",
    },
  },
];

export const DEFAULT_TESTIMONIALS: TestimonialItem[] = [];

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
    languagesEnabled: { ...siteMeta.languagesEnabled },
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
    ne: structuredClone(dictionaries.ne) as unknown as PortfolioDictionary,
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
