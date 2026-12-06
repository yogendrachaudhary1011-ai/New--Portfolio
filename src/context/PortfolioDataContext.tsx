import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from "firebase/auth";
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from "firebase/firestore";
import {
  DEFAULT_ARTICLES,
  DEFAULT_PERSONAL_ITEMS,
  DEFAULT_PROJECTS,
  DEFAULT_SITE_CONFIG,
} from "../data/defaults";
import type {
  AdminUserDoc,
  Article,
  ContactMessageDoc,
  ContactMessageStatus,
  GalleryItem,
  Locale,
  PersonalCategoryId,
  PersonalItemDoc,
  Project,
  SiteConfigData,
} from "../data/types";
import {
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
  PRIMARY_ADMIN_EMAIL,
} from "../firebase";

function stripUndefined<T>(value: T): T {
  if (Array.isArray(value)) {
    return value.map((v) => stripUndefined(v)) as unknown as T;
  }
  if (value !== null && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      if (v !== undefined) {
        out[k] = stripUndefined(v);
      }
    }
    return out as T;
  }
  return value;
}

export function sanitizeSlugId(raw: string): string {
  const cleaned = raw
    .trim()
    .toLowerCase()
    .replace(/[^a-zA-Z0-9_-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 120);
  return cleaned || `item-${Date.now()}`;
}

function clampStr(val: string | undefined, max: number): string | undefined {
  if (val === undefined) return undefined;
  return val.trim().slice(0, max);
}

function clampLocalized(
  val: { en: string; cs: string } | undefined,
  max: number
): { en: string; cs: string } | undefined {
  if (!val) return undefined;
  return {
    en: String(val.en ?? "").trim().slice(0, max),
    cs: String(val.cs ?? "").trim().slice(0, max),
  };
}

function mergeSiteConfig(partial: Partial<SiteConfigData> | undefined): SiteConfigData {
  if (!partial) return DEFAULT_SITE_CONFIG;
  return {
    siteMeta: {
      ...DEFAULT_SITE_CONFIG.siteMeta,
      ...(partial.siteMeta ?? {}),
      social: {
        ...DEFAULT_SITE_CONFIG.siteMeta.social,
        ...(partial.siteMeta?.social ?? {}),
      },
      navEnabled: {
        ...DEFAULT_SITE_CONFIG.siteMeta.navEnabled,
        ...(partial.siteMeta?.navEnabled ?? {}),
      },
    },
    heroPortrait: partial.heroPortrait || DEFAULT_SITE_CONFIG.heroPortrait,
    featuredSlides:
      Array.isArray(partial.featuredSlides) && partial.featuredSlides.length > 0
        ? partial.featuredSlides
        : DEFAULT_SITE_CONFIG.featuredSlides,
    services:
      Array.isArray(partial.services) && partial.services.length > 0
        ? partial.services
        : DEFAULT_SITE_CONFIG.services,
    testimonials:
      Array.isArray(partial.testimonials)
        ? partial.testimonials
        : DEFAULT_SITE_CONFIG.testimonials,
    about: {
      introImage: partial.about?.introImage || DEFAULT_SITE_CONFIG.about.introImage,
      photos: partial.about?.photos ?? DEFAULT_SITE_CONFIG.about.photos,
      skills: partial.about?.skills ?? DEFAULT_SITE_CONFIG.about.skills,
      tools: partial.about?.tools ?? DEFAULT_SITE_CONFIG.about.tools,
      albums: partial.about?.albums ?? DEFAULT_SITE_CONFIG.about.albums,
    },
    personalCategories:
      Array.isArray(partial.personalCategories) && partial.personalCategories.length > 0
        ? partial.personalCategories
        : DEFAULT_SITE_CONFIG.personalCategories,
    dictionaries: {
      en: {
        ...DEFAULT_SITE_CONFIG.dictionaries.en,
        ...(partial.dictionaries?.en ?? {}),
      },
      cs: {
        ...DEFAULT_SITE_CONFIG.dictionaries.cs,
        ...(partial.dictionaries?.cs ?? {}),
      },
    },
    updatedBy: partial.updatedBy,
    updatedAt: partial.updatedAt,
  };
}

function sanitizeProjectForWrite(
  project: Project,
  existingCreatedAt?: unknown
): Record<string, unknown> {
  const slug = sanitizeSlugId(project.slug);
  const title =
    typeof project.title === "string"
      ? project.title.trim().slice(0, 200) || "Untitled Project"
      : {
          en: (project.title.en ?? "").trim().slice(0, 200) || "Untitled Project",
          cs: (project.title.cs ?? "").trim().slice(0, 200) || "Bez názvu",
        };

  return stripUndefined({
    slug,
    sortOrder: Number.isFinite(project.sortOrder) ? Number(project.sortOrder) : 0,
    tags: (project.tags ?? []).slice(0, 10),
    title,
    category: (project.category ?? "").trim().slice(0, 120) || "UX/UI",
    tileDescription: project.tileDescription
      ? clampLocalized(project.tileDescription, 500)
      : undefined,
    year: clampStr(project.year, 32) || undefined,
    role: clampStr(project.role, 160) || undefined,
    client: clampStr(project.client, 160) || undefined,
    image: (project.image ?? "").trim().slice(0, 1000) || "/images/eqvista/eqvista_thumbnail.jpg",
    imageAlt: clampStr(project.imageAlt, 300) || undefined,
    imageObjectClassName: clampStr(project.imageObjectClassName, 120) || undefined,
    imageObjectPosition: clampStr(project.imageObjectPosition, 64) || undefined,
    aspect: clampStr(project.aspect, 24) || undefined,
    accent: clampStr(project.accent, 64) || undefined,
    accentTag: clampStr(project.accentTag, 80) || undefined,
    featured: Boolean(project.featured),
    tileOnly: Boolean(project.tileOnly),
    homepageHidden: Boolean(project.homepageHidden),
    hidden: Boolean(project.hidden),
    caseStudyComing: Boolean(project.caseStudyComing),
    showreel:
      project.showreel && project.showreel.length > 0
        ? project.showreel.slice(0, 30).map((s) => s.trim().slice(0, 1000))
        : undefined,
    summary: project.summary ? clampLocalized(project.summary, 800) : undefined,
    sections: project.sections ? project.sections.slice(0, 25) : undefined,
    gallery: project.gallery ? project.gallery.slice(0, 50) : undefined,
    createdAt: existingCreatedAt ?? serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
}

function sanitizeArticleForWrite(
  article: Article,
  existingCreatedAt?: unknown
): Record<string, unknown> {
  const slug = sanitizeSlugId(article.slug);
  return stripUndefined({
    slug,
    sortOrder: Number.isFinite(article.sortOrder) ? Number(article.sortOrder) : 0,
    title: {
      en: (article.title?.en ?? "").trim().slice(0, 240) || "Untitled",
      cs: (article.title?.cs ?? "").trim().slice(0, 240) || "Bez názvu",
    },
    description: clampLocalized(article.description, 600) ?? { en: "", cs: "" },
    image: (article.image ?? "").trim().slice(0, 1000) || "/images/articles/ferrari/ferrari1.png",
    imageAlt: clampStr(article.imageAlt, 300) || undefined,
    imageObjectPosition: clampStr(article.imageObjectPosition, 64) || undefined,
    date: clampStr(article.date, 32) || undefined,
    height: clampStr(article.height, 24) || undefined,
    badge:
      article.badge && article.badge.src.trim()
        ? {
            src: article.badge.src.trim().slice(0, 1000),
            alt: (article.badge.alt ?? "").trim().slice(0, 200),
          }
        : undefined,
    summary: article.summary ? clampLocalized(article.summary, 1000) : undefined,
    body: article.body
      ? {
          en: (article.body.en ?? []).slice(0, 40),
          cs: (article.body.cs ?? []).slice(0, 40),
        }
      : undefined,
    sections: article.sections ? article.sections.slice(0, 25) : undefined,
    gallery: article.gallery ? article.gallery.slice(0, 50) : undefined,
    hidden: Boolean(article.hidden),
    createdAt: existingCreatedAt ?? serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
}

function sanitizePersonalItemForWrite(
  item: PersonalItemDoc,
  existingCreatedAt?: unknown
): Record<string, unknown> {
  const src = item.src.trim().slice(0, 1000);
  if (!src) {
    throw new Error("Media URL / Path is required.");
  }
  return stripUndefined({
    categoryId: item.categoryId,
    filterTag: item.filterTag || undefined,
    sortOrder: Number.isFinite(item.sortOrder) ? Number(item.sortOrder) : 0,
    type: item.type === "video" ? "video" : "image",
    src,
    alt: clampStr(item.alt, 300) || undefined,
    caption: clampStr(item.caption, 500) || undefined,
    width:
      typeof item.width === "number" && item.width > 0 && item.width <= 20000
        ? item.width
        : undefined,
    height:
      typeof item.height === "number" && item.height > 0 && item.height <= 20000
        ? item.height
        : undefined,
    hidden: Boolean(item.hidden),
    createdAt: existingCreatedAt ?? serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
}

export interface PortfolioDataContextValue {
  siteConfig: SiteConfigData;
  projects: Project[];
  articles: Article[];
  personalItems: PersonalItemDoc[];
  getPersonalGallery: (categoryId: PersonalCategoryId) => GalleryItem[];
  loading: boolean;
  dataStatus: {
    siteConfigSeeded: boolean;
    projectsSeeded: boolean;
    articlesSeeded: boolean;
    personalSeeded: boolean;
  };
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  signInWithGoogle: () => Promise<void>;
  signOutUser: () => Promise<void>;
  refreshData: () => Promise<void>;
  saveSiteConfig: (config: SiteConfigData) => Promise<void>;
  upsertProject: (project: Project, previousSlug?: string) => Promise<void>;
  deleteProject: (slug: string) => Promise<void>;
  upsertArticle: (article: Article, previousSlug?: string) => Promise<void>;
  deleteArticle: (slug: string) => Promise<void>;
  upsertPersonalItem: (item: PersonalItemDoc) => Promise<void>;
  deletePersonalItem: (id: string) => Promise<void>;
  submitContactMessage: (input: {
    name: string;
    email: string;
    subject?: string;
    message: string;
    locale: Locale;
  }) => Promise<void>;
  fetchContactMessages: () => Promise<ContactMessageDoc[]>;
  updateContactMessage: (
    id: string,
    updates: { status: ContactMessageStatus; adminNote?: string }
  ) => Promise<void>;
  deleteContactMessage: (id: string) => Promise<void>;
  fetchAdmins: () => Promise<AdminUserDoc[]>;
  addAdmin: (input: {
    uid: string;
    email: string;
    displayName?: string;
  }) => Promise<void>;
  removeAdmin: (uid: string) => Promise<void>;
  seedDefaultPortfolio: () => Promise<{ writtenCount: number }>;
}

const PortfolioDataContext = createContext<PortfolioDataContextValue | null>(null);

export function PortfolioDataProvider({ children }: { children: ReactNode }) {
  const [siteConfig, setSiteConfig] = useState<SiteConfigData>(DEFAULT_SITE_CONFIG);
  const [projects, setProjects] = useState<Project[]>(DEFAULT_PROJECTS);
  const [articles, setArticles] = useState<Article[]>(DEFAULT_ARTICLES);
  const [personalItems, setPersonalItems] = useState<PersonalItemDoc[]>(
    DEFAULT_PERSONAL_ITEMS
  );
  const [loading, setLoading] = useState<boolean>(true);
  const [dataStatus, setDataStatus] = useState({
    siteConfigSeeded: false,
    projectsSeeded: false,
    articlesSeeded: false,
    personalSeeded: false,
  });

  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    let mounted = true;
    const unsub = onAuthStateChanged(
      auth,
      async (firebaseUser) => {
        if (!mounted) return;
        setUser(firebaseUser);
        if (!firebaseUser || !firebaseUser.emailVerified) {
          setIsAdmin(false);
          setAuthReady(true);
          return;
        }

        if (
          (firebaseUser.email ?? "").toLowerCase() ===
          PRIMARY_ADMIN_EMAIL.toLowerCase()
        ) {
          setIsAdmin(true);
          setAuthReady(true);
          return;
        }

        try {
          const adminSnap = await getDoc(doc(db, "admins", firebaseUser.uid));
          if (mounted) {
            setIsAdmin(adminSnap.exists());
          }
        } catch {
          if (mounted) {
            setIsAdmin(false);
          }
        } finally {
          if (mounted) {
            setAuthReady(true);
          }
        }
      },
      () => {
        if (mounted) {
          setIsAdmin(false);
          setAuthReady(true);
        }
      }
    );
    const safetyTimer = window.setTimeout(() => {
      if (mounted) {
        setAuthReady(true);
      }
    }, 4000);
    return () => {
      mounted = false;
      window.clearTimeout(safetyTimer);
      unsub();
    };
  }, []);

  const refreshData = useCallback(async () => {
    setLoading(true);
    try {
      // 1. SiteConfig
      const configPath = "siteConfig/main";
      let configSeeded = false;
      try {
        const cfgSnap = await getDoc(doc(db, "siteConfig", "main"));
        if (cfgSnap.exists()) {
          configSeeded = true;
          setSiteConfig(mergeSiteConfig(cfgSnap.data() as Partial<SiteConfigData>));
        } else {
          setSiteConfig(DEFAULT_SITE_CONFIG);
        }
      } catch (err) {
        handleFirestoreError(err, OperationType.GET, configPath);
      }

      // 2. Projects
      let projectsSeeded = false;
      const projectsPath = "projects";
      try {
        const q = isAdmin
          ? query(collection(db, "projects"), limit(100))
          : query(
              collection(db, "projects"),
              where("hidden", "==", false),
              limit(100)
            );
        const snap = await getDocs(q);
        if (!snap.empty) {
          projectsSeeded = true;
          const loaded = snap.docs
            .map((d) => d.data() as Project)
            .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0));
          setProjects(loaded);
        } else {
          setProjects(DEFAULT_PROJECTS);
        }
      } catch (err) {
        handleFirestoreError(err, OperationType.LIST, projectsPath);
      }

      // 3. Articles
      let articlesSeeded = false;
      const articlesPath = "articles";
      try {
        const q = isAdmin
          ? query(collection(db, "articles"), limit(100))
          : query(
              collection(db, "articles"),
              where("hidden", "==", false),
              limit(100)
            );
        const snap = await getDocs(q);
        if (!snap.empty) {
          articlesSeeded = true;
          const loaded = snap.docs
            .map((d) => d.data() as Article)
            .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0));
          setArticles(loaded);
        } else {
          setArticles(DEFAULT_ARTICLES);
        }
      } catch (err) {
        handleFirestoreError(err, OperationType.LIST, articlesPath);
      }

      // 4. Personal Items
      let personalSeeded = false;
      const personalPath = "personalItems";
      try {
        const q = isAdmin
          ? query(collection(db, "personalItems"), limit(250))
          : query(
              collection(db, "personalItems"),
              where("hidden", "==", false),
              limit(250)
            );
        const snap = await getDocs(q);
        if (!snap.empty) {
          personalSeeded = true;
          const loaded = snap.docs
            .map((d) => ({
              ...(d.data() as Omit<PersonalItemDoc, "id">),
              id: d.id,
            }))
            .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0));
          setPersonalItems(loaded);
        } else {
          setPersonalItems(DEFAULT_PERSONAL_ITEMS);
        }
      } catch (err) {
        handleFirestoreError(err, OperationType.LIST, personalPath);
      }

      setDataStatus({
        siteConfigSeeded: configSeeded,
        projectsSeeded,
        articlesSeeded,
        personalSeeded,
      });
    } finally {
      setLoading(false);
    }
  }, [isAdmin]);

  useEffect(() => {
    if (!authReady) return;
    void refreshData().catch(() => {
      // Fallback defaults remain active if Firestore is unreachable
    });
  }, [authReady, refreshData]);

  const signInWithGoogle = useCallback(async () => {
    await signInWithPopup(auth, googleProvider);
  }, []);

  const signOutUser = useCallback(async () => {
    await signOut(auth);
  }, []);

  const getPersonalGallery = useCallback(
    (categoryId: PersonalCategoryId): GalleryItem[] => {
      return personalItems
        .filter((item) => item.categoryId === categoryId && !item.hidden)
        .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
        .map((item) => {
          if (item.type === "video") {
            return {
              type: "video",
              src: item.src,
              caption: item.caption,
            };
          }
          return {
            type: "image",
            src: item.src,
            alt: item.alt,
            caption: item.caption,
            category: item.filterTag,
            width: item.width,
            height: item.height,
          };
        });
    },
    [personalItems]
  );

  const saveSiteConfig = useCallback(async (config: SiteConfigData) => {
    const uid = auth.currentUser?.uid;
    if (!uid) throw new Error("Not authenticated.");
    const path = "siteConfig/main";
    const safeHeroPortrait =
      config.heroPortrait.trim().slice(0, 1000) ||
      DEFAULT_SITE_CONFIG.heroPortrait;
    const safeConfig: SiteConfigData = {
      ...config,
      heroPortrait: safeHeroPortrait,
      featuredSlides: config.featuredSlides
        .slice(0, 30)
        .map((s) => s.trim().slice(0, 1000))
        .filter(Boolean),
      services: config.services.slice(0, 24),
      testimonials: config.testimonials.slice(0, 30),
      personalCategories: config.personalCategories.slice(0, 12),
      dictionaries: {
        en: config.dictionaries.en,
        cs: config.dictionaries.cs,
      },
    };
    const payload = stripUndefined({
      siteMeta: safeConfig.siteMeta,
      heroPortrait: safeConfig.heroPortrait,
      featuredSlides: safeConfig.featuredSlides,
      services: safeConfig.services,
      testimonials: safeConfig.testimonials,
      about: safeConfig.about,
      personalCategories: safeConfig.personalCategories,
      dictionaries: safeConfig.dictionaries,
      updatedBy: uid,
      updatedAt: serverTimestamp(),
    });
    try {
      await setDoc(doc(db, "siteConfig", "main"), payload);
      setSiteConfig(mergeSiteConfig(safeConfig));
      setDataStatus((prev) => ({ ...prev, siteConfigSeeded: true }));
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, path);
    }
  }, []);

  const ensureProjectsMaterialized = useCallback(async () => {
    const probe = await getDocs(query(collection(db, "projects"), limit(1)));
    if (!probe.empty) return;
    const batch = writeBatch(db);
    for (const proj of DEFAULT_PROJECTS) {
      const slug = sanitizeSlugId(proj.slug);
      batch.set(
        doc(db, "projects", slug),
        sanitizeProjectForWrite({ ...proj, slug })
      );
    }
    await batch.commit();
  }, []);

  const ensureArticlesMaterialized = useCallback(async () => {
    const probe = await getDocs(query(collection(db, "articles"), limit(1)));
    if (!probe.empty) return;
    const batch = writeBatch(db);
    for (const art of DEFAULT_ARTICLES) {
      const slug = sanitizeSlugId(art.slug);
      batch.set(
        doc(db, "articles", slug),
        sanitizeArticleForWrite({ ...art, slug })
      );
    }
    await batch.commit();
  }, []);

  const ensurePersonalMaterialized = useCallback(async () => {
    const probe = await getDocs(query(collection(db, "personalItems"), limit(1)));
    if (!probe.empty) return;
    const CHUNK_SIZE = 400;
    for (let i = 0; i < DEFAULT_PERSONAL_ITEMS.length; i += CHUNK_SIZE) {
      const batch = writeBatch(db);
      const slice = DEFAULT_PERSONAL_ITEMS.slice(i, i + CHUNK_SIZE);
      for (const pItem of slice) {
        const id = sanitizeSlugId(pItem.id);
        batch.set(
          doc(db, "personalItems", id),
          sanitizePersonalItemForWrite({ ...pItem, id })
        );
      }
      await batch.commit();
    }
  }, []);

  const upsertProject = useCallback(
    async (project: Project, previousSlug?: string) => {
      const slug = sanitizeSlugId(project.slug);
      const path = `projects/${slug}`;
      try {
        await ensureProjectsMaterialized();
        const ref = doc(db, "projects", slug);
        const existingSnap = await getDoc(ref);
        const existingCreatedAt = existingSnap.exists()
          ? existingSnap.data().createdAt
          : undefined;
        const payload = sanitizeProjectForWrite(
          { ...project, slug },
          existingCreatedAt
        );
        await setDoc(ref, payload);

        if (previousSlug && previousSlug !== slug) {
          await deleteDoc(doc(db, "projects", previousSlug));
        }
        await refreshData();
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, path);
      }
    },
    [ensureProjectsMaterialized, refreshData]
  );

  const deleteProject = useCallback(
    async (slug: string) => {
      const path = `projects/${slug}`;
      try {
        await ensureProjectsMaterialized();
        await deleteDoc(doc(db, "projects", slug));
        await refreshData();
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, path);
      }
    },
    [ensureProjectsMaterialized, refreshData]
  );

  const upsertArticle = useCallback(
    async (article: Article, previousSlug?: string) => {
      const slug = sanitizeSlugId(article.slug);
      const path = `articles/${slug}`;
      try {
        await ensureArticlesMaterialized();
        const ref = doc(db, "articles", slug);
        const existingSnap = await getDoc(ref);
        const existingCreatedAt = existingSnap.exists()
          ? existingSnap.data().createdAt
          : undefined;
        const payload = sanitizeArticleForWrite(
          { ...article, slug },
          existingCreatedAt
        );
        await setDoc(ref, payload);

        if (previousSlug && previousSlug !== slug) {
          await deleteDoc(doc(db, "articles", previousSlug));
        }
        await refreshData();
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, path);
      }
    },
    [ensureArticlesMaterialized, refreshData]
  );

  const deleteArticle = useCallback(
    async (slug: string) => {
      const path = `articles/${slug}`;
      try {
        await ensureArticlesMaterialized();
        await deleteDoc(doc(db, "articles", slug));
        await refreshData();
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, path);
      }
    },
    [ensureArticlesMaterialized, refreshData]
  );

  const upsertPersonalItem = useCallback(
    async (item: PersonalItemDoc) => {
      const id = sanitizeSlugId(item.id);
      const path = `personalItems/${id}`;
      try {
        await ensurePersonalMaterialized();
        const ref = doc(db, "personalItems", id);
        const existingSnap = await getDoc(ref);
        const existingCreatedAt = existingSnap.exists()
          ? existingSnap.data().createdAt
          : undefined;
        const payload = sanitizePersonalItemForWrite(item, existingCreatedAt);
        await setDoc(ref, payload);
        await refreshData();
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, path);
      }
    },
    [ensurePersonalMaterialized, refreshData]
  );

  const deletePersonalItem = useCallback(
    async (id: string) => {
      const path = `personalItems/${id}`;
      try {
        await ensurePersonalMaterialized();
        await deleteDoc(doc(db, "personalItems", id));
        await refreshData();
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, path);
      }
    },
    [ensurePersonalMaterialized, refreshData]
  );

  const submitContactMessage = useCallback(
    async (input: {
      name: string;
      email: string;
      subject?: string;
      message: string;
      locale: Locale;
    }) => {
      const rand = Math.random().toString(36).slice(2, 8);
      const messageId = `msg_${Date.now()}_${rand}`;
      const path = `contactMessages/${messageId}`;
      const payload = stripUndefined({
        name: input.name.trim().slice(0, 120),
        email: input.email.trim().slice(0, 254),
        subject: input.subject?.trim()
          ? input.subject.trim().slice(0, 200)
          : undefined,
        message: input.message.trim().slice(0, 5000),
        locale: input.locale,
        status: "new" as const,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      try {
        await setDoc(doc(db, "contactMessages", messageId), payload);
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, path);
      }
    },
    []
  );

  const fetchContactMessages = useCallback(async (): Promise<ContactMessageDoc[]> => {
    const path = "contactMessages";
    try {
      const snap = await getDocs(query(collection(db, "contactMessages"), limit(100)));
      return snap.docs
        .map((d) => ({
          ...(d.data() as Omit<ContactMessageDoc, "id">),
          id: d.id,
        }))
        .sort((a, b) => {
          const ta =
            a.createdAt && typeof (a.createdAt as { toMillis?: () => number }).toMillis === "function"
              ? (a.createdAt as { toMillis: () => number }).toMillis()
              : 0;
          const tb =
            b.createdAt && typeof (b.createdAt as { toMillis?: () => number }).toMillis === "function"
              ? (b.createdAt as { toMillis: () => number }).toMillis()
              : 0;
          return tb - ta;
        });
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, path);
    }
  }, []);

  const updateContactMessage = useCallback(
    async (
      id: string,
      updates: { status: ContactMessageStatus; adminNote?: string }
    ) => {
      const path = `contactMessages/${id}`;
      try {
        const updatePayload: Record<string, unknown> = {
          status: updates.status,
          updatedAt: serverTimestamp(),
        };
        if (updates.adminNote !== undefined) {
          updatePayload.adminNote = updates.adminNote.slice(0, 2000);
        }
        await updateDoc(doc(db, "contactMessages", id), updatePayload);
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, path);
      }
    },
    []
  );

  const deleteContactMessage = useCallback(async (id: string) => {
    const path = `contactMessages/${id}`;
    try {
      await deleteDoc(doc(db, "contactMessages", id));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, path);
    }
  }, []);

  const fetchAdmins = useCallback(async (): Promise<AdminUserDoc[]> => {
    const path = "admins";
    try {
      const snap = await getDocs(query(collection(db, "admins"), limit(50)));
      return snap.docs.map((d) => ({
        uid: d.id,
        ...(d.data() as Omit<AdminUserDoc, "uid">),
      }));
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, path);
    }
  }, []);

  const addAdmin = useCallback(
    async (input: { uid: string; email: string; displayName?: string }) => {
      const uid = input.uid.trim().replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 128);
      if (!uid) throw new Error("Valid Firebase Auth UID is required.");
      const path = `admins/${uid}`;
      const actorUid = auth.currentUser?.uid;
      try {
        await setDoc(
          doc(db, "admins", uid),
          stripUndefined({
            email: input.email.trim().slice(0, 254),
            displayName: clampStr(input.displayName, 120) || undefined,
            role: "admin" as const,
            addedBy: actorUid,
            createdAt: serverTimestamp(),
          })
        );
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, path);
      }
    },
    []
  );

  const removeAdmin = useCallback(async (uid: string) => {
    const path = `admins/${uid}`;
    try {
      await deleteDoc(doc(db, "admins", uid));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, path);
    }
  }, []);

  const seedDefaultPortfolio = useCallback(async (): Promise<{
    writtenCount: number;
  }> => {
    const uid = auth.currentUser?.uid;
    if (!uid) throw new Error("Not authenticated.");

    try {
      const [projSnap, artSnap, persSnap] = await Promise.all([
        getDocs(query(collection(db, "projects"), limit(100))),
        getDocs(query(collection(db, "articles"), limit(100))),
        getDocs(query(collection(db, "personalItems"), limit(250))),
      ]);

      const projCreatedAt = new Map<string, unknown>();
      projSnap.docs.forEach((d) => projCreatedAt.set(d.id, d.data().createdAt));

      const artCreatedAt = new Map<string, unknown>();
      artSnap.docs.forEach((d) => artCreatedAt.set(d.id, d.data().createdAt));

      const persCreatedAt = new Map<string, unknown>();
      persSnap.docs.forEach((d) => persCreatedAt.set(d.id, d.data().createdAt));

      const ops: Array<{ ref: ReturnType<typeof doc>; data: Record<string, unknown> }> = [];

      ops.push({
        ref: doc(db, "siteConfig", "main"),
        data: stripUndefined({
          ...DEFAULT_SITE_CONFIG,
          updatedBy: uid,
          updatedAt: serverTimestamp(),
        }),
      });

      for (const proj of DEFAULT_PROJECTS) {
        const slug = sanitizeSlugId(proj.slug);
        ops.push({
          ref: doc(db, "projects", slug),
          data: sanitizeProjectForWrite(
            { ...proj, slug },
            projCreatedAt.get(slug)
          ),
        });
      }

      for (const art of DEFAULT_ARTICLES) {
        const slug = sanitizeSlugId(art.slug);
        ops.push({
          ref: doc(db, "articles", slug),
          data: sanitizeArticleForWrite(
            { ...art, slug },
            artCreatedAt.get(slug)
          ),
        });
      }

      for (const pItem of DEFAULT_PERSONAL_ITEMS) {
        const id = sanitizeSlugId(pItem.id);
        ops.push({
          ref: doc(db, "personalItems", id),
          data: sanitizePersonalItemForWrite(
            { ...pItem, id },
            persCreatedAt.get(id)
          ),
        });
      }

      const CHUNK_SIZE = 400;
      for (let i = 0; i < ops.length; i += CHUNK_SIZE) {
        const batch = writeBatch(db);
        const slice = ops.slice(i, i + CHUNK_SIZE);
        for (const op of slice) {
          batch.set(op.ref, op.data);
        }
        await batch.commit();
      }
      await refreshData();
      return { writtenCount: ops.length };
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, "seedDefaultPortfolio");
    }
  }, [refreshData]);

  const value: PortfolioDataContextValue = useMemo(
    () => ({
      siteConfig,
      projects,
      articles,
      personalItems,
      getPersonalGallery,
      loading,
      dataStatus,
      user,
      authReady,
      isAdmin,
      signInWithGoogle,
      signOutUser,
      refreshData,
      saveSiteConfig,
      upsertProject,
      deleteProject,
      upsertArticle,
      deleteArticle,
      upsertPersonalItem,
      deletePersonalItem,
      submitContactMessage,
      fetchContactMessages,
      updateContactMessage,
      deleteContactMessage,
      fetchAdmins,
      addAdmin,
      removeAdmin,
      seedDefaultPortfolio,
    }),
    [
      siteConfig,
      projects,
      articles,
      personalItems,
      getPersonalGallery,
      loading,
      dataStatus,
      user,
      authReady,
      isAdmin,
      signInWithGoogle,
      signOutUser,
      refreshData,
      saveSiteConfig,
      upsertProject,
      deleteProject,
      upsertArticle,
      deleteArticle,
      upsertPersonalItem,
      deletePersonalItem,
      submitContactMessage,
      fetchContactMessages,
      updateContactMessage,
      deleteContactMessage,
      fetchAdmins,
      addAdmin,
      removeAdmin,
      seedDefaultPortfolio,
    ]
  );

  return (
    <PortfolioDataContext.Provider value={value}>
      {children}
    </PortfolioDataContext.Provider>
  );
}

export function usePortfolioData(): PortfolioDataContextValue {
  const ctx = useContext(PortfolioDataContext);
  if (!ctx) {
    throw new Error(
      "usePortfolioData must be used inside <PortfolioDataProvider>"
    );
  }
  return ctx;
}
