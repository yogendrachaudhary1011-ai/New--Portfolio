import { useState } from "react";
import { usePortfolioData } from "../../context/PortfolioDataContext";
import { Link } from "../../context/RouterContext";
import { useToast } from "../../context/ToastContext";
import { PRIMARY_ADMIN_EMAIL, testConnection } from "../../firebase";
import { parseAdminError } from "../../utils/adminAuth";
import { AboutEditor } from "./AboutEditor";
import {
  AdminCard,
  AdminSectionHeader,
  ConfirmDialog,
  PrimaryButton,
  SecondaryButton,
} from "./AdminShared";
import { AdminsManager } from "./AdminsManager";
import { ArticlesEditor } from "./ArticlesEditor";
import { MessagesInbox } from "./MessagesInbox";
import { PersonalEditor } from "./PersonalEditor";
import { ProjectsEditor } from "./ProjectsEditor";
import { ServicesTestimonialsEditor } from "./ServicesTestimonialsEditor";
import { SiteHeroEditor } from "./SiteHeroEditor";
import { TextsEditor } from "./TextsEditor";

type AdminTab =
  | "overview"
  | "site"
  | "texts"
  | "projects"
  | "services"
  | "articles"
  | "personal"
  | "about"
  | "messages"
  | "admins";

const NAV_TABS: Array<{ id: AdminTab; label: string }> = [
  { id: "overview", label: "Overview & Seed" },
  { id: "site", label: "Site & Hero" },
  { id: "texts", label: "All UI & Legal Texts" },
  { id: "projects", label: "Projects" },
  { id: "services", label: "Services & Words" },
  { id: "articles", label: "Articles" },
  { id: "personal", label: "Personal & Gallery" },
  { id: "about", label: "About Page" },
  { id: "messages", label: "Messages" },
  { id: "admins", label: "Admins" },
];

export function AdminDashboard() {
  const {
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
    projects,
    articles,
    personalItems,
    dataStatus,
    seedDefaultPortfolio,
    refreshData,
  } = usePortfolioData();
  const { toast } = useToast();

  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [seeding, setSeeding] = useState(false);
  const [seedConfirmOpen, setSeedConfirmOpen] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);
  const [reauthBusy, setReauthBusy] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [connState, setConnState] = useState<string | null>(null);

  const handleSignIn = async () => {
    setAuthBusy(true);
    setAuthError(null);
    try {
      await signInWithGoogle();
    } catch (err) {
      const parsed = parseAdminError(err, "Google sign-in failed.");
      setAuthError(parsed.message);
      toast(parsed.message, "error");
    } finally {
      setAuthBusy(false);
    }
  };

  const handleReauthenticate = async () => {
    setReauthBusy(true);
    try {
      const ok = await reauthenticate();
      if (ok) {
        toast("Session refreshed. Click Save again to apply your changes.", "success");
      } else {
        toast("Signed-in account does not have admin permission.", "error");
      }
    } catch (err) {
      const parsed = reportAdminError(err, "Re-authentication failed.");
      toast(parsed.message, "error");
    } finally {
      setReauthBusy(false);
    }
  };

  const handleSeedConfirmed = async () => {
    setSeeding(true);
    try {
      const res = await seedDefaultPortfolio();
      toast(
        `Seeded ${res.writtenCount} documents into Firestore successfully.`,
        "success"
      );
      setSeedConfirmOpen(false);
    } catch (err) {
      const parsed = reportAdminError(err, "Seeding failed.");
      toast(parsed.message, "error");
    } finally {
      setSeeding(false);
    }
  };

  const handleCheckConnection = async () => {
    const ok = await testConnection();
    setConnState(ok ? "Connected to Firestore" : "Offline or unreachable");
  };

  if (!authReady) {
    return (
      <div className="relative z-10 flex min-h-screen items-center justify-center bg-[#121417] text-[#fdfdfd]">
        <p className="text-[14px] text-[var(--color-text-muted)]">
          Checking authentication…
        </p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center bg-[#121417] px-6 text-[#fdfdfd]">
        <div className="w-full max-w-md border border-[var(--color-border)] bg-white/[0.02] p-8">
          <p className="text-[11px] uppercase tracking-[0.14em] text-[var(--color-text-muted)]">
            Portfolio CMS
          </p>
          <h1 className="mt-3 font-serif text-[36px] font-light leading-[1.05] tracking-[-0.03em]">
            Admin Sign In
          </h1>
          <p className="mt-3 text-[14px] leading-relaxed text-[var(--color-text-muted)]">
            Sign in with your verified Google account to manage projects,
            articles, personal galleries, site copy, and visitor messages.
          </p>
          {authError && (
            <p className="mt-4 border border-[#E5484D]/40 bg-[#E5484D]/10 px-3 py-2 text-[13px] text-[#ff9ea2]">
              {authError}
            </p>
          )}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <PrimaryButton onClick={() => void handleSignIn()} disabled={authBusy}>
              {authBusy ? "Signing in…" : "Sign in with Google"}
            </PrimaryButton>
            <Link
              href="/"
              className="inline-flex h-10 items-center rounded-full border border-[var(--color-border)] px-4 text-[13px] text-[var(--color-text-muted)] hover:border-white/40 hover:text-[var(--color-text)]"
            >
              Back to site
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center bg-[#121417] px-6 text-[#fdfdfd]">
        <div className="w-full max-w-md border border-[#E5484D]/40 bg-[#E5484D]/[0.06] p-8">
          <p className="text-[11px] uppercase tracking-[0.14em] text-[#ff868a]">
            Access Denied
          </p>
          <h1 className="mt-3 font-serif text-[32px] font-light">
            Unauthorized Account
          </h1>
          <p className="mt-3 text-[14px] leading-relaxed text-[var(--color-text-muted)]">
            Signed in as <strong className="text-white">{user.email}</strong>{" "}
            (UID: <code>{user.uid}</code>). This account is not listed as an
            admin ({PRIMARY_ADMIN_EMAIL} or registered in <code>/admins</code>).
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <PrimaryButton onClick={() => void signOutUser()}>
              Sign out & switch account
            </PrimaryButton>
            <Link
              href="/"
              className="inline-flex h-10 items-center rounded-full border border-[var(--color-border)] px-4 text-[13px]"
            >
              Back to site
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative z-10 min-h-screen bg-[#121417] text-[#fdfdfd]">
      <header className="sticky top-0 z-40 border-b border-[var(--color-border)] bg-[#121417]/90 px-5 py-4 backdrop-blur-xl md:px-10">
        <div className="mx-auto flex max-w-[89.5rem] flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="font-serif text-[22px] font-light tracking-[-0.02em]">
              Portfolio Admin
            </span>
            <Link
              href="/"
              className="rounded-full border border-[var(--color-border)] px-3 py-1 text-[12px] text-[var(--color-text-muted)] transition-colors hover:border-white/50 hover:text-white"
            >
              View Live Site ↗
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden text-[13px] text-[var(--color-text-muted)] sm:inline">
              {user.email}
            </span>
            <SecondaryButton onClick={() => void signOutUser()} className="h-9">
              Sign out
            </SecondaryButton>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-[89.5rem] gap-8 px-5 py-8 md:grid-cols-[220px_1fr] md:px-10">
        <aside>
          <nav className="flex flex-wrap gap-1.5 md:flex-col">
            {NAV_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-2.5 text-left text-[13px] transition-colors ${
                  activeTab === tab.id
                    ? "border-l-2 border-[#AEA8FE] bg-white/[0.06] font-medium text-white"
                    : "border-l-2 border-transparent text-[var(--color-text-muted)] hover:bg-white/[0.03] hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </aside>

        <main className="min-w-0 pb-16">
          {authIssue && (
            <div
              role="alert"
              className="mb-6 flex flex-col gap-3 border border-[#E5484D]/50 bg-[#E5484D]/[0.08] p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="space-y-1">
                <p className="text-[11px] uppercase tracking-[0.12em] text-[#ff9ea2]">
                  {authIssueTitle ?? "Authentication Required"}
                </p>
                <p className="text-[13px] leading-relaxed text-[#fdfdfd]">
                  {authIssue}
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap items-center gap-2">
                <PrimaryButton
                  onClick={() => void handleReauthenticate()}
                  disabled={reauthBusy}
                >
                  {reauthBusy ? "Re-authenticating…" : "Re-authenticate with Google"}
                </PrimaryButton>
                <SecondaryButton onClick={clearAuthIssue} className="h-9">
                  Dismiss
                </SecondaryButton>
              </div>
            </div>
          )}

          {activeTab === "overview" && (
            <div className="space-y-6">
              <AdminSectionHeader
                title="CMS Overview & Firestore Sync"
                description="Everything on the portfolio reads from Cloud Firestore with instant fallback to static defaults until seeded."
                actions={
                  <>
                    <SecondaryButton onClick={() => void refreshData()}>
                      Refresh from Firestore
                    </SecondaryButton>
                    <PrimaryButton
                      onClick={() => setSeedConfirmOpen(true)}
                      disabled={seeding}
                    >
                      {seeding
                        ? "Seeding…"
                        : "Seed Default Portfolio to Firestore"}
                    </PrimaryButton>
                  </>
                }
              />

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <AdminCard>
                  <p className="text-[11px] uppercase tracking-[0.12em] text-[var(--color-text-muted)]">
                    Projects
                  </p>
                  <p className="mt-2 font-serif text-[36px] font-light">
                    {projects.length}
                  </p>
                  <p className="mt-1 text-[12px] text-[var(--color-text-muted)]">
                    {dataStatus.projectsSeeded ? "Live in Firestore" : "Default fallback"}
                  </p>
                </AdminCard>
                <AdminCard>
                  <p className="text-[11px] uppercase tracking-[0.12em] text-[var(--color-text-muted)]">
                    Articles
                  </p>
                  <p className="mt-2 font-serif text-[36px] font-light">
                    {articles.length}
                  </p>
                  <p className="mt-1 text-[12px] text-[var(--color-text-muted)]">
                    {dataStatus.articlesSeeded ? "Live in Firestore" : "Default fallback"}
                  </p>
                </AdminCard>
                <AdminCard>
                  <p className="text-[11px] uppercase tracking-[0.12em] text-[var(--color-text-muted)]">
                    Personal Items
                  </p>
                  <p className="mt-2 font-serif text-[36px] font-light">
                    {personalItems.length}
                  </p>
                  <p className="mt-1 text-[12px] text-[var(--color-text-muted)]">
                    {dataStatus.personalSeeded ? "Live in Firestore" : "Default fallback"}
                  </p>
                </AdminCard>
                <AdminCard>
                  <p className="text-[11px] uppercase tracking-[0.12em] text-[var(--color-text-muted)]">
                    Site Configuration
                  </p>
                  <p className="mt-2 font-serif text-[28px] font-light">
                    {dataStatus.siteConfigSeeded ? "Synced" : "Default"}
                  </p>
                  <p className="mt-2 text-[12px] text-[var(--color-text-muted)]">
                    Hero, Services, About, Nav
                  </p>
                </AdminCard>
              </div>

              <AdminCard title="Database Status & Seeding">
                <p className="text-[14px] leading-relaxed text-[var(--color-text-soft)]">
                  If any collection shows <strong>Default fallback</strong> above,
                  click <strong>Seed Default Portfolio to Firestore</strong> to
                  copy all initial projects, articles, photography/2D/3D items,
                  hero copy, services, testimonials, and About page data into
                  Cloud Firestore so every edit persists permanently.
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <SecondaryButton onClick={() => void handleCheckConnection()}>
                    Test Firestore Connection
                  </SecondaryButton>
                  {connState && (
                    <span className="text-[13px] text-[#AEA8FE]">
                      {connState}
                    </span>
                  )}
                </div>
              </AdminCard>
            </div>
          )}

          {activeTab === "site" && <SiteHeroEditor />}
          {activeTab === "texts" && <TextsEditor />}
          {activeTab === "projects" && <ProjectsEditor />}
          {activeTab === "services" && <ServicesTestimonialsEditor />}
          {activeTab === "articles" && <ArticlesEditor />}
          {activeTab === "personal" && <PersonalEditor />}
          {activeTab === "about" && <AboutEditor />}
          {activeTab === "messages" && <MessagesInbox />}
          {activeTab === "admins" && <AdminsManager />}
        </main>
      </div>

      <ConfirmDialog
        open={seedConfirmOpen}
        title="Seed Default Portfolio to Firestore"
        message="This will write all default site settings, hero copy, services, testimonials, projects, articles, and personal gallery items into Cloud Firestore."
        confirmLabel="Seed Firestore"
        busy={seeding}
        onConfirm={() => void handleSeedConfirmed()}
        onCancel={() => setSeedConfirmOpen(false)}
      />
    </div>
  );
}
