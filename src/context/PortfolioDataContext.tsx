import {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  createContext,
  type ReactNode,
} from "react";
import {
  onIdTokenChanged,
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
  onSnapshot,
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
  withAdminWriteRetry,
} from "../firebase";
import {
  isAuthorizedAdminEmail,
  parseAdminError,
  stripUndefinedForFirestore,
  validateSiteConfigPayloadBounds,
  type ParsedAdminError,
} from "../utils/adminAuth";
import {
  hydrateArticle,
  hydrateProject,
  mergeSiteConfig,
  normalizeSections,
  resolveManagedCollection,
} from "../utils/siteConfigMerge";

function isClientPreconditionError(err: unknown): boolean {
  if (!(err instanceof Error)) return false;
  const msg = err.message;
  return (
    msg.includes("Not authenticated") ||
    msg.includes("email is not verified") ||
    msg.includes("Valid Firebase Auth UID") ||
    msg.includes("Media URL / Path is required") ||
    msg.includes("Invalid siteConfig payload")
  );
}

async function resolveIsAdminForUser(firebaseUser: User | null): Promise<boolean> {
  if (!firebaseUser || !firebaseUser.emailVerified) {
    return false;
  }
  const email =
    firebaseUser.email ??
    firebaseUser.providerData?.find((p) => p.email)?.email ??
    null;
  if (isAuthorizedAdminEmail(email, PRIMARY_ADMIN_EMAIL)) {
    return true;
  }
  try {
    const adminSnap = await getDoc(doc(db, "admins", firebaseUser.uid));
    return adminSnap.exists();
  } catch {
    return false;
  }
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
  val: { en: string; ne?: string; cs?: string } | undefined,
  max: number
): { en: string; ne: string } | undefined {
  if (!val) return undefined;
  const en = String(val.en ?? "").trim().slice(0, max);
  const ne = String(val.ne ?? "").trim().slice(0, max) || en;
  return { en, ne };
}

function hydrateSiteConfig(partial: Partial<SiteConfigData> | undefined): SiteConfigData {
  return mergeSiteConfig(partial, DEFAULT_SITE_CONFIG);
}

function buildSiteConfigPayload(
  config: SiteConfigData,
  uid: string,
  seededOverride?: Partial<{ projects: boolean; articles: boolean; personalItems: boolean }>
): { safeConfig: SiteConfigData; payload: Record<string, unknown> } {
  const safeHeroPortrait =
    config.heroPortrait.trim().slice(0, 1000) ||
    DEFAULT_SITE_CONFIG.heroPortrait;
  const langEnabled =
    config.siteMeta.languagesEnabled ??
    DEFAULT_SITE_CONFIG.siteMeta.languagesEnabled;
  const safeLangEnabled =
    !langEnabled.en && !langEnabled.ne
      ? { en: true, ne: false }
      : { en: Boolean(langEnabled.en), ne: Boolean(langEnabled.ne) };
  const mergedSeeded = {
    ...(config.siteMeta.seededCollections ?? {}),
    ...(seededOverride ?? {}),
  };
  const safeConfig: SiteConfigData = {
    ...config,
    siteMeta: {
      ...config.siteMeta,
      languagesEnabled: safeLangEnabled,
      ...(Object.keys(mergedSeeded).length > 0
        ? { seededCollections: mergedSeeded }
        : {}),
    },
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
      ne: config.dictionaries.ne,
    },
  };
  const payload = stripUndefinedForFirestore({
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
  return { safeConfig, payload };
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
          ne:
            (project.title.ne ?? "").trim().slice(0, 200) ||
            (project.title.en ?? "").trim().slice(0, 200) ||
            "शीर्षकविहीन परियोजना",
        };

  return stripUndefinedForFirestore({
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
        ? project.showreel
            .slice(0, 30)
            .map((s) => s.trim().slice(0, 1000))
            .filter(Boolean)
        : undefined,
    summary: project.summary ? clampLocalized(project.summary, 800) : undefined,
    sections: project.sections
      ? normalizeSections(project.sections.slice(0, 25))
      : undefined,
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
  return stripUndefinedForFirestore({
    slug,
    sortOrder: Number.isFinite(article.sortOrder) ? Number(article.sortOrder) : 0,
    title: {
      en: (article.title?.en ?? "").trim().slice(0, 240) || "Untitled",
      ne:
        (article.title?.ne ?? "").trim().slice(0, 240) ||
        (article.title?.en ?? "").trim().slice(0, 240) ||
        "शीर्षकविहीन",
    },
    description: clampLocalized(article.description, 600) ?? { en: "", ne: "" },
    image: (article.image ?? "").trim().slice(0, 1000) || "/images/eqvista/eqvista_3.jpg",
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
          ne: (article.body.ne ?? article.body.en ?? []).slice(0, 40),
        }
      : undefined,
    sections: article.sections
      ? normalizeSections(article.sections.slice(0, 25))
      : undefined,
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
  return stripUndefinedForFirestore({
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
  authIssue: string | null;
  authIssueTitle: string | null;
  clearAuthIssue: () => void;
  reauthenticate: () => Promise<boolean>;
  reportAdminError: (err: unknown, fallback?: string) => ParsedAdminError;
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
  const [cfgSnapState, setCfgSnapState] = useState<{
    loaded: boolean;
    exists: boolean;
    data?: Partial<SiteConfigData>;
  }>({ loaded: false, exists: false });

  const [projSnapState, setProjSnapState] = useState<{
    loaded: boolean;
    empty: boolean;
    docs: Project[];
  }>({ loaded: false, empty: true, docs: [] });

  const [artSnapState, setArtSnapState] = useState<{
    loaded: boolean;
    empty: boolean;
    docs: Article[];
  }>({ loaded: false, empty: true, docs: [] });

  const [persSnapState, setPersSnapState] = useState<{
    loaded: boolean;
    empty: boolean;
    docs: PersonalItemDoc[];
  }>({ loaded: false, empty: true, docs: [] });

  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [authIssue, setAuthIssue] = useState<string | null>(null);
  const [authIssueTitle, setAuthIssueTitle] = useState<string | null>(null);

  const siteConfig = useMemo(
    () =>
      cfgSnapState.exists
        ? hydrateSiteConfig(cfgSnapState.data)
        : DEFAULT_SITE_CONFIG,
    [cfgSnapState]
  );

  const siteConfigRef = useRef(siteConfig);
  siteConfigRef.current = siteConfig;

  const projectsResolution = useMemo(
    () =>
      resolveManagedCollection({
        snapshotDocs: projSnapState.docs,
        snapshotEmpty: projSnapState.empty,
        isMarkedSeeded: Boolean(
          cfgSnapState.data?.siteMeta?.seededCollections?.projects
        ),
        defaults: DEFAULT_PROJECTS,
      }),
    [projSnapState, cfgSnapState]
  );

  const articlesResolution = useMemo(
    () =>
      resolveManagedCollection({
        snapshotDocs: artSnapState.docs,
        snapshotEmpty: artSnapState.empty,
        isMarkedSeeded: Boolean(
          cfgSnapState.data?.siteMeta?.seededCollections?.articles
        ),
        defaults: DEFAULT_ARTICLES,
      }),
    [artSnapState, cfgSnapState]
  );

  const personalResolution = useMemo(
    () =>
      resolveManagedCollection({
        snapshotDocs: persSnapState.docs,
        snapshotEmpty: persSnapState.empty,
        isMarkedSeeded: Boolean(
          cfgSnapState.data?.siteMeta?.seededCollections?.personalItems
        ),
        defaults: DEFAULT_PERSONAL_ITEMS,
      }),
    [persSnapState, cfgSnapState]
  );

  const projects = projectsResolution.items;
  const articles = articlesResolution.items;
  const personalItems = personalResolution.items;

  const loading =
    !authReady ||
    !cfgSnapState.loaded ||
    !projSnapState.loaded ||
    !artSnapState.loaded ||
    !persSnapState.loaded;

  const dataStatus = useMemo(
    () => ({
      siteConfigSeeded: cfgSnapState.exists,
      projectsSeeded: projectsResolution.seeded,
      articlesSeeded: articlesResolution.seeded,
      personalSeeded: personalResolution.seeded,
    }),
    [
      cfgSnapState.exists,
      projectsResolution.seeded,
      articlesResolution.seeded,
      personalResolution.seeded,
    ]
  );

  useEffect(() => {
    let mounted = true;
    let initialResolved = false;

    const syncUser = async (firebaseUser: User | null) => {
      if (!mounted) return;
      setUser(firebaseUser);
      const adminOk = await resolveIsAdminForUser(firebaseUser);
      if (!mounted) return;
      setIsAdmin(adminOk);
      if (adminOk) {
        setAuthIssue(null);
        setAuthIssueTitle(null);
      }
      initialResolved = true;
      setAuthReady(true);
    };

    const unsub = onIdTokenChanged(
      auth,
      (firebaseUser) => {
        void syncUser(firebaseUser);
      },
      () => {
        if (mounted) {
          setIsAdmin(false);
          initialResolved = true;
          setAuthReady(true);
        }
      }
    );

    void auth
      .authStateReady()
      .then(() => {
        if (!mounted || initialResolved) return;
        return syncUser(auth.currentUser);
      })
      .catch(() => {
        if (mounted) {
          setAuthReady(true);
        }
      });

    const safetyTimer = window.setTimeout(() => {
      if (mounted) {
        setAuthReady(true);
      }
    }, 8000);

    return () => {
      mounted = false;
      window.clearTimeout(safetyTimer);
      unsub();
    };
  }, []);

  useEffect(() => {
    if (!authReady) return;

    const unsubCfg = onSnapshot(
      doc(db, "siteConfig", "main"),
      (snap) => {
        setCfgSnapState({
          loaded: true,
          exists: snap.exists(),
          data: snap.exists()
            ? (snap.data() as Partial<SiteConfigData>)
            : undefined,
        });
      },
      (err) => {
        setCfgSnapState((prev) => ({ ...prev, loaded: true }));
        try {
          handleFirestoreError(err, OperationType.GET, "siteConfig/main");
        } catch {
          // Graceful fallback to local defaults if unreachable
        }
      }
    );

    const projQuery = isAdmin
      ? query(collection(db, "projects"), limit(100))
      : query(
          collection(db, "projects"),
          where("hidden", "==", false),
          limit(100)
        );
    const unsubProj = onSnapshot(
      projQuery,
      (snap) => {
        const docs = snap.docs
          .map((d) => {
            const raw = d.data() as Project;
            const def = DEFAULT_PROJECTS.find((p) => p.slug === raw.slug);
            return hydrateProject(raw, def);
          })
          .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0));
        setProjSnapState({ loaded: true, empty: snap.empty, docs });
      },
      (err) => {
        setProjSnapState((prev) => ({ ...prev, loaded: true }));
        try {
          handleFirestoreError(err, OperationType.LIST, "projects");
        } catch {
          // Graceful fallback
        }
      }
    );

    const artQuery = isAdmin
      ? query(collection(db, "articles"), limit(100))
      : query(
          collection(db, "articles"),
          where("hidden", "==", false),
          limit(100)
        );
    const unsubArt = onSnapshot(
      artQuery,
      (snap) => {
        const docs = snap.docs
          .map((d) => {
            const raw = d.data() as Article;
            const def = DEFAULT_ARTICLES.find((a) => a.slug === raw.slug);
            return hydrateArticle(raw, def);
          })
          .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0));
        setArtSnapState({ loaded: true, empty: snap.empty, docs });
      },
      (err) => {
        setArtSnapState((prev) => ({ ...prev, loaded: true }));
        try {
          handleFirestoreError(err, OperationType.LIST, "articles");
        } catch {
          // Graceful fallback
        }
      }
    );

    const persQuery = isAdmin
      ? query(collection(db, "personalItems"), limit(250))
      : query(
          collection(db, "personalItems"),
          where("hidden", "==", false),
          limit(250)
        );
    const unsubPers = onSnapshot(
      persQuery,
      (snap) => {
        const docs = snap.docs
          .map((d) => ({
            ...(d.data() as Omit<PersonalItemDoc, "id">),
            id: d.id,
          }))
          .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0));
        setPersSnapState({ loaded: true, empty: snap.empty, docs });
      },
      (err) => {
        setPersSnapState((prev) => ({ ...prev, loaded: true }));
        try {
          handleFirestoreError(err, OperationType.LIST, "personalItems");
        } catch {
          // Graceful fallback
        }
      }
    );

    return () => {
      unsubCfg();
      unsubProj();
      unsubArt();
      unsubPers();
    };
  }, [authReady, isAdmin]);

  const refreshData = useCallback(async () => {
    const [cfgRes, projRes, artRes, persRes] = await Promise.all([
      getDoc(doc(db, "siteConfig", "main")).catch((err) =>
        handleFirestoreError(err, OperationType.GET, "siteConfig/main")
      ),
      getDocs(
        isAdmin
          ? query(collection(db, "projects"), limit(100))
          : query(
              collection(db, "projects"),
              where("hidden", "==", false),
              limit(100)
            )
      ).catch((err) => handleFirestoreError(err, OperationType.LIST, "projects")),
      getDocs(
        isAdmin
          ? query(collection(db, "articles"), limit(100))
          : query(
              collection(db, "articles"),
              where("hidden", "==", false),
              limit(100)
            )
      ).catch((err) => handleFirestoreError(err, OperationType.LIST, "articles")),
      getDocs(
        isAdmin
          ? query(collection(db, "personalItems"), limit(250))
          : query(
              collection(db, "personalItems"),
              where("hidden", "==", false),
              limit(250)
            )
      ).catch((err) =>
        handleFirestoreError(err, OperationType.LIST, "personalItems")
      ),
    ]);

    setCfgSnapState({
      loaded: true,
      exists: cfgRes.exists(),
      data: cfgRes.exists()
        ? (cfgRes.data() as Partial<SiteConfigData>)
        : undefined,
    });
    setProjSnapState({
      loaded: true,
      empty: projRes.empty,
      docs: projRes.docs
        .map((d) => {
          const raw = d.data() as Project;
          const def = DEFAULT_PROJECTS.find((p) => p.slug === raw.slug);
          return hydrateProject(raw, def);
        })
        .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0)),
    });
    setArtSnapState({
      loaded: true,
      empty: artRes.empty,
      docs: artRes.docs
        .map((d) => {
          const raw = d.data() as Article;
          const def = DEFAULT_ARTICLES.find((a) => a.slug === raw.slug);
          return hydrateArticle(raw, def);
        })
        .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0)),
    });
    setPersSnapState({
      loaded: true,
      empty: persRes.empty,
      docs: persRes.docs
        .map((d) => ({
          ...(d.data() as Omit<PersonalItemDoc, "id">),
          id: d.id,
        }))
        .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0)),
    });
  }, [isAdmin]);

  const clearAuthIssue = useCallback(() => {
    setAuthIssue(null);
    setAuthIssueTitle(null);
  }, []);

  const reportAdminError = useCallback(
    (err: unknown, fallback?: string): ParsedAdminError => {
      const parsed = parseAdminError(err, fallback);
      if (parsed.isAuthError) {
        setAuthIssue(parsed.message);
        setAuthIssueTitle(parsed.title ?? "Authentication Required");
      }
      return parsed;
    },
    []
  );

  const signInWithGoogle = useCallback(async () => {
    const cred = await signInWithPopup(auth, googleProvider);
    if (!cred.user.emailVerified) {
      await cred.user.reload();
    }
    await cred.user.getIdToken(true);
    setUser(cred.user);
    const adminOk = await resolveIsAdminForUser(cred.user);
    setIsAdmin(adminOk);
    if (adminOk) {
      setAuthIssue(null);
      setAuthIssueTitle(null);
    }
  }, []);

  const reauthenticate = useCallback(async (): Promise<boolean> => {
    const cred = await signInWithPopup(auth, googleProvider);
    if (!cred.user.emailVerified) {
      await cred.user.reload();
    }
    await cred.user.getIdToken(true);
    setUser(cred.user);
    const adminOk = await resolveIsAdminForUser(cred.user);
    setIsAdmin(adminOk);
    if (!adminOk) {
      const email = cred.user.email ?? cred.user.uid;
      setAuthIssueTitle("Unauthorized Account");
      setAuthIssue(
        `Signed in as ${email}, which is not an authorized admin account.`
      );
      return false;
    }
    setAuthIssue(null);
    setAuthIssueTitle(null);
    await refreshData().catch(() => undefined);
    return true;
  }, [refreshData]);

  const signOutUser = useCallback(async () => {
    await signOut(auth);
    setAuthIssue(null);
    setAuthIssueTitle(null);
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

  const markCollectionSeededWithUid = useCallback(
    async (col: "projects" | "articles" | "personalItems", uid: string) => {
      const current = siteConfigRef.current;
      if (current.siteMeta.seededCollections?.[col]) return;
      const { safeConfig, payload } = buildSiteConfigPayload(current, uid, {
        [col]: true,
      });
      await setDoc(doc(db, "siteConfig", "main"), payload);
      setCfgSnapState({ loaded: true, exists: true, data: safeConfig });
    },
    []
  );

  const saveSiteConfig = useCallback(async (config: SiteConfigData) => {
    const path = "siteConfig/main";
    try {
      await withAdminWriteRetry(async (uid) => {
        const { safeConfig, payload } = buildSiteConfigPayload(
          config,
          uid,
          siteConfigRef.current.siteMeta.seededCollections
        );
        const validation = validateSiteConfigPayloadBounds(payload);
        if (!validation.ok) {
          throw new Error(`Invalid siteConfig payload: ${validation.reason}`);
        }
        await setDoc(doc(db, "siteConfig", "main"), payload);
        setCfgSnapState({ loaded: true, exists: true, data: safeConfig });
      });
      setAuthIssue(null);
      setAuthIssueTitle(null);
    } catch (err) {
      if (isClientPreconditionError(err)) {
        throw err;
      }
      handleFirestoreError(err, OperationType.WRITE, path);
    }
  }, []);

  const ensureProjectsMaterialized = useCallback(
    async (uid: string) => {
      const isSeeded = Boolean(
        siteConfigRef.current.siteMeta.seededCollections?.projects
      );
      if (!isSeeded) {
        const probe = await getDocs(query(collection(db, "projects"), limit(1)));
        if (probe.empty) {
          const batch = writeBatch(db);
          for (const proj of DEFAULT_PROJECTS) {
            const slug = sanitizeSlugId(proj.slug);
            batch.set(
              doc(db, "projects", slug),
              sanitizeProjectForWrite({ ...proj, slug })
            );
          }
          await batch.commit();
        }
        await markCollectionSeededWithUid("projects", uid);
      }
    },
    [markCollectionSeededWithUid]
  );

  const ensureArticlesMaterialized = useCallback(
    async (uid: string) => {
      const isSeeded = Boolean(
        siteConfigRef.current.siteMeta.seededCollections?.articles
      );
      if (!isSeeded) {
        const probe = await getDocs(query(collection(db, "articles"), limit(1)));
        if (probe.empty) {
          const batch = writeBatch(db);
          for (const art of DEFAULT_ARTICLES) {
            const slug = sanitizeSlugId(art.slug);
            batch.set(
              doc(db, "articles", slug),
              sanitizeArticleForWrite({ ...art, slug })
            );
          }
          await batch.commit();
        }
        await markCollectionSeededWithUid("articles", uid);
      }
    },
    [markCollectionSeededWithUid]
  );

  const ensurePersonalMaterialized = useCallback(
    async (uid: string) => {
      const isSeeded = Boolean(
        siteConfigRef.current.siteMeta.seededCollections?.personalItems
      );
      if (!isSeeded) {
        const probe = await getDocs(
          query(collection(db, "personalItems"), limit(1))
        );
        if (probe.empty) {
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
        }
        await markCollectionSeededWithUid("personalItems", uid);
      }
    },
    [markCollectionSeededWithUid]
  );

  const upsertProject = useCallback(
    async (project: Project, previousSlug?: string) => {
      const slug = sanitizeSlugId(project.slug);
      const path = `projects/${slug}`;
      try {
        await withAdminWriteRetry(async (uid) => {
          await ensureProjectsMaterialized(uid);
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
        });
        setAuthIssue(null);
      setAuthIssueTitle(null);
        await refreshData();
      } catch (err) {
        if (isClientPreconditionError(err)) {
          throw err;
        }
        handleFirestoreError(err, OperationType.WRITE, path);
      }
    },
    [ensureProjectsMaterialized, refreshData]
  );

  const deleteProject = useCallback(
    async (slug: string) => {
      const path = `projects/${slug}`;
      try {
        await withAdminWriteRetry(async (uid) => {
          await ensureProjectsMaterialized(uid);
          await deleteDoc(doc(db, "projects", slug));
        });
        setAuthIssue(null);
      setAuthIssueTitle(null);
        await refreshData();
      } catch (err) {
        if (isClientPreconditionError(err)) {
          throw err;
        }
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
        await withAdminWriteRetry(async (uid) => {
          await ensureArticlesMaterialized(uid);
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
        });
        setAuthIssue(null);
      setAuthIssueTitle(null);
        await refreshData();
      } catch (err) {
        if (isClientPreconditionError(err)) {
          throw err;
        }
        handleFirestoreError(err, OperationType.WRITE, path);
      }
    },
    [ensureArticlesMaterialized, refreshData]
  );

  const deleteArticle = useCallback(
    async (slug: string) => {
      const path = `articles/${slug}`;
      try {
        await withAdminWriteRetry(async (uid) => {
          await ensureArticlesMaterialized(uid);
          await deleteDoc(doc(db, "articles", slug));
        });
        setAuthIssue(null);
      setAuthIssueTitle(null);
        await refreshData();
      } catch (err) {
        if (isClientPreconditionError(err)) {
          throw err;
        }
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
        await withAdminWriteRetry(async (uid) => {
          await ensurePersonalMaterialized(uid);
          const ref = doc(db, "personalItems", id);
          const existingSnap = await getDoc(ref);
          const existingCreatedAt = existingSnap.exists()
            ? existingSnap.data().createdAt
            : undefined;
          const payload = sanitizePersonalItemForWrite(item, existingCreatedAt);
          await setDoc(ref, payload);
        });
        setAuthIssue(null);
      setAuthIssueTitle(null);
        await refreshData();
      } catch (err) {
        if (isClientPreconditionError(err)) {
          throw err;
        }
        handleFirestoreError(err, OperationType.WRITE, path);
      }
    },
    [ensurePersonalMaterialized, refreshData]
  );

  const deletePersonalItem = useCallback(
    async (id: string) => {
      const path = `personalItems/${id}`;
      try {
        await withAdminWriteRetry(async (uid) => {
          await ensurePersonalMaterialized(uid);
          await deleteDoc(doc(db, "personalItems", id));
        });
        setAuthIssue(null);
      setAuthIssueTitle(null);
        await refreshData();
      } catch (err) {
        if (isClientPreconditionError(err)) {
          throw err;
        }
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
      const payload = stripUndefinedForFirestore({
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
      const snap = await withAdminWriteRetry(() =>
        getDocs(query(collection(db, "contactMessages"), limit(100)))
      );
      setAuthIssue(null);
      setAuthIssueTitle(null);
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
      if (isClientPreconditionError(err)) {
        throw err;
      }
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
        await withAdminWriteRetry(async () => {
          const updatePayload: Record<string, unknown> = {
            status: updates.status,
            updatedAt: serverTimestamp(),
          };
          if (updates.adminNote !== undefined) {
            updatePayload.adminNote = updates.adminNote.slice(0, 2000);
          }
          await updateDoc(doc(db, "contactMessages", id), updatePayload);
        });
        setAuthIssue(null);
      setAuthIssueTitle(null);
      } catch (err) {
        if (isClientPreconditionError(err)) {
          throw err;
        }
        handleFirestoreError(err, OperationType.UPDATE, path);
      }
    },
    []
  );

  const deleteContactMessage = useCallback(async (id: string) => {
    const path = `contactMessages/${id}`;
    try {
      await withAdminWriteRetry(async () => {
        await deleteDoc(doc(db, "contactMessages", id));
      });
      setAuthIssue(null);
      setAuthIssueTitle(null);
    } catch (err) {
      if (isClientPreconditionError(err)) {
        throw err;
      }
      handleFirestoreError(err, OperationType.DELETE, path);
    }
  }, []);

  const fetchAdmins = useCallback(async (): Promise<AdminUserDoc[]> => {
    const path = "admins";
    try {
      const snap = await withAdminWriteRetry(() =>
        getDocs(query(collection(db, "admins"), limit(50)))
      );
      setAuthIssue(null);
      setAuthIssueTitle(null);
      return snap.docs.map((d) => ({
        uid: d.id,
        ...(d.data() as Omit<AdminUserDoc, "uid">),
      }));
    } catch (err) {
      if (isClientPreconditionError(err)) {
        throw err;
      }
      handleFirestoreError(err, OperationType.LIST, path);
    }
  }, []);

  const addAdmin = useCallback(
    async (input: { uid: string; email: string; displayName?: string }) => {
      const uid = input.uid.trim().replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 128);
      if (!uid) throw new Error("Valid Firebase Auth UID is required.");
      const path = `admins/${uid}`;
      try {
        await withAdminWriteRetry(async (actorUid) => {
          const ref = doc(db, "admins", uid);
          const existingSnap = await getDoc(ref);
          const existingCreatedAt = existingSnap.exists()
            ? existingSnap.data().createdAt
            : undefined;
          await setDoc(
            ref,
            stripUndefinedForFirestore({
              email: input.email.trim().slice(0, 254),
              displayName: clampStr(input.displayName, 120) || undefined,
              role: "admin" as const,
              addedBy: actorUid,
              createdAt: existingCreatedAt ?? serverTimestamp(),
            })
          );
        });
        setAuthIssue(null);
      setAuthIssueTitle(null);
      } catch (err) {
        if (isClientPreconditionError(err)) {
          throw err;
        }
        handleFirestoreError(err, OperationType.CREATE, path);
      }
    },
    []
  );

  const removeAdmin = useCallback(async (uid: string) => {
    const path = `admins/${uid}`;
    try {
      await withAdminWriteRetry(async () => {
        await deleteDoc(doc(db, "admins", uid));
      });
      setAuthIssue(null);
      setAuthIssueTitle(null);
    } catch (err) {
      if (isClientPreconditionError(err)) {
        throw err;
      }
      handleFirestoreError(err, OperationType.DELETE, path);
    }
  }, []);

  const seedDefaultPortfolio = useCallback(async (): Promise<{
    writtenCount: number;
  }> => {
    try {
      const writtenCount = await withAdminWriteRetry(async (uid) => {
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

        const { payload: cfgPayload } = buildSiteConfigPayload(
          DEFAULT_SITE_CONFIG,
          uid,
          { projects: true, articles: true, personalItems: true }
        );
        const validation = validateSiteConfigPayloadBounds(cfgPayload);
        if (!validation.ok) {
          throw new Error(`Invalid siteConfig payload: ${validation.reason}`);
        }
        ops.push({
          ref: doc(db, "siteConfig", "main"),
          data: cfgPayload,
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
        return ops.length;
      });
      setAuthIssue(null);
      setAuthIssueTitle(null);
      await refreshData();
      return { writtenCount };
    } catch (err) {
      if (isClientPreconditionError(err)) {
        throw err;
      }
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
      authIssue,
      authIssueTitle,
      clearAuthIssue,
      reauthenticate,
      reportAdminError,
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
      authIssue,
      authIssueTitle,
      clearAuthIssue,
      reauthenticate,
      reportAdminError,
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
