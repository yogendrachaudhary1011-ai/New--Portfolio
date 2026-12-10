import { useEffect, useMemo, useRef, useState } from "react";
import type { SiteConfigData } from "../../data/types";
import { usePortfolioData } from "../../context/PortfolioDataContext";
import { useToast } from "../../context/ToastContext";
import { areSiteConfigsEquivalent } from "../../utils/adminAuth";
import {
  AdminCard,
  AdminSectionHeader,
  DangerButton,
  DirectMediaUpload,
  FieldLabel,
  MultiMediaUploadButton,
  PrimaryButton,
  SecondaryButton,
  TextArea,
  TextInput,
  ToggleCheckbox,
  UnsavedBadge,
} from "./AdminShared";

export function SiteHeroEditor() {
  const { siteConfig, saveSiteConfig, reportAdminError } = usePortfolioData();
  const { toast } = useToast();
  const [draft, setDraft] = useState<SiteConfigData>(() =>
    structuredClone(siteConfig)
  );
  const [saving, setSaving] = useState(false);
  const isDirty = useMemo(
    () => !areSiteConfigsEquivalent(draft, siteConfig),
    [draft, siteConfig]
  );
  const isDirtyRef = useRef(false);
  isDirtyRef.current = isDirty;

  useEffect(() => {
    if (!isDirtyRef.current) {
      setDraft(structuredClone(siteConfig));
    }
  }, [siteConfig]);

  const handleSave = async () => {
    setSaving(true);
    try {
      await saveSiteConfig(draft);
      toast("Site & Hero settings saved to Firestore.", "success");
    } catch (err) {
      const parsed = reportAdminError(err, "Failed to save settings.");
      toast(parsed.message, "error");
    } finally {
      setSaving(false);
    }
  };

  const updateDictHero = (
    loc: "en" | "ne",
    patch: Partial<SiteConfigData["dictionaries"]["en"]["hero"]>
  ) => {
    setDraft((prev) => ({
      ...prev,
      dictionaries: {
        ...prev.dictionaries,
        [loc]: {
          ...prev.dictionaries[loc],
          hero: {
            ...prev.dictionaries[loc].hero,
            ...patch,
          },
        },
      },
    }));
  };

  const updateHeroMeta = (
    loc: "en" | "ne",
    key: keyof SiteConfigData["dictionaries"]["en"]["hero"]["meta"],
    val: string
  ) => {
    setDraft((prev) => ({
      ...prev,
      dictionaries: {
        ...prev.dictionaries,
        [loc]: {
          ...prev.dictionaries[loc],
          hero: {
            ...prev.dictionaries[loc].hero,
            meta: {
              ...prev.dictionaries[loc].hero.meta,
              [key]: val,
            },
          },
        },
      },
    }));
  };

  return (
    <div className="space-y-6">
      <AdminSectionHeader
        title="Site & Hero Settings"
        description="Control global identity, navigation availability, social links, hero typography (EN/NE), portrait image, featured slideshow, and footer/CTA copy."
        actions={
          <>
            <UnsavedBadge visible={isDirty} />
            <SecondaryButton onClick={() => setDraft(structuredClone(siteConfig))}>
              Reset changes
            </SecondaryButton>
            <PrimaryButton onClick={handleSave} disabled={saving}>
              {saving ? "Saving…" : "Save changes"}
            </PrimaryButton>
          </>
        }
      />

      <AdminCard title="Brand Identity & Contact">
        <div className="grid gap-4 md:grid-cols-3">
          <div>
            <FieldLabel>Name</FieldLabel>
            <TextInput
              value={draft.siteMeta.name}
              onChange={(name) =>
                setDraft((p) => ({ ...p, siteMeta: { ...p.siteMeta, name } }))
              }
            />
          </div>
          <div>
            <FieldLabel>Default Role (Title &amp; Fallback)</FieldLabel>
            <TextInput
              value={draft.siteMeta.role}
              onChange={(role) =>
                setDraft((p) => {
                  const shouldSyncEnNav =
                    p.dictionaries.en.nav.role === p.siteMeta.role;
                  return {
                    ...p,
                    siteMeta: { ...p.siteMeta, role },
                    dictionaries: shouldSyncEnNav
                      ? {
                          ...p.dictionaries,
                          en: {
                            ...p.dictionaries.en,
                            nav: { ...p.dictionaries.en.nav, role },
                          },
                        }
                      : p.dictionaries,
                  };
                })
              }
            />
          </div>
          <div>
            <FieldLabel>Studio</FieldLabel>
            <TextInput
              value={draft.siteMeta.studio}
              onChange={(studio) =>
                setDraft((p) => ({ ...p, siteMeta: { ...p.siteMeta, studio } }))
              }
            />
          </div>
          <div>
            <FieldLabel>Location</FieldLabel>
            <TextInput
              value={draft.siteMeta.location}
              onChange={(location) =>
                setDraft((p) => ({ ...p, siteMeta: { ...p.siteMeta, location } }))
              }
            />
          </div>
          <div>
            <FieldLabel>Contact Email (mailto)</FieldLabel>
            <TextInput
              type="email"
              value={draft.siteMeta.email}
              onChange={(email) =>
                setDraft((p) => ({ ...p, siteMeta: { ...p.siteMeta, email } }))
              }
            />
          </div>
          <div>
            <FieldLabel>Email Display Text</FieldLabel>
            <TextInput
              value={draft.siteMeta.emailDisplay}
              onChange={(emailDisplay) =>
                setDraft((p) => ({
                  ...p,
                  siteMeta: { ...p.siteMeta, emailDisplay },
                }))
              }
            />
          </div>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-3">
          <div>
            <FieldLabel>LinkedIn URL</FieldLabel>
            <TextInput
              value={draft.siteMeta.social.linkedin}
              onChange={(linkedin) =>
                setDraft((p) => ({
                  ...p,
                  siteMeta: {
                    ...p.siteMeta,
                    social: { ...p.siteMeta.social, linkedin },
                  },
                }))
              }
            />
          </div>
          <div>
            <FieldLabel>Behance URL</FieldLabel>
            <TextInput
              value={draft.siteMeta.social.behance}
              onChange={(behance) =>
                setDraft((p) => ({
                  ...p,
                  siteMeta: {
                    ...p.siteMeta,
                    social: { ...p.siteMeta.social, behance },
                  },
                }))
              }
            />
          </div>
          <div>
            <FieldLabel>Dribbble URL</FieldLabel>
            <TextInput
              value={draft.siteMeta.social.dribbble}
              onChange={(dribbble) =>
                setDraft((p) => ({
                  ...p,
                  siteMeta: {
                    ...p.siteMeta,
                    social: { ...p.siteMeta.social, dribbble },
                  },
                }))
              }
            />
          </div>
        </div>

        <div className="mt-6 border-t border-[var(--color-border)] pt-5">
          <FieldLabel>Navigation Links Enabled</FieldLabel>
          <div className="mt-3 flex flex-wrap gap-6">
            {(["work", "personal", "about", "contact"] as const).map((key) => (
              <ToggleCheckbox
                key={key}
                label={key.toUpperCase()}
                checked={draft.siteMeta.navEnabled[key]}
                onChange={(checked) =>
                  setDraft((p) => ({
                    ...p,
                    siteMeta: {
                      ...p.siteMeta,
                      navEnabled: { ...p.siteMeta.navEnabled, [key]: checked },
                    },
                  }))
                }
              />
            ))}
          </div>
        </div>

        <div className="mt-6 border-t border-[var(--color-border)] pt-5">
          <FieldLabel>Languages Enabled (Public Site)</FieldLabel>
          <p className="mt-1 text-[12px] text-[var(--color-text-muted)]">
            Enable or disable public languages. When only one language is enabled, the language switcher hides automatically and visitors are routed to the active language.
          </p>
          <div className="mt-3 flex flex-wrap gap-6">
            {(
              [
                { key: "en", label: "English (EN)" },
                { key: "ne", label: "Nepali (NE)" },
              ] as const
            ).map(({ key, label }) => (
              <ToggleCheckbox
                key={key}
                label={label}
                checked={draft.siteMeta.languagesEnabled[key]}
                onChange={(checked) => {
                  const next = {
                    ...draft.siteMeta.languagesEnabled,
                    [key]: checked,
                  };
                  if (!next.en && !next.ne) {
                    toast("At least one language must remain enabled.", "error");
                    return;
                  }
                  setDraft((p) => ({
                    ...p,
                    siteMeta: {
                      ...p.siteMeta,
                      languagesEnabled: next,
                    },
                  }));
                }}
              />
            ))}
          </div>
        </div>
      </AdminCard>

      <AdminCard title="Hero Portrait & Copy">
        <DirectMediaUpload
          label="Hero Portrait Image"
          value={draft.heroPortrait}
          acceptKind="image"
          previewClassName="h-36 w-32"
          helperText="Drag & drop or upload directly to Firestore"
          onChange={(heroPortrait) => setDraft((p) => ({ ...p, heroPortrait }))}
        />

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {(["en", "ne"] as const).map((loc) => {
            const hero = draft.dictionaries[loc].hero;
            return (
              <div
                key={loc}
                className="space-y-4 border border-[var(--color-border)] p-4"
              >
                <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#AEA8FE]">
                  Hero Content ({loc.toUpperCase()})
                </p>
                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <FieldLabel>Before Place</FieldLabel>
                    <TextInput
                      value={hero.beforePlace}
                      onChange={(beforePlace) =>
                        updateDictHero(loc, { beforePlace })
                      }
                    />
                  </div>
                  <div>
                    <FieldLabel>Highlighted Place</FieldLabel>
                    <TextInput
                      value={hero.place}
                      onChange={(place) => updateDictHero(loc, { place })}
                    />
                  </div>
                  <div>
                    <FieldLabel>After Place</FieldLabel>
                    <TextInput
                      value={hero.afterPlace}
                      onChange={(afterPlace) =>
                        updateDictHero(loc, { afterPlace })
                      }
                    />
                  </div>
                </div>
                <div>
                  <FieldLabel>Headline Lines (one per line)</FieldLabel>
                  <TextArea
                    rows={3}
                    value={hero.rest.join("\n")}
                    onChange={(v) =>
                      updateDictHero(loc, {
                        rest: v.trim() === "" ? [] : v.split("\n"),
                      })
                    }
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <FieldLabel>Based Label</FieldLabel>
                    <TextInput
                      value={hero.meta.basedLabel}
                      onChange={(v) => updateHeroMeta(loc, "basedLabel", v)}
                    />
                  </div>
                  <div>
                    <FieldLabel>Based Value</FieldLabel>
                    <TextInput
                      value={hero.meta.based}
                      onChange={(v) => updateHeroMeta(loc, "based", v)}
                    />
                  </div>
                  <div>
                    <FieldLabel>Focus Label</FieldLabel>
                    <TextInput
                      value={hero.meta.focusLabel}
                      onChange={(v) => updateHeroMeta(loc, "focusLabel", v)}
                    />
                  </div>
                  <div>
                    <FieldLabel>Focus Value</FieldLabel>
                    <TextInput
                      value={hero.meta.focus}
                      onChange={(v) => updateHeroMeta(loc, "focus", v)}
                    />
                  </div>
                  <div>
                    <FieldLabel>Languages Label</FieldLabel>
                    <TextInput
                      value={hero.meta.languagesLabel}
                      onChange={(v) => updateHeroMeta(loc, "languagesLabel", v)}
                    />
                  </div>
                  <div>
                    <FieldLabel>Languages Value</FieldLabel>
                    <TextInput
                      value={hero.meta.languages}
                      onChange={(v) => updateHeroMeta(loc, "languages", v)}
                    />
                  </div>
                  <div>
                    <FieldLabel>Open For Label</FieldLabel>
                    <TextInput
                      value={hero.meta.openForLabel}
                      onChange={(v) => updateHeroMeta(loc, "openForLabel", v)}
                    />
                  </div>
                  <div>
                    <FieldLabel>Open For Value</FieldLabel>
                    <TextInput
                      value={hero.meta.openFor}
                      onChange={(v) => updateHeroMeta(loc, "openFor", v)}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </AdminCard>

      <AdminCard title={`Featured Homepage Slideshow (${draft.featuredSlides.length}/30)`}>
        <div className="space-y-3">
          {draft.featuredSlides.map((slide, i) => (
            <div key={i} className="flex flex-wrap items-center gap-3">
              <div className="min-w-[260px] flex-1">
                <DirectMediaUpload
                  value={slide}
                  compact
                  acceptKind="image"
                  previewClassName="h-14 w-24"
                  onChange={(val) =>
                    setDraft((p) => {
                      const next = [...p.featuredSlides];
                      next[i] = val;
                      return { ...p, featuredSlides: next };
                    })
                  }
                />
              </div>
              <DangerButton
                onClick={() =>
                  setDraft((p) => ({
                    ...p,
                    featuredSlides: p.featuredSlides.filter((_, idx) => idx !== i),
                  }))
                }
              >
                Remove
              </DangerButton>
            </div>
          ))}
          {draft.featuredSlides.length < 30 && (
            <MultiMediaUploadButton
              label="+ Upload Slide(s)"
              acceptKind="image"
              maxFiles={30 - draft.featuredSlides.length}
              onUploadedMany={(results) =>
                setDraft((p) => ({
                  ...p,
                  featuredSlides: [
                    ...p.featuredSlides,
                    ...results.map((r) => r.ref),
                  ].slice(0, 30),
                }))
              }
            />
          )}
        </div>
      </AdminCard>

      <AdminCard title="Home Section Headings, Navigation Role, Work & Contact Copy">
        <div className="grid gap-6 md:grid-cols-2">
          {(["en", "ne"] as const).map((loc) => {
            const d = draft.dictionaries[loc];
            return (
              <div
                key={loc}
                className="space-y-3 border border-[var(--color-border)] p-4"
              >
                <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#AEA8FE]">
                  UI Copy ({loc.toUpperCase()})
                </p>
                <div>
                  <FieldLabel>Navbar Role Subtitle</FieldLabel>
                  <TextInput
                    value={d.nav.role}
                    onChange={(val) =>
                      setDraft((p) => ({
                        ...p,
                        dictionaries: {
                          ...p.dictionaries,
                          [loc]: {
                            ...p.dictionaries[loc],
                            nav: { ...p.dictionaries[loc].nav, role: val },
                          },
                        },
                      }))
                    }
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <FieldLabel>Selected Work Heading</FieldLabel>
                    <TextInput
                      value={d.home.selectedWork}
                      onChange={(val) =>
                        setDraft((p) => ({
                          ...p,
                          dictionaries: {
                            ...p.dictionaries,
                            [loc]: {
                              ...p.dictionaries[loc],
                              home: { ...p.dictionaries[loc].home, selectedWork: val },
                            },
                          },
                        }))
                      }
                    />
                  </div>
                  <div>
                    <FieldLabel>Kind Words Heading</FieldLabel>
                    <TextInput
                      value={d.home.kindWords}
                      onChange={(val) =>
                        setDraft((p) => ({
                          ...p,
                          dictionaries: {
                            ...p.dictionaries,
                            [loc]: {
                              ...p.dictionaries[loc],
                              home: { ...p.dictionaries[loc].home, kindWords: val },
                            },
                          },
                        }))
                      }
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <FieldLabel>Articles Heading</FieldLabel>
                    <TextInput
                      value={d.home.thingsWorthSharing}
                      onChange={(val) =>
                        setDraft((p) => ({
                          ...p,
                          dictionaries: {
                            ...p.dictionaries,
                            [loc]: {
                              ...p.dictionaries[loc],
                              home: {
                                ...p.dictionaries[loc].home,
                                thingsWorthSharing: val,
                              },
                            },
                          },
                        }))
                      }
                    />
                  </div>
                  <div>
                    <FieldLabel>Email CTA Kicker</FieldLabel>
                    <TextInput
                      value={d.emailCta.kicker}
                      onChange={(val) =>
                        setDraft((p) => ({
                          ...p,
                          dictionaries: {
                            ...p.dictionaries,
                            [loc]: {
                              ...p.dictionaries[loc],
                              emailCta: { kicker: val },
                            },
                          },
                        }))
                      }
                    />
                  </div>
                </div>
                <div>
                  <FieldLabel>Work Page Heading</FieldLabel>
                  <TextInput
                    value={d.work.pageHeading}
                    onChange={(val) =>
                      setDraft((p) => ({
                        ...p,
                        dictionaries: {
                          ...p.dictionaries,
                          [loc]: {
                            ...p.dictionaries[loc],
                            work: { ...p.dictionaries[loc].work, pageHeading: val },
                          },
                        },
                      }))
                    }
                  />
                </div>
                <div>
                  <FieldLabel>Work Page Intro</FieldLabel>
                  <TextArea
                    rows={2}
                    value={d.work.pageIntro}
                    onChange={(val) =>
                      setDraft((p) => ({
                        ...p,
                        dictionaries: {
                          ...p.dictionaries,
                          [loc]: {
                            ...p.dictionaries[loc],
                            work: { ...p.dictionaries[loc].work, pageIntro: val },
                          },
                        },
                      }))
                    }
                  />
                </div>
                <div>
                  <FieldLabel>Contact Page Heading</FieldLabel>
                  <TextInput
                    value={d.contact.heading}
                    onChange={(val) =>
                      setDraft((p) => ({
                        ...p,
                        dictionaries: {
                          ...p.dictionaries,
                          [loc]: {
                            ...p.dictionaries[loc],
                            contact: {
                              ...p.dictionaries[loc].contact,
                              heading: val,
                            },
                          },
                        },
                      }))
                    }
                  />
                </div>
                <div>
                  <FieldLabel>Contact Page Intro</FieldLabel>
                  <TextArea
                    rows={2}
                    value={d.contact.intro}
                    onChange={(val) =>
                      setDraft((p) => ({
                        ...p,
                        dictionaries: {
                          ...p.dictionaries,
                          [loc]: {
                            ...p.dictionaries[loc],
                            contact: { ...p.dictionaries[loc].contact, intro: val },
                          },
                        },
                      }))
                    }
                  />
                </div>
              </div>
            );
          })}
        </div>
      </AdminCard>
    </div>
  );
}
