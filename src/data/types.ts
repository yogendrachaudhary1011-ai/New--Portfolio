export type Locale = "en" | "ne";

export interface Localized<T = string> {
  en: T;
  ne: T;
}

export type MaybeLocalized<T = string> = T | Localized<T>;

export type AspectRatio = "16/9" | "4/3" | "3/4" | "1/1" | "21/9";

export interface ImageGalleryItem {
  type?: "image";
  src: string;
  alt?: string;
  caption?: string;
  aspect?: AspectRatio;
  span?: "full" | "half";
  slot?: string;
  category?: string;
  width?: number;
  height?: number;
}

export interface VideoGalleryItem {
  type: "video";
  src: string;
  url?: string;
  caption?: string;
  span?: "full" | "half";
  slot?: string;
}

export interface ComparisonGalleryItem {
  type: "comparison";
  before: string;
  after: string;
  beforeAlt?: string;
  afterAlt?: string;
  beforeLabel?: string;
  afterLabel?: string;
  caption?: string;
  span?: "full" | "half";
  slot?: string;
}

export interface AmbientSceneGalleryItem {
  type: "ambient";
  src?: string;
  alt?: string;
  caption?: string;
  aspect?: AspectRatio;
  span?: "full" | "half";
  slot?: string;
}

export type GalleryItem =
  | ImageGalleryItem
  | VideoGalleryItem
  | ComparisonGalleryItem
  | AmbientSceneGalleryItem;

export interface ProjectDecision {
  label: Localized<string>;
  body: Localized<string>;
}

export interface ProjectCTA {
  href: string;
  label: Localized<string>;
}

export interface ProjectSection {
  slot?: string;
  heading: Localized<string>;
  body?: Localized<string[]>;
  decisions?: ProjectDecision[];
  cta?: ProjectCTA;
  stats?: Array<{
    value: MaybeLocalized<string>;
    label: Localized<string>;
  }>;
}

export type ProjectTag = "ux-ui" | "branding";

export interface Project {
  slug: string;
  sortOrder?: number;
  tags: ProjectTag[];
  title: MaybeLocalized<string>;
  category: string;
  tileDescription?: Localized<string>;
  year?: string;
  role?: string;
  client?: string;
  image: string;
  imageAlt?: string;
  imageObjectClassName?: string;
  imageObjectPosition?: string;
  aspect?: string;
  accent?: string;
  accentTag?: string;
  featured?: boolean;
  tileOnly?: boolean;
  homepageHidden?: boolean;
  hidden?: boolean;
  caseStudyComing?: boolean;
  showreel?: string[];
  summary?: Localized<string>;
  sections?: ProjectSection[];
  gallery?: GalleryItem[];
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface Article {
  slug: string;
  sortOrder?: number;
  title: Localized<string>;
  description: Localized<string>;
  image: string;
  imageAlt?: string;
  imageObjectPosition?: string;
  date?: string;
  height?: string;
  badge?: {
    src: string;
    alt: string;
  };
  summary?: Localized<string>;
  body?: Localized<string[]>;
  sections?: ProjectSection[];
  gallery?: GalleryItem[];
  hidden?: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface PersonalCategoryData {
  id: string;
  title: Localized<string>;
  intro?: Localized<string>;
  cover: string;
  coverAlt?: Localized<string>;
  galleryKey: string;
}

export type PersonalCategoryId = "photography" | "2d" | "3d";
export type PersonalFilterTag = "sport" | "people" | "nature" | "product" | "other";

export interface PersonalItemDoc {
  id: string;
  categoryId: PersonalCategoryId;
  filterTag?: PersonalFilterTag;
  sortOrder: number;
  type: "image" | "video";
  src: string;
  alt?: string;
  caption?: string;
  width?: number;
  height?: number;
  hidden: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface SiteMetaConfig {
  name: string;
  role: string;
  location: string;
  studio: string;
  email: string;
  emailDisplay: string;
  social: {
    linkedin: string;
    behance: string;
    dribbble: string;
  };
  navEnabled: {
    work: boolean;
    personal: boolean;
    about: boolean;
    contact: boolean;
  };
  languagesEnabled: {
    en: boolean;
    ne: boolean;
  };
  seededCollections?: {
    projects?: boolean;
    articles?: boolean;
    personalItems?: boolean;
  };
}

export interface ServiceItem {
  index: string;
  title: Localized<string>;
  description: Localized<string>;
}

export interface TestimonialItem {
  quote: Localized<string>;
  author: string;
  affiliations: Array<Localized<string>>;
}

export interface AboutPhoto {
  src: string;
  alt: string;
}

export interface AboutDataConfig {
  introImage: string;
  photos: AboutPhoto[];
  skills: string[];
  tools: string[];
  albums: string[];
}

export interface AboutSectionCopy {
  heading: string;
  paragraphs: string[];
  image?: {
    src: string;
    alt: string;
  };
}

export interface PortfolioDictionary {
  nav: {
    work: string;
    personal: string;
    about: string;
    contact: string;
    role: string;
    openMenu: string;
    closeMenu: string;
  };
  personal: {
    eyebrow: string;
    title: string;
    lede: string;
    enter: string;
    pieces: string;
    back: string;
    empty: string;
    filters: {
      all: string;
      sport: string;
      people: string;
      nature: string;
      product: string;
      other: string;
    };
  };
  hero: {
    beforePlace: string;
    place: string;
    afterPlace: string;
    rest: string[];
    meta: {
      basedLabel: string;
      based: string;
      focusLabel: string;
      focus: string;
      languagesLabel: string;
      languages: string;
      openForLabel: string;
      openFor: string;
    };
  };
  work: {
    filterAll: string;
    filterLabels: {
      "ux-ui": string;
      branding: string;
    };
    pageHeading: string;
    pageIntro: string;
    moreProjects: string;
    viewProject: string;
    comingSoon: string;
    metaLabels: {
      scope: string;
      role: string;
      client: string;
      year: string;
    };
    comparisonDefaults: {
      before: string;
      after: string;
    };
  };
  articles: {
    moreArticles: string;
  };
  about: {
    intro: {
      heading: string;
      paragraphs: string[];
      imageAlt: string;
    };
    sections: AboutSectionCopy[];
    skills: {
      skillsHeading: string;
      toolsHeading: string;
      sectionLabel: string;
    };
    music: {
      heading: string;
    };
  };
  home: {
    selectedWork: string;
    kindWords: string;
    thingsWorthSharing: string;
    scrollLeft: string;
    scrollRight: string;
    playSlideshow: string;
    pauseSlideshow: string;
    services: {
      heading: string;
      ctaLine: string;
      ctaButton: string;
    };
  };
  emailCta: {
    kicker: string;
  };
  footer: {
    designedBy: string;
    prague: string;
    privacy: string;
  };
  contact: {
    heading: string;
    intro: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    subjectLabel: string;
    subjectPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submit: string;
    sending: string;
    consentPrefix: string;
    privacyLink: string;
    consentSuffix: string;
    errors: {
      name: string;
      email: string;
      emailInvalid: string;
      message: string;
    };
    toast: {
      success: string;
      genericError: string;
      networkError: string;
    };
  };
  privacy: {
    eyebrow: string;
    title: string;
    lastUpdated: string;
    intro: string;
    dataControllerHeading: string;
    dataControllerPrefix: string;
    dataControllerSuffix: string;
    dataProcessedHeading: string;
    contactFormSubheading: string;
    contactFormPara1BeforeLink: string;
    contactFormPara1Mid: string;
    contactFormPara1AfterEmail: string;
    contactFormLawfulBasis: string;
    cookiesSubheading: string;
    cookiesBody: string;
    retentionHeading: string;
    retentionBody: string;
    rightsHeading: string;
    rightsIntro: string;
    rightsItems: string[];
    rightsComplaintPrefix: string;
    rightsComplaintAuthority: string;
    rightsComplaintUrl: string;
    rightsContactPrefix: string;
    rightsContactSuffix: string;
    changesHeading: string;
    changesBody: string;
  };
}

export interface SiteConfigData {
  siteMeta: SiteMetaConfig;
  heroPortrait: string;
  featuredSlides: string[];
  services: ServiceItem[];
  testimonials: TestimonialItem[];
  about: AboutDataConfig;
  personalCategories: PersonalCategoryData[];
  dictionaries: {
    en: PortfolioDictionary;
    ne: PortfolioDictionary;
  };
  updatedBy?: string;
  updatedAt?: unknown;
}

export type ContactMessageStatus = "new" | "read" | "replied" | "archived";

export interface ContactMessageDoc {
  id: string;
  name: string;
  email: string;
  subject?: string;
  message: string;
  locale?: Locale;
  status: ContactMessageStatus;
  adminNote?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface AdminUserDoc {
  uid: string;
  email: string;
  displayName?: string;
  role: "admin";
  addedBy?: string;
  createdAt?: unknown;
}

export interface MediaAssetDoc {
  id: string;
  dataUrl: string;
  mimeType: string;
  fileName: string;
  byteSize: number;
  width?: number;
  height?: number;
  uploadedBy: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}
