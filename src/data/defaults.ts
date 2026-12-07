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
    title: { en: "Product design", ne: "प्रोडक्ट डिजाइन" },
    description: {
      en: "End-to-end UX and UI for digital products — from early concepts and user flows to polished interfaces ready to ship. I focus on clarity, structure and details that make products easier to use.",
      ne: "डिजिटल प्रोडक्टका लागि सुरुदेखि अन्त्यसम्मको UX र UI डिजाइन — प्रारम्भिक अवधारणा र युजर फ्लोदेखि विकासका लागि तयार परिष्कृत इन्टरफेससम्म। म स्पष्टता, संरचना र प्रयोग सहज बनाउने सूक्ष्म विवरणमा ध्यान दिन्छु।",
    },
  },
  {
    index: "02",
    title: { en: "Design systems", ne: "डिजाइन प्रणाली" },
    description: {
      en: "Scalable design systems with clear foundations, reusable components and practical documentation. Built to support both designers and developers, so the system stays useful beyond handoff.",
      ne: "स्पष्ट आधार, पुनः प्रयोग गर्न मिल्ने कम्पोनेन्ट र व्यावहारिक डकुमेन्टेसनसहितका विस्तारयोग्य डिजाइन प्रणाली। डिजाइनर र डेभलपर दुवैलाई सहयोग पुग्ने गरी निर्माण गरिएको, ताकि हस्तान्तरणपछि पनि प्रणाली उपयोगी रहोस्।",
    },
  },
  {
    index: "03",
    title: { en: "Interface direction", ne: "इन्टरफेस दिशा" },
    description: {
      en: "Visual direction for digital products that need a distinct and consistent presence. From typography and motion to imagery and UI details, I help shape interfaces that feel cohesive and memorable.",
      ne: "विशिष्ट र एकरूप पहिचान चाहने डिजिटल प्रोडक्टका लागि भिजुअल दिशा। टाइपोग्राफी र मोसनदेखि तस्बिर र UI विवरणसम्म, एकरूप र स्मरणीय इन्टरफेस आकार दिन मद्दत गर्छु।",
    },
  },
  {
    index: "04",
    title: { en: "Web design", ne: "वेब डिजाइन" },
    description: {
      en: "Thoughtful websites for studios, founders and brands — with a strong sense of typography, structure and visual clarity. Designed to feel considered, expressive and easy to navigate.",
      ne: "स्टुडियो, संस्थापक र ब्रान्डका लागि विचारशील वेबसाइटहरू — टाइपोग्राफी, संरचना र दृश्य स्पष्टताको बलियो आधारसहित। सोचविचार गरिएको, प्रभावशाली र नेभिगेट गर्न सहज हुने गरी डिजाइन गरिएको।",
    },
  },
  {
    index: "05",
    title: { en: "Brand identity", ne: "ब्रान्ड पहिचान" },
    description: {
      en: "Visual identities and brand systems for digital products and modern businesses. Usually developed alongside the product, so brand and interface feel like one coherent experience.",
      ne: "डिजिटल प्रोडक्ट र आधुनिक व्यवसायका लागि भिजुअल आइडेन्टिटी र ब्रान्ड प्रणाली। सामान्यतया प्रोडक्टसँगै विकास गरिन्छ, ताकि ब्रान्ड र इन्टरफेस एउटै एकीकृत अनुभव जस्तो लागोस्।",
    },
  },
  {
    index: "06",
    title: { en: "Advisory & audits", ne: "परामर्श र अडिट" },
    description: {
      en: "Focused design support for teams that need an outside perspective. UX/UI reviews, design system audits and hands-on feedback to identify gaps, sharpen decisions and move work forward.",
      ne: "बाहिरी दृष्टिकोण चाहिने टिमहरूका लागि लक्षित डिजाइन सहयोग। कमजोरी पत्ता लगाउन, निर्णय तिखार्न र काम अघि बढाउन UX/UI समीक्षा, डिजाइन प्रणाली अडिट र व्यावहारिक सुझाव।",
    },
  },
];

export const DEFAULT_TESTIMONIALS: TestimonialItem[] = [
  {
    quote: {
      en: "I’ve been working with Kristián for over two years, and he always delivers top-notch work. He has contributed to the creation of the visual identity, graphic materials, animations, and 3D designs for our virtual F1 league, and his work has had a significant impact on the growth and perception of the entire community. I appreciate his prompt communication, creativity, technical precision, and ability to deliver high-quality results even under tight deadlines. I can wholeheartedly recommend working with him.",
      ne: "म विगत दुई वर्षभन्दा बढी समयदेखि क्रिस्टियानसँग काम गरिरहेको छु, र उनले सधैं उत्कृष्ट स्तरको काम दिन्छन्। हाम्रो भर्चुअल F1 लिगका लागि भिजुअल आइडेन्टिटी, ग्राफिक सामग्री, एनिमेसन र 3D डिजाइन निर्माणमा उनले महत्त्वपूर्ण योगदान दिएका छन्, जसले सम्पूर्ण समुदायको वृद्धि र पहिचानमा ठूलो प्रभाव पारेको छ। उनको छिटो संवाद, सिर्जनशीलता, प्राविधिक सूक्ष्मता र कडा समयसीमाभित्र पनि उच्च गुणस्तरको काम दिने क्षमताको म प्रशंसा गर्छु। म उनलाई पूर्ण विश्वासका साथ सिफारिस गर्छु।",
    },
    author: "Tomáš Šmaha",
    affiliations: [
      { en: "IT Specialist, Škoda Auto a.s.", ne: "IT विशेषज्ञ, Škoda Auto a.s." },
      { en: "Owner, ForteXxGaming League", ne: "संस्थापक, ForteXxGaming League" },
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
