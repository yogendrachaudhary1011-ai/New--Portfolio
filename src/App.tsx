import { lazy, Suspense, useEffect } from "react";
import {
  LocaleProvider,
  stripLocalePrefix,
  useLocale,
} from "./context/LocaleContext";
import {
  PortfolioDataProvider,
  usePortfolioData,
} from "./context/PortfolioDataContext";
import { RouterProvider, usePathname } from "./context/RouterContext";
import { ToastProvider } from "./context/ToastContext";
import { computeDocumentMeta } from "./utils/documentMeta";
import { AboutView } from "./components/AboutView";
import { ArticleDetail } from "./components/ArticleDetail";
import { ContactForm } from "./components/ContactForm";
import { CustomCursor } from "./components/CustomCursor";
import { EmailCTA } from "./components/EmailCTA";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { Footer } from "./components/Footer";
import {
  Articles,
  FeaturedWork,
  Hero,
  ProjectGrid,
  Services,
  Testimonials,
} from "./components/HomeSections";
import { LoadingScreen } from "./components/LoadingScreen";
import { Nav } from "./components/Nav";
import { PersonalCategory, PersonalHub } from "./components/PersonalView";
import { PrivacyView } from "./components/PrivacyView";
import { SceneBackground } from "./components/SceneBackground";
import { SmoothScroll } from "./components/SmoothScroll";
import { ProjectDetail, WorkView } from "./components/WorkView";

const AdminDashboard = lazy(() =>
  import("./components/admin/AdminDashboard").then((m) => ({
    default: m.AdminDashboard,
  }))
);

function AppShell() {
  const rawPathname = usePathname();
  const route = stripLocalePrefix(rawPathname);
  const { projects, articles, siteConfig } = usePortfolioData();
  const personalCategories = siteConfig.personalCategories;

  if (route === "/admin" || route.startsWith("/admin/")) {
    return (
      <div className="relative z-10">
        <Suspense
          fallback={
            <div className="flex min-h-screen items-center justify-center bg-[#121417] text-[14px] text-[var(--color-text-muted)]">
              Loading Admin Panel…
            </div>
          }
        >
          <AdminDashboard />
        </Suspense>
      </div>
    );
  }

  const renderRoute = () => {
    if (route === "/") {
      return {
        mainClassName: "",
        showEmailCta: true,
        showFooter: true,
        wrapFlex: false,
        content: (
          <>
            <Hero />
            <FeaturedWork />
            <ProjectGrid />
            <Services />
            <Testimonials />
            <Articles />
          </>
        ),
      };
    }

    if (route === "/work") {
      return {
        mainClassName: "px-5 pt-32 md:px-10 md:pt-[8.75rem]",
        showEmailCta: true,
        showFooter: true,
        wrapFlex: false,
        content: <WorkView />,
      };
    }

    if (route.startsWith("/work/")) {
      const slug = route.slice("/work/".length);
      const project = projects.find(
        (p) => p.slug === slug && !p.tileOnly && !p.hidden
      );
      if (project) {
        return {
          mainClassName: "",
          showEmailCta: true,
          showFooter: true,
          wrapFlex: false,
          content: <ProjectDetail project={project} />,
        };
      }
    }

    if (route === "/personal") {
      return {
        mainClassName: "",
        showEmailCta: false,
        showFooter: false,
        wrapFlex: false,
        content: <PersonalHub categories={personalCategories} />,
      };
    }

    if (route.startsWith("/personal/")) {
      const catId = route.slice("/personal/".length);
      const category = personalCategories.find((c) => c.id === catId);
      if (category) {
        return {
          mainClassName: "",
          showEmailCta: true,
          showFooter: true,
          wrapFlex: false,
          content: <PersonalCategory category={category} />,
        };
      }
    }

    if (route === "/about") {
      return {
        mainClassName: "",
        showEmailCta: true,
        showFooter: true,
        wrapFlex: false,
        content: <AboutView />,
      };
    }

    if (route === "/contact") {
      return {
        mainClassName: "flex-1 pb-16 md:pb-32",
        showEmailCta: false,
        showFooter: true,
        wrapFlex: true,
        content: <ContactForm />,
      };
    }

    if (route === "/articles") {
      return {
        mainClassName: "",
        showEmailCta: true,
        showFooter: true,
        wrapFlex: false,
        content: <Articles variant="page" />,
      };
    }

    if (route.startsWith("/articles/")) {
      const slug = route.slice("/articles/".length);
      const article = articles.find((a) => a.slug === slug && !a.hidden);
      if (article) {
        return {
          mainClassName: "",
          showEmailCta: true,
          showFooter: true,
          wrapFlex: false,
          content: <ArticleDetail article={article} />,
        };
      }
    }

    if (route === "/privacy") {
      return {
        mainClassName: "",
        showEmailCta: false,
        showFooter: true,
        wrapFlex: true,
        content: <PrivacyView />,
      };
    }

    // Fallback to home page
    return {
      mainClassName: "",
      showEmailCta: true,
      showFooter: true,
      wrapFlex: false,
      content: (
        <>
          <Hero />
          <FeaturedWork />
          <ProjectGrid />
          <Services />
          <Testimonials />
          <Articles />
        </>
      ),
    };
  };

  const view = renderRoute();

  return (
    <div
      className={
        view.wrapFlex ? "relative z-10 flex min-h-screen flex-col" : "relative z-10"
      }
    >
      <Nav />
      <main className={view.mainClassName || undefined}>{view.content}</main>
      {view.showEmailCta && <EmailCTA />}
      {view.showFooter && <Footer />}
    </div>
  );
}

function setMetaTag(selector: string, content: string) {
  const el = document.querySelector<HTMLMetaElement>(selector);
  if (el) el.setAttribute("content", content);
}

function DocumentHeadSync() {
  const rawPathname = usePathname();
  const route = stripLocalePrefix(rawPathname);
  const { locale } = useLocale();
  const { siteConfig, projects, articles } = usePortfolioData();

  useEffect(() => {
    const meta = computeDocumentMeta({
      route,
      locale,
      siteConfig,
      projects,
      articles,
    });
    document.documentElement.lang = meta.lang;
    document.title = meta.title;
    setMetaTag('meta[name="description"]', meta.description);
    setMetaTag('meta[property="og:title"]', meta.title);
    setMetaTag('meta[property="og:description"]', meta.description);
  }, [route, locale, siteConfig, projects, articles]);

  return null;
}

function RootContent() {
  const pathname = stripLocalePrefix(usePathname());
  const isAdminRoute = pathname === "/admin" || pathname.startsWith("/admin/");

  if (isAdminRoute) {
    return (
      <>
        <DocumentHeadSync />
        <SceneBackground />
        <AppShell />
      </>
    );
  }

  return (
    <LoadingScreen>
      <DocumentHeadSync />
      <SmoothScroll>
        <SceneBackground />
        <CustomCursor />
        <AppShell />
      </SmoothScroll>
    </LoadingScreen>
  );
}

export function App() {
  return (
    <ErrorBoundary>
      <RouterProvider>
        <PortfolioDataProvider>
          <LocaleProvider>
            <ToastProvider>
              <RootContent />
            </ToastProvider>
          </LocaleProvider>
        </PortfolioDataProvider>
      </RouterProvider>
    </ErrorBoundary>
  );
}

export default App;
