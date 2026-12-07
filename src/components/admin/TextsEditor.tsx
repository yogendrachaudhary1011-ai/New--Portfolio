import { useEffect, useState } from "react";
import type { SiteConfigData } from "../../data/types";
import { usePortfolioData } from "../../context/PortfolioDataContext";
import { useToast } from "../../context/ToastContext";
import {
  AdminCard,
  AdminSectionHeader,
  LocalizedInput,
  LocalizedTextArea,
  PrimaryButton,
  SecondaryButton,
} from "./AdminShared";

export function TextsEditor() {
  const { siteConfig, saveSiteConfig } = usePortfolioData();
  const { toast } = useToast();
  const [draft, setDraft] = useState<SiteConfigData>(() =>
    structuredClone(siteConfig)
  );
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setDraft(structuredClone(siteConfig));
  }, [siteConfig]);

  const handleSave = async () => {
    setSaving(true);
    try {
      await saveSiteConfig(draft);
      toast("All UI & page texts saved to Firestore.", "success");
    } catch (err) {
      toast(
        err instanceof Error ? err.message : "Failed to save UI texts.",
        "error"
      );
    } finally {
      setSaving(false);
    }
  };

  const en = draft.dictionaries.en;
  const ne = draft.dictionaries.ne;

  return (
    <div className="space-y-6">
      <AdminSectionHeader
        title="All UI Copy & Legal Texts (EN / NE)"
        description="Edit every remaining text across the entire portfolio: navigation labels, work & project metadata labels, personal filters, about headings, footer, contact form labels/errors/toasts, and the full Privacy Policy."
        actions={
          <>
            <SecondaryButton onClick={() => setDraft(structuredClone(siteConfig))}>
              Reset
            </SecondaryButton>
            <PrimaryButton onClick={handleSave} disabled={saving}>
              {saving ? "Saving…" : "Save All Texts"}
            </PrimaryButton>
          </>
        }
      />

      <AdminCard title="Navigation & Accessibility Labels">
        <div className="space-y-4">
          <LocalizedInput
            label="Work Link"
            value={{ en: en.nav.work, ne: ne.nav.work }}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                dictionaries: {
                  en: { ...p.dictionaries.en, nav: { ...p.dictionaries.en.nav, work: v.en } },
                  ne: { ...p.dictionaries.ne, nav: { ...p.dictionaries.ne.nav, work: v.ne } },
                },
              }))
            }
          />
          <LocalizedInput
            label="Personal Link"
            value={{ en: en.nav.personal, ne: ne.nav.personal }}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                dictionaries: {
                  en: { ...p.dictionaries.en, nav: { ...p.dictionaries.en.nav, personal: v.en } },
                  ne: { ...p.dictionaries.ne, nav: { ...p.dictionaries.ne.nav, personal: v.ne } },
                },
              }))
            }
          />
          <LocalizedInput
            label="About Link"
            value={{ en: en.nav.about, ne: ne.nav.about }}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                dictionaries: {
                  en: { ...p.dictionaries.en, nav: { ...p.dictionaries.en.nav, about: v.en } },
                  ne: { ...p.dictionaries.ne, nav: { ...p.dictionaries.ne.nav, about: v.ne } },
                },
              }))
            }
          />
          <LocalizedInput
            label="Contact CTA Button"
            value={{ en: en.nav.contact, ne: ne.nav.contact }}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                dictionaries: {
                  en: { ...p.dictionaries.en, nav: { ...p.dictionaries.en.nav, contact: v.en } },
                  ne: { ...p.dictionaries.ne, nav: { ...p.dictionaries.ne.nav, contact: v.ne } },
                },
              }))
            }
          />
          <LocalizedInput
            label="Mobile Open Menu Aria Label"
            value={{ en: en.nav.openMenu, ne: ne.nav.openMenu }}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                dictionaries: {
                  en: { ...p.dictionaries.en, nav: { ...p.dictionaries.en.nav, openMenu: v.en } },
                  ne: { ...p.dictionaries.ne, nav: { ...p.dictionaries.ne.nav, openMenu: v.ne } },
                },
              }))
            }
          />
          <LocalizedInput
            label="Mobile Close Menu Aria Label"
            value={{ en: en.nav.closeMenu, ne: ne.nav.closeMenu }}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                dictionaries: {
                  en: { ...p.dictionaries.en, nav: { ...p.dictionaries.en.nav, closeMenu: v.en } },
                  ne: { ...p.dictionaries.ne, nav: { ...p.dictionaries.ne.nav, closeMenu: v.ne } },
                },
              }))
            }
          />
        </div>
      </AdminCard>

      <AdminCard title="Work, Case Study & Articles Labels">
        <div className="space-y-4">
          <LocalizedInput
            label="Filter: All"
            value={{ en: en.work.filterAll, ne: ne.work.filterAll }}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                dictionaries: {
                  en: { ...p.dictionaries.en, work: { ...p.dictionaries.en.work, filterAll: v.en } },
                  ne: { ...p.dictionaries.ne, work: { ...p.dictionaries.ne.work, filterAll: v.ne } },
                },
              }))
            }
          />
          <LocalizedInput
            label="Filter: UX/UI"
            value={{
              en: en.work.filterLabels["ux-ui"],
              ne: ne.work.filterLabels["ux-ui"],
            }}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                dictionaries: {
                  en: {
                    ...p.dictionaries.en,
                    work: {
                      ...p.dictionaries.en.work,
                      filterLabels: { ...p.dictionaries.en.work.filterLabels, "ux-ui": v.en },
                    },
                  },
                  ne: {
                    ...p.dictionaries.ne,
                    work: {
                      ...p.dictionaries.ne.work,
                      filterLabels: { ...p.dictionaries.ne.work.filterLabels, "ux-ui": v.ne },
                    },
                  },
                },
              }))
            }
          />
          <LocalizedInput
            label="Filter: Branding"
            value={{
              en: en.work.filterLabels.branding,
              ne: ne.work.filterLabels.branding,
            }}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                dictionaries: {
                  en: {
                    ...p.dictionaries.en,
                    work: {
                      ...p.dictionaries.en.work,
                      filterLabels: { ...p.dictionaries.en.work.filterLabels, branding: v.en },
                    },
                  },
                  ne: {
                    ...p.dictionaries.ne,
                    work: {
                      ...p.dictionaries.ne.work,
                      filterLabels: { ...p.dictionaries.ne.work.filterLabels, branding: v.ne },
                    },
                  },
                },
              }))
            }
          />
          <LocalizedInput
            label="Accent Tile Pill Label (e.g. view project)"
            value={{ en: en.work.viewProject, ne: ne.work.viewProject }}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                dictionaries: {
                  en: { ...p.dictionaries.en, work: { ...p.dictionaries.en.work, viewProject: v.en } },
                  ne: { ...p.dictionaries.ne, work: { ...p.dictionaries.ne.work, viewProject: v.ne } },
                },
              }))
            }
          />
          <LocalizedInput
            label="Case Study Coming Badge (e.g. Soon / छिट्टै)"
            value={{ en: en.work.comingSoon, ne: ne.work.comingSoon }}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                dictionaries: {
                  en: { ...p.dictionaries.en, work: { ...p.dictionaries.en.work, comingSoon: v.en } },
                  ne: { ...p.dictionaries.ne, work: { ...p.dictionaries.ne.work, comingSoon: v.ne } },
                },
              }))
            }
          />
          <LocalizedInput
            label="More Projects Heading"
            value={{ en: en.work.moreProjects, ne: ne.work.moreProjects }}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                dictionaries: {
                  en: { ...p.dictionaries.en, work: { ...p.dictionaries.en.work, moreProjects: v.en } },
                  ne: { ...p.dictionaries.ne, work: { ...p.dictionaries.ne.work, moreProjects: v.ne } },
                },
              }))
            }
          />
          <LocalizedInput
            label="Case Study Meta Label: Scope"
            value={{ en: en.work.metaLabels.scope, ne: ne.work.metaLabels.scope }}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                dictionaries: {
                  en: {
                    ...p.dictionaries.en,
                    work: {
                      ...p.dictionaries.en.work,
                      metaLabels: { ...p.dictionaries.en.work.metaLabels, scope: v.en },
                    },
                  },
                  ne: {
                    ...p.dictionaries.ne,
                    work: {
                      ...p.dictionaries.ne.work,
                      metaLabels: { ...p.dictionaries.ne.work.metaLabels, scope: v.ne },
                    },
                  },
                },
              }))
            }
          />
          <LocalizedInput
            label="Case Study Meta Label: Role"
            value={{ en: en.work.metaLabels.role, ne: ne.work.metaLabels.role }}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                dictionaries: {
                  en: {
                    ...p.dictionaries.en,
                    work: {
                      ...p.dictionaries.en.work,
                      metaLabels: { ...p.dictionaries.en.work.metaLabels, role: v.en },
                    },
                  },
                  ne: {
                    ...p.dictionaries.ne,
                    work: {
                      ...p.dictionaries.ne.work,
                      metaLabels: { ...p.dictionaries.ne.work.metaLabels, role: v.ne },
                    },
                  },
                },
              }))
            }
          />
          <LocalizedInput
            label="Case Study Meta Label: Client"
            value={{ en: en.work.metaLabels.client, ne: ne.work.metaLabels.client }}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                dictionaries: {
                  en: {
                    ...p.dictionaries.en,
                    work: {
                      ...p.dictionaries.en.work,
                      metaLabels: { ...p.dictionaries.en.work.metaLabels, client: v.en },
                    },
                  },
                  ne: {
                    ...p.dictionaries.ne,
                    work: {
                      ...p.dictionaries.ne.work,
                      metaLabels: { ...p.dictionaries.ne.work.metaLabels, client: v.ne },
                    },
                  },
                },
              }))
            }
          />
          <LocalizedInput
            label="Case Study Meta Label: Year"
            value={{ en: en.work.metaLabels.year, ne: ne.work.metaLabels.year }}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                dictionaries: {
                  en: {
                    ...p.dictionaries.en,
                    work: {
                      ...p.dictionaries.en.work,
                      metaLabels: { ...p.dictionaries.en.work.metaLabels, year: v.en },
                    },
                  },
                  ne: {
                    ...p.dictionaries.ne,
                    work: {
                      ...p.dictionaries.ne.work,
                      metaLabels: { ...p.dictionaries.ne.work.metaLabels, year: v.ne },
                    },
                  },
                },
              }))
            }
          />
          <LocalizedInput
            label="Default Comparison Label: Before"
            value={{
              en: en.work.comparisonDefaults.before,
              ne: ne.work.comparisonDefaults.before,
            }}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                dictionaries: {
                  en: {
                    ...p.dictionaries.en,
                    work: {
                      ...p.dictionaries.en.work,
                      comparisonDefaults: { ...p.dictionaries.en.work.comparisonDefaults, before: v.en },
                    },
                  },
                  ne: {
                    ...p.dictionaries.ne,
                    work: {
                      ...p.dictionaries.ne.work,
                      comparisonDefaults: { ...p.dictionaries.ne.work.comparisonDefaults, before: v.ne },
                    },
                  },
                },
              }))
            }
          />
          <LocalizedInput
            label="Default Comparison Label: After"
            value={{
              en: en.work.comparisonDefaults.after,
              ne: ne.work.comparisonDefaults.after,
            }}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                dictionaries: {
                  en: {
                    ...p.dictionaries.en,
                    work: {
                      ...p.dictionaries.en.work,
                      comparisonDefaults: { ...p.dictionaries.en.work.comparisonDefaults, after: v.en },
                    },
                  },
                  ne: {
                    ...p.dictionaries.ne,
                    work: {
                      ...p.dictionaries.ne.work,
                      comparisonDefaults: { ...p.dictionaries.ne.work.comparisonDefaults, after: v.ne },
                    },
                  },
                },
              }))
            }
          />
          <LocalizedInput
            label="Article Detail: More Articles Heading"
            value={{ en: en.articles.moreArticles, ne: ne.articles.moreArticles }}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                dictionaries: {
                  en: { ...p.dictionaries.en, articles: { moreArticles: v.en } },
                  ne: { ...p.dictionaries.ne, articles: { moreArticles: v.ne } },
                },
              }))
            }
          />
        </div>
      </AdminCard>

      <AdminCard title="Personal Filters, Empty State & Home Controls">
        <div className="space-y-4">
          <LocalizedInput
            label="Empty Gallery Text"
            value={{ en: en.personal.empty, ne: ne.personal.empty }}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                dictionaries: {
                  en: { ...p.dictionaries.en, personal: { ...p.dictionaries.en.personal, empty: v.en } },
                  ne: { ...p.dictionaries.ne, personal: { ...p.dictionaries.ne.personal, empty: v.ne } },
                },
              }))
            }
          />
          {(["all", "sport", "people", "nature", "product", "other"] as const).map(
            (key) => (
              <LocalizedInput
                key={key}
                label={`Photography Filter: ${key.toUpperCase()}`}
                value={{
                  en: en.personal.filters[key],
                  ne: ne.personal.filters[key],
                }}
                onChange={(v) =>
                  setDraft((p) => ({
                    ...p,
                    dictionaries: {
                      en: {
                        ...p.dictionaries.en,
                        personal: {
                          ...p.dictionaries.en.personal,
                          filters: { ...p.dictionaries.en.personal.filters, [key]: v.en },
                        },
                      },
                      ne: {
                        ...p.dictionaries.ne,
                        personal: {
                          ...p.dictionaries.ne.personal,
                          filters: { ...p.dictionaries.ne.personal.filters, [key]: v.ne },
                        },
                      },
                    },
                  }))
                }
              />
            )
          )}
          <LocalizedInput
            label="Slideshow Play Aria Label"
            value={{ en: en.home.playSlideshow, ne: ne.home.playSlideshow }}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                dictionaries: {
                  en: { ...p.dictionaries.en, home: { ...p.dictionaries.en.home, playSlideshow: v.en } },
                  ne: { ...p.dictionaries.ne, home: { ...p.dictionaries.ne.home, playSlideshow: v.ne } },
                },
              }))
            }
          />
          <LocalizedInput
            label="Slideshow Pause Aria Label"
            value={{ en: en.home.pauseSlideshow, ne: ne.home.pauseSlideshow }}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                dictionaries: {
                  en: { ...p.dictionaries.en, home: { ...p.dictionaries.en.home, pauseSlideshow: v.en } },
                  ne: { ...p.dictionaries.ne, home: { ...p.dictionaries.ne.home, pauseSlideshow: v.ne } },
                },
              }))
            }
          />
        </div>
      </AdminCard>

      <AdminCard title="About Section Headings & Footer">
        <div className="space-y-4">
          <LocalizedInput
            label="Skills Heading"
            value={{ en: en.about.skills.skillsHeading, ne: ne.about.skills.skillsHeading }}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                dictionaries: {
                  en: {
                    ...p.dictionaries.en,
                    about: {
                      ...p.dictionaries.en.about,
                      skills: { ...p.dictionaries.en.about.skills, skillsHeading: v.en },
                    },
                  },
                  ne: {
                    ...p.dictionaries.ne,
                    about: {
                      ...p.dictionaries.ne.about,
                      skills: { ...p.dictionaries.ne.about.skills, skillsHeading: v.ne },
                    },
                  },
                },
              }))
            }
          />
          <LocalizedInput
            label="Tools Heading"
            value={{ en: en.about.skills.toolsHeading, ne: ne.about.skills.toolsHeading }}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                dictionaries: {
                  en: {
                    ...p.dictionaries.en,
                    about: {
                      ...p.dictionaries.en.about,
                      skills: { ...p.dictionaries.en.about.skills, toolsHeading: v.en },
                    },
                  },
                  ne: {
                    ...p.dictionaries.ne,
                    about: {
                      ...p.dictionaries.ne.about,
                      skills: { ...p.dictionaries.ne.about.skills, toolsHeading: v.ne },
                    },
                  },
                },
              }))
            }
          />
          <LocalizedInput
            label="Albums on Repeat Heading"
            value={{ en: en.about.music.heading, ne: ne.about.music.heading }}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                dictionaries: {
                  en: { ...p.dictionaries.en, about: { ...p.dictionaries.en.about, music: { heading: v.en } } },
                  ne: { ...p.dictionaries.ne, about: { ...p.dictionaries.ne.about, music: { heading: v.ne } } },
                },
              }))
            }
          />
          <LocalizedInput
            label="Footer Designed By ({name} replaced automatically)"
            value={{ en: en.footer.designedBy, ne: ne.footer.designedBy }}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                dictionaries: {
                  en: { ...p.dictionaries.en, footer: { ...p.dictionaries.en.footer, designedBy: v.en } },
                  ne: { ...p.dictionaries.ne, footer: { ...p.dictionaries.ne.footer, designedBy: v.ne } },
                },
              }))
            }
          />
          <LocalizedInput
            label="Footer City Label"
            value={{ en: en.footer.prague, ne: ne.footer.prague }}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                dictionaries: {
                  en: { ...p.dictionaries.en, footer: { ...p.dictionaries.en.footer, prague: v.en } },
                  ne: { ...p.dictionaries.ne, footer: { ...p.dictionaries.ne.footer, prague: v.ne } },
                },
              }))
            }
          />
          <LocalizedInput
            label="Footer Privacy Link"
            value={{ en: en.footer.privacy, ne: ne.footer.privacy }}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                dictionaries: {
                  en: { ...p.dictionaries.en, footer: { ...p.dictionaries.en.footer, privacy: v.en } },
                  ne: { ...p.dictionaries.ne, footer: { ...p.dictionaries.ne.footer, privacy: v.ne } },
                },
              }))
            }
          />
        </div>
      </AdminCard>

      <AdminCard title="Contact Form Labels, Placeholders, Errors & Toasts">
        <div className="space-y-4">
          <LocalizedInput
            label="Name Label"
            value={{ en: en.contact.nameLabel, ne: ne.contact.nameLabel }}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                dictionaries: {
                  en: { ...p.dictionaries.en, contact: { ...p.dictionaries.en.contact, nameLabel: v.en } },
                  ne: { ...p.dictionaries.ne, contact: { ...p.dictionaries.ne.contact, nameLabel: v.ne } },
                },
              }))
            }
          />
          <LocalizedInput
            label="Name Placeholder"
            value={{ en: en.contact.namePlaceholder, ne: ne.contact.namePlaceholder }}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                dictionaries: {
                  en: { ...p.dictionaries.en, contact: { ...p.dictionaries.en.contact, namePlaceholder: v.en } },
                  ne: { ...p.dictionaries.ne, contact: { ...p.dictionaries.ne.contact, namePlaceholder: v.ne } },
                },
              }))
            }
          />
          <LocalizedInput
            label="Email Label"
            value={{ en: en.contact.emailLabel, ne: ne.contact.emailLabel }}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                dictionaries: {
                  en: { ...p.dictionaries.en, contact: { ...p.dictionaries.en.contact, emailLabel: v.en } },
                  ne: { ...p.dictionaries.ne, contact: { ...p.dictionaries.ne.contact, emailLabel: v.ne } },
                },
              }))
            }
          />
          <LocalizedInput
            label="Email Placeholder"
            value={{ en: en.contact.emailPlaceholder, ne: ne.contact.emailPlaceholder }}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                dictionaries: {
                  en: { ...p.dictionaries.en, contact: { ...p.dictionaries.en.contact, emailPlaceholder: v.en } },
                  ne: { ...p.dictionaries.ne, contact: { ...p.dictionaries.ne.contact, emailPlaceholder: v.ne } },
                },
              }))
            }
          />
          <LocalizedInput
            label="Subject Label"
            value={{ en: en.contact.subjectLabel, ne: ne.contact.subjectLabel }}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                dictionaries: {
                  en: { ...p.dictionaries.en, contact: { ...p.dictionaries.en.contact, subjectLabel: v.en } },
                  ne: { ...p.dictionaries.ne, contact: { ...p.dictionaries.ne.contact, subjectLabel: v.ne } },
                },
              }))
            }
          />
          <LocalizedInput
            label="Subject Placeholder"
            value={{ en: en.contact.subjectPlaceholder, ne: ne.contact.subjectPlaceholder }}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                dictionaries: {
                  en: { ...p.dictionaries.en, contact: { ...p.dictionaries.en.contact, subjectPlaceholder: v.en } },
                  ne: { ...p.dictionaries.ne, contact: { ...p.dictionaries.ne.contact, subjectPlaceholder: v.ne } },
                },
              }))
            }
          />
          <LocalizedInput
            label="Message Label"
            value={{ en: en.contact.messageLabel, ne: ne.contact.messageLabel }}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                dictionaries: {
                  en: { ...p.dictionaries.en, contact: { ...p.dictionaries.en.contact, messageLabel: v.en } },
                  ne: { ...p.dictionaries.ne, contact: { ...p.dictionaries.ne.contact, messageLabel: v.ne } },
                },
              }))
            }
          />
          <LocalizedInput
            label="Message Placeholder"
            value={{ en: en.contact.messagePlaceholder, ne: ne.contact.messagePlaceholder }}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                dictionaries: {
                  en: { ...p.dictionaries.en, contact: { ...p.dictionaries.en.contact, messagePlaceholder: v.en } },
                  ne: { ...p.dictionaries.ne, contact: { ...p.dictionaries.ne.contact, messagePlaceholder: v.ne } },
                },
              }))
            }
          />
          <LocalizedInput
            label="Submit Button Text"
            value={{ en: en.contact.submit, ne: ne.contact.submit }}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                dictionaries: {
                  en: { ...p.dictionaries.en, contact: { ...p.dictionaries.en.contact, submit: v.en } },
                  ne: { ...p.dictionaries.ne, contact: { ...p.dictionaries.ne.contact, submit: v.ne } },
                },
              }))
            }
          />
          <LocalizedInput
            label="Sending State Text"
            value={{ en: en.contact.sending, ne: ne.contact.sending }}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                dictionaries: {
                  en: { ...p.dictionaries.en, contact: { ...p.dictionaries.en.contact, sending: v.en } },
                  ne: { ...p.dictionaries.ne, contact: { ...p.dictionaries.ne.contact, sending: v.ne } },
                },
              }))
            }
          />
          <LocalizedInput
            label="Consent Text Prefix"
            value={{ en: en.contact.consentPrefix, ne: ne.contact.consentPrefix }}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                dictionaries: {
                  en: { ...p.dictionaries.en, contact: { ...p.dictionaries.en.contact, consentPrefix: v.en } },
                  ne: { ...p.dictionaries.ne, contact: { ...p.dictionaries.ne.contact, consentPrefix: v.ne } },
                },
              }))
            }
          />
          <LocalizedInput
            label="Privacy Link Text"
            value={{ en: en.contact.privacyLink, ne: ne.contact.privacyLink }}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                dictionaries: {
                  en: { ...p.dictionaries.en, contact: { ...p.dictionaries.en.contact, privacyLink: v.en } },
                  ne: { ...p.dictionaries.ne, contact: { ...p.dictionaries.ne.contact, privacyLink: v.ne } },
                },
              }))
            }
          />
          <LocalizedInput
            label="Validation Error: Missing Name"
            value={{ en: en.contact.errors.name, ne: ne.contact.errors.name }}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                dictionaries: {
                  en: {
                    ...p.dictionaries.en,
                    contact: { ...p.dictionaries.en.contact, errors: { ...p.dictionaries.en.contact.errors, name: v.en } },
                  },
                  ne: {
                    ...p.dictionaries.ne,
                    contact: { ...p.dictionaries.ne.contact, errors: { ...p.dictionaries.ne.contact.errors, name: v.ne } },
                  },
                },
              }))
            }
          />
          <LocalizedInput
            label="Validation Error: Missing Email"
            value={{ en: en.contact.errors.email, ne: ne.contact.errors.email }}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                dictionaries: {
                  en: {
                    ...p.dictionaries.en,
                    contact: { ...p.dictionaries.en.contact, errors: { ...p.dictionaries.en.contact.errors, email: v.en } },
                  },
                  ne: {
                    ...p.dictionaries.ne,
                    contact: { ...p.dictionaries.ne.contact, errors: { ...p.dictionaries.ne.contact.errors, email: v.ne } },
                  },
                },
              }))
            }
          />
          <LocalizedInput
            label="Validation Error: Invalid Email"
            value={{ en: en.contact.errors.emailInvalid, ne: ne.contact.errors.emailInvalid }}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                dictionaries: {
                  en: {
                    ...p.dictionaries.en,
                    contact: {
                      ...p.dictionaries.en.contact,
                      errors: { ...p.dictionaries.en.contact.errors, emailInvalid: v.en },
                    },
                  },
                  ne: {
                    ...p.dictionaries.ne,
                    contact: {
                      ...p.dictionaries.ne.contact,
                      errors: { ...p.dictionaries.ne.contact.errors, emailInvalid: v.ne },
                    },
                  },
                },
              }))
            }
          />
          <LocalizedInput
            label="Validation Error: Missing Message"
            value={{ en: en.contact.errors.message, ne: ne.contact.errors.message }}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                dictionaries: {
                  en: {
                    ...p.dictionaries.en,
                    contact: { ...p.dictionaries.en.contact, errors: { ...p.dictionaries.en.contact.errors, message: v.en } },
                  },
                  ne: {
                    ...p.dictionaries.ne,
                    contact: { ...p.dictionaries.ne.contact, errors: { ...p.dictionaries.ne.contact.errors, message: v.ne } },
                  },
                },
              }))
            }
          />
          <LocalizedInput
            label="Success Toast Message"
            value={{ en: en.contact.toast.success, ne: ne.contact.toast.success }}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                dictionaries: {
                  en: {
                    ...p.dictionaries.en,
                    contact: { ...p.dictionaries.en.contact, toast: { ...p.dictionaries.en.contact.toast, success: v.en } },
                  },
                  ne: {
                    ...p.dictionaries.ne,
                    contact: { ...p.dictionaries.ne.contact, toast: { ...p.dictionaries.ne.contact.toast, success: v.ne } },
                  },
                },
              }))
            }
          />
          <LocalizedInput
            label="Error Toast Message"
            value={{ en: en.contact.toast.genericError, ne: ne.contact.toast.genericError }}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                dictionaries: {
                  en: {
                    ...p.dictionaries.en,
                    contact: {
                      ...p.dictionaries.en.contact,
                      toast: { ...p.dictionaries.en.contact.toast, genericError: v.en },
                    },
                  },
                  ne: {
                    ...p.dictionaries.ne,
                    contact: {
                      ...p.dictionaries.ne.contact,
                      toast: { ...p.dictionaries.ne.contact.toast, genericError: v.ne },
                    },
                  },
                },
              }))
            }
          />
        </div>
      </AdminCard>

      <AdminCard title="Privacy Policy Page (/privacy)">
        <div className="space-y-4">
          <LocalizedInput
            label="Eyebrow Label"
            value={{ en: en.privacy.eyebrow, ne: ne.privacy.eyebrow }}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                dictionaries: {
                  en: { ...p.dictionaries.en, privacy: { ...p.dictionaries.en.privacy, eyebrow: v.en } },
                  ne: { ...p.dictionaries.ne, privacy: { ...p.dictionaries.ne.privacy, eyebrow: v.ne } },
                },
              }))
            }
          />
          <LocalizedInput
            label="Page Title"
            value={{ en: en.privacy.title, ne: ne.privacy.title }}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                dictionaries: {
                  en: { ...p.dictionaries.en, privacy: { ...p.dictionaries.en.privacy, title: v.en } },
                  ne: { ...p.dictionaries.ne, privacy: { ...p.dictionaries.ne.privacy, title: v.ne } },
                },
              }))
            }
          />
          <LocalizedInput
            label="Last Updated Line"
            value={{ en: en.privacy.lastUpdated, ne: ne.privacy.lastUpdated }}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                dictionaries: {
                  en: { ...p.dictionaries.en, privacy: { ...p.dictionaries.en.privacy, lastUpdated: v.en } },
                  ne: { ...p.dictionaries.ne, privacy: { ...p.dictionaries.ne.privacy, lastUpdated: v.ne } },
                },
              }))
            }
          />
          <LocalizedTextArea
            label="Introduction ({name} substituted)"
            rows={3}
            value={{ en: en.privacy.intro, ne: ne.privacy.intro }}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                dictionaries: {
                  en: { ...p.dictionaries.en, privacy: { ...p.dictionaries.en.privacy, intro: v.en } },
                  ne: { ...p.dictionaries.ne, privacy: { ...p.dictionaries.ne.privacy, intro: v.ne } },
                },
              }))
            }
          />
          <LocalizedInput
            label="Data Controller Heading"
            value={{
              en: en.privacy.dataControllerHeading,
              ne: ne.privacy.dataControllerHeading,
            }}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                dictionaries: {
                  en: {
                    ...p.dictionaries.en,
                    privacy: { ...p.dictionaries.en.privacy, dataControllerHeading: v.en },
                  },
                  ne: {
                    ...p.dictionaries.ne,
                    privacy: { ...p.dictionaries.ne.privacy, dataControllerHeading: v.ne },
                  },
                },
              }))
            }
          />
          <LocalizedTextArea
            label="Data Controller Body ({name}, {location})"
            rows={2}
            value={{
              en: en.privacy.dataControllerPrefix,
              ne: ne.privacy.dataControllerPrefix,
            }}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                dictionaries: {
                  en: {
                    ...p.dictionaries.en,
                    privacy: { ...p.dictionaries.en.privacy, dataControllerPrefix: v.en },
                  },
                  ne: {
                    ...p.dictionaries.ne,
                    privacy: { ...p.dictionaries.ne.privacy, dataControllerPrefix: v.ne },
                  },
                },
              }))
            }
          />
          <LocalizedInput
            label="What Data Processed Heading"
            value={{
              en: en.privacy.dataProcessedHeading,
              ne: ne.privacy.dataProcessedHeading,
            }}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                dictionaries: {
                  en: {
                    ...p.dictionaries.en,
                    privacy: { ...p.dictionaries.en.privacy, dataProcessedHeading: v.en },
                  },
                  ne: {
                    ...p.dictionaries.ne,
                    privacy: { ...p.dictionaries.ne.privacy, dataProcessedHeading: v.ne },
                  },
                },
              }))
            }
          />
          <LocalizedTextArea
            label="Contact Lawful Basis Paragraph"
            rows={3}
            value={{
              en: en.privacy.contactFormLawfulBasis,
              ne: ne.privacy.contactFormLawfulBasis,
            }}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                dictionaries: {
                  en: {
                    ...p.dictionaries.en,
                    privacy: { ...p.dictionaries.en.privacy, contactFormLawfulBasis: v.en },
                  },
                  ne: {
                    ...p.dictionaries.ne,
                    privacy: { ...p.dictionaries.ne.privacy, contactFormLawfulBasis: v.ne },
                  },
                },
              }))
            }
          />
          <LocalizedInput
            label="Cookies Subheading"
            value={{
              en: en.privacy.cookiesSubheading,
              ne: ne.privacy.cookiesSubheading,
            }}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                dictionaries: {
                  en: { ...p.dictionaries.en, privacy: { ...p.dictionaries.en.privacy, cookiesSubheading: v.en } },
                  ne: { ...p.dictionaries.ne, privacy: { ...p.dictionaries.ne.privacy, cookiesSubheading: v.ne } },
                },
              }))
            }
          />
          <LocalizedTextArea
            label="Cookies & Tracking Paragraph"
            rows={3}
            value={{ en: en.privacy.cookiesBody, ne: ne.privacy.cookiesBody }}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                dictionaries: {
                  en: { ...p.dictionaries.en, privacy: { ...p.dictionaries.en.privacy, cookiesBody: v.en } },
                  ne: { ...p.dictionaries.ne, privacy: { ...p.dictionaries.ne.privacy, cookiesBody: v.ne } },
                },
              }))
            }
          />
          <LocalizedInput
            label="Retention Heading"
            value={{
              en: en.privacy.retentionHeading,
              ne: ne.privacy.retentionHeading,
            }}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                dictionaries: {
                  en: { ...p.dictionaries.en, privacy: { ...p.dictionaries.en.privacy, retentionHeading: v.en } },
                  ne: { ...p.dictionaries.ne, privacy: { ...p.dictionaries.ne.privacy, retentionHeading: v.ne } },
                },
              }))
            }
          />
          <LocalizedTextArea
            label="Retention Paragraph"
            rows={3}
            value={{ en: en.privacy.retentionBody, ne: ne.privacy.retentionBody }}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                dictionaries: {
                  en: { ...p.dictionaries.en, privacy: { ...p.dictionaries.en.privacy, retentionBody: v.en } },
                  ne: { ...p.dictionaries.ne, privacy: { ...p.dictionaries.ne.privacy, retentionBody: v.ne } },
                },
              }))
            }
          />
          <LocalizedInput
            label="Rights Heading"
            value={{ en: en.privacy.rightsHeading, ne: ne.privacy.rightsHeading }}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                dictionaries: {
                  en: { ...p.dictionaries.en, privacy: { ...p.dictionaries.en.privacy, rightsHeading: v.en } },
                  ne: { ...p.dictionaries.ne, privacy: { ...p.dictionaries.ne.privacy, rightsHeading: v.ne } },
                },
              }))
            }
          />
          <LocalizedTextArea
            label="Rights Bullet List (one per line)"
            rows={5}
            value={{
              en: en.privacy.rightsItems.join("\n"),
              ne: ne.privacy.rightsItems.join("\n"),
            }}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                dictionaries: {
                  en: {
                    ...p.dictionaries.en,
                    privacy: {
                      ...p.dictionaries.en.privacy,
                      rightsItems: v.en
                        .split("\n")
                        .map((s) => s.trim())
                        .filter(Boolean),
                    },
                  },
                  ne: {
                    ...p.dictionaries.ne,
                    privacy: {
                      ...p.dictionaries.ne.privacy,
                      rightsItems: v.ne
                        .split("\n")
                        .map((s) => s.trim())
                        .filter(Boolean),
                    },
                  },
                },
              }))
            }
          />
          <LocalizedInput
            label="Changes Heading"
            value={{ en: en.privacy.changesHeading, ne: ne.privacy.changesHeading }}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                dictionaries: {
                  en: { ...p.dictionaries.en, privacy: { ...p.dictionaries.en.privacy, changesHeading: v.en } },
                  ne: { ...p.dictionaries.ne, privacy: { ...p.dictionaries.ne.privacy, changesHeading: v.ne } },
                },
              }))
            }
          />
          <LocalizedTextArea
            label="Changes Paragraph"
            rows={2}
            value={{ en: en.privacy.changesBody, ne: ne.privacy.changesBody }}
            onChange={(v) =>
              setDraft((p) => ({
                ...p,
                dictionaries: {
                  en: { ...p.dictionaries.en, privacy: { ...p.dictionaries.en.privacy, changesBody: v.en } },
                  ne: { ...p.dictionaries.ne, privacy: { ...p.dictionaries.ne.privacy, changesBody: v.ne } },
                },
              }))
            }
          />
        </div>
      </AdminCard>
    </div>
  );
}
