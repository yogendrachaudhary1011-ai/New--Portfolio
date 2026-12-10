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
  LocalizedInput,
  LocalizedTextArea,
  MultiMediaUploadButton,
  PrimaryButton,
  SecondaryButton,
  TextInput,
  UnsavedBadge,
} from "./AdminShared";

export function AboutEditor() {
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
      toast("About page saved to Firestore.", "success");
    } catch (err) {
      const parsed = reportAdminError(err, "Failed to save About page.");
      toast(parsed.message, "error");
    } finally {
      setSaving(false);
    }
  };

  const enAbout = draft.dictionaries.en.about;
  const neAbout = draft.dictionaries.ne.about;

  return (
    <div className="space-y-6">
      <AdminSectionHeader
        title="About Page Editor"
        description="Manage bilingual story sections (EN / NE), hero photo, 4-photo grid, skills, tools, and album covers."
        actions={
          <>
            <UnsavedBadge visible={isDirty} />
            <SecondaryButton onClick={() => setDraft(structuredClone(siteConfig))}>
              Reset
            </SecondaryButton>
            <PrimaryButton onClick={handleSave} disabled={saving}>
              {saving ? "Saving…" : "Save changes"}
            </PrimaryButton>
          </>
        }
      />

      <AdminCard title="Intro Headline, Paragraphs & Main Image">
        <div className="space-y-4">
          <DirectMediaUpload
            label="Intro Image"
            value={draft.about.introImage}
            acceptKind="image"
            previewClassName="h-24 w-40"
            onChange={(introImage) =>
              setDraft((p) => ({
                ...p,
                about: { ...p.about, introImage },
              }))
            }
          />
          <LocalizedInput
            label="Intro Image Alt Text"
            value={{ en: enAbout.intro.imageAlt, ne: neAbout.intro.imageAlt }}
            onChange={(val) =>
              setDraft((p) => ({
                ...p,
                dictionaries: {
                  en: {
                    ...p.dictionaries.en,
                    about: {
                      ...p.dictionaries.en.about,
                      intro: { ...p.dictionaries.en.about.intro, imageAlt: val.en },
                    },
                  },
                  ne: {
                    ...p.dictionaries.ne,
                    about: {
                      ...p.dictionaries.ne.about,
                      intro: { ...p.dictionaries.ne.about.intro, imageAlt: val.ne },
                    },
                  },
                },
              }))
            }
          />

          <LocalizedInput
            label="Intro Heading"
            value={{ en: enAbout.intro.heading, ne: neAbout.intro.heading }}
            onChange={(val) =>
              setDraft((p) => ({
                ...p,
                dictionaries: {
                  en: {
                    ...p.dictionaries.en,
                    about: {
                      ...p.dictionaries.en.about,
                      intro: { ...p.dictionaries.en.about.intro, heading: val.en },
                    },
                  },
                  ne: {
                    ...p.dictionaries.ne,
                    about: {
                      ...p.dictionaries.ne.about,
                      intro: { ...p.dictionaries.ne.about.intro, heading: val.ne },
                    },
                  },
                },
              }))
            }
          />

          <LocalizedTextArea
            label="Intro Paragraphs (separate paragraphs with blank line)"
            rows={5}
            value={{
              en: enAbout.intro.paragraphs.join("\n\n"),
              ne: neAbout.intro.paragraphs.join("\n\n"),
            }}
            onChange={(val) =>
              setDraft((p) => ({
                ...p,
                dictionaries: {
                  en: {
                    ...p.dictionaries.en,
                    about: {
                      ...p.dictionaries.en.about,
                      intro: {
                        ...p.dictionaries.en.about.intro,
                        paragraphs: val.en
                          .split(/\n\s*\n/)
                          .map((s) => s.trim())
                          .filter(Boolean),
                      },
                    },
                  },
                  ne: {
                    ...p.dictionaries.ne,
                    about: {
                      ...p.dictionaries.ne.about,
                      intro: {
                        ...p.dictionaries.ne.about.intro,
                        paragraphs: val.ne
                          .split(/\n\s*\n/)
                          .map((s) => s.trim())
                          .filter(Boolean),
                      },
                    },
                  },
                },
              }))
            }
          />
        </div>
      </AdminCard>

      <AdminCard title={`Story Sections (${enAbout.sections.length})`}>
        <div className="space-y-4">
          {enAbout.sections.map((enSec, idx) => {
            const neSec = neAbout.sections[idx] ?? { heading: "", paragraphs: [] };
            return (
              <div
                key={idx}
                className="space-y-4 border border-[var(--color-border)] p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[12px] text-[var(--color-text-muted)]">
                    Section {idx + 1} {idx < 2 ? "(Above photo strip)" : "(Below photo strip)"}
                  </span>
                  <DangerButton
                    onClick={() =>
                      setDraft((p) => ({
                        ...p,
                        dictionaries: {
                          en: {
                            ...p.dictionaries.en,
                            about: {
                              ...p.dictionaries.en.about,
                              sections: p.dictionaries.en.about.sections.filter(
                                (_, i) => i !== idx
                              ),
                            },
                          },
                          ne: {
                            ...p.dictionaries.ne,
                            about: {
                              ...p.dictionaries.ne.about,
                              sections: p.dictionaries.ne.about.sections.filter(
                                (_, i) => i !== idx
                              ),
                            },
                          },
                        },
                      }))
                    }
                  >
                    Delete Section
                  </DangerButton>
                </div>

                <LocalizedInput
                  label="Section Heading"
                  value={{ en: enSec.heading, ne: neSec.heading }}
                  onChange={(val) =>
                    setDraft((p) => {
                      const enSecs = [...p.dictionaries.en.about.sections];
                      const neSecs = [...p.dictionaries.ne.about.sections];
                      enSecs[idx] = { ...enSecs[idx], heading: val.en };
                      neSecs[idx] = {
                        ...(neSecs[idx] ?? { heading: "", paragraphs: [] }),
                        heading: val.ne,
                      };
                      return {
                        ...p,
                        dictionaries: {
                          en: {
                            ...p.dictionaries.en,
                            about: { ...p.dictionaries.en.about, sections: enSecs },
                          },
                          ne: {
                            ...p.dictionaries.ne,
                            about: { ...p.dictionaries.ne.about, sections: neSecs },
                          },
                        },
                      };
                    })
                  }
                />

                <LocalizedTextArea
                  label="Paragraphs (blank line between paragraphs)"
                  rows={6}
                  value={{
                    en: enSec.paragraphs.join("\n\n"),
                    ne: neSec.paragraphs.join("\n\n"),
                  }}
                  onChange={(val) =>
                    setDraft((p) => {
                      const enSecs = [...p.dictionaries.en.about.sections];
                      const neSecs = [...p.dictionaries.ne.about.sections];
                      enSecs[idx] = {
                        ...enSecs[idx],
                        paragraphs: val.en
                          .split(/\n\s*\n/)
                          .map((s) => s.trim())
                          .filter(Boolean),
                      };
                      neSecs[idx] = {
                        ...(neSecs[idx] ?? { heading: "", paragraphs: [] }),
                        paragraphs: val.ne
                          .split(/\n\s*\n/)
                          .map((s) => s.trim())
                          .filter(Boolean),
                      };
                      return {
                        ...p,
                        dictionaries: {
                          en: {
                            ...p.dictionaries.en,
                            about: { ...p.dictionaries.en.about, sections: enSecs },
                          },
                          ne: {
                            ...p.dictionaries.ne,
                            about: { ...p.dictionaries.ne.about, sections: neSecs },
                          },
                        },
                      };
                    })
                  }
                />

                <div className="space-y-3">
                  <DirectMediaUpload
                    label="Optional Inline Photo"
                    value={enSec.image?.src ?? ""}
                    compact
                    allowClear
                    acceptKind="image"
                    previewClassName="h-20 w-28"
                    onChange={(src) =>
                      setDraft((p) => {
                        const enSecs = [...p.dictionaries.en.about.sections];
                        const neSecs = [...p.dictionaries.ne.about.sections];
                        enSecs[idx] = {
                          ...enSecs[idx],
                          image: src.trim()
                            ? { src, alt: enSecs[idx].image?.alt ?? "" }
                            : undefined,
                        };
                        neSecs[idx] = {
                          ...neSecs[idx],
                          image: src.trim()
                            ? { src, alt: neSecs[idx]?.image?.alt ?? "" }
                            : undefined,
                        };
                        return {
                          ...p,
                          dictionaries: {
                            en: {
                              ...p.dictionaries.en,
                              about: { ...p.dictionaries.en.about, sections: enSecs },
                            },
                            ne: {
                              ...p.dictionaries.ne,
                              about: { ...p.dictionaries.ne.about, sections: neSecs },
                            },
                          },
                        };
                      })
                    }
                  />
                  {enSec.image?.src && (
                    <LocalizedInput
                      label="Photo Alt"
                      value={{
                        en: enSec.image?.alt ?? "",
                        ne: neSec.image?.alt ?? "",
                      }}
                      onChange={(val) =>
                        setDraft((p) => {
                          const enSecs = [...p.dictionaries.en.about.sections];
                          const neSecs = [...p.dictionaries.ne.about.sections];
                          const src = enSecs[idx]?.image?.src;
                          if (src) {
                            enSecs[idx] = {
                              ...enSecs[idx],
                              image: { src, alt: val.en },
                            };
                            neSecs[idx] = {
                              ...(neSecs[idx] ?? { heading: "", paragraphs: [] }),
                              image: { src, alt: val.ne },
                            };
                          }
                          return {
                            ...p,
                            dictionaries: {
                              en: {
                                ...p.dictionaries.en,
                                about: { ...p.dictionaries.en.about, sections: enSecs },
                              },
                              ne: {
                                ...p.dictionaries.ne,
                                about: { ...p.dictionaries.ne.about, sections: neSecs },
                              },
                            },
                          };
                        })
                      }
                    />
                  )}
                </div>
              </div>
            );
          })}
          <SecondaryButton
            onClick={() =>
              setDraft((p) => ({
                ...p,
                dictionaries: {
                  en: {
                    ...p.dictionaries.en,
                    about: {
                      ...p.dictionaries.en.about,
                      sections: [
                        ...p.dictionaries.en.about.sections,
                        { heading: "New Section", paragraphs: [""] },
                      ],
                    },
                  },
                  ne: {
                    ...p.dictionaries.ne,
                    about: {
                      ...p.dictionaries.ne.about,
                      sections: [
                        ...p.dictionaries.ne.about.sections,
                        { heading: "नयाँ खण्ड", paragraphs: [""] },
                      ],
                    },
                  },
                },
              }))
            }
          >
            + Add Story Section
          </SecondaryButton>
        </div>
      </AdminCard>

      <AdminCard title="4-Photo Grid">
        <div className="space-y-3">
          {draft.about.photos.map((photo, idx) => (
            <div
              key={idx}
              className="space-y-2 border border-[var(--color-border)] p-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-[260px] flex-1">
                  <DirectMediaUpload
                    value={photo.src}
                    compact
                    acceptKind="image"
                    previewClassName="h-16 w-16"
                    onChange={(src) =>
                      setDraft((p) => {
                        const photos = [...p.about.photos];
                        photos[idx] = { ...photos[idx], src };
                        return { ...p, about: { ...p.about, photos } };
                      })
                    }
                  />
                </div>
                <DangerButton
                  onClick={() =>
                    setDraft((p) => ({
                      ...p,
                      about: {
                        ...p.about,
                        photos: p.about.photos.filter((_, i) => i !== idx),
                      },
                    }))
                  }
                >
                  Remove
                </DangerButton>
              </div>
              <TextInput
                value={photo.alt}
                placeholder="Alt description"
                onChange={(alt) =>
                  setDraft((p) => {
                    const photos = [...p.about.photos];
                    photos[idx] = { ...photos[idx], alt };
                    return { ...p, about: { ...p.about, photos } };
                  })
                }
              />
            </div>
          ))}
          <MultiMediaUploadButton
            label="+ Upload Photo(s)"
            acceptKind="image"
            onUploadedMany={(results) =>
              setDraft((p) => ({
                ...p,
                about: {
                  ...p.about,
                  photos: [
                    ...p.about.photos,
                    ...results.map((r) => ({ src: r.ref, alt: r.fileName })),
                  ],
                },
              }))
            }
          />
        </div>
      </AdminCard>

      <div className="grid gap-6 md:grid-cols-2">
        <AdminCard title="Skills (one per line)">
          <textarea
            rows={5}
            value={draft.about.skills.join("\n")}
            onChange={(e) =>
              setDraft((p) => ({
                ...p,
                about: {
                  ...p.about,
                  skills: e.target.value
                    .split("\n")
                    .map((s) => s.trim())
                    .filter(Boolean),
                },
              }))
            }
            className="w-full border border-[var(--color-border)] bg-[#16191d] p-3 text-[14px] text-[var(--color-text)] outline-none focus:border-[#AEA8FE]"
          />
        </AdminCard>

        <AdminCard title="Tools (one per line)">
          <textarea
            rows={5}
            value={draft.about.tools.join("\n")}
            onChange={(e) =>
              setDraft((p) => ({
                ...p,
                about: {
                  ...p.about,
                  tools: e.target.value
                    .split("\n")
                    .map((s) => s.trim())
                    .filter(Boolean),
                },
              }))
            }
            className="w-full border border-[var(--color-border)] bg-[#16191d] p-3 text-[14px] text-[var(--color-text)] outline-none focus:border-[#AEA8FE]"
          />
        </AdminCard>
      </div>

      <AdminCard title="Albums on Repeat">
        <div className="space-y-3">
          {draft.about.albums.map((src, idx) => (
            <div key={idx} className="flex flex-wrap items-center gap-3">
              <div className="min-w-[260px] flex-1">
                <DirectMediaUpload
                  value={src}
                  compact
                  acceptKind="image"
                  previewClassName="h-14 w-14"
                  onChange={(val) =>
                    setDraft((p) => {
                      const albums = [...p.about.albums];
                      albums[idx] = val;
                      return { ...p, about: { ...p.about, albums } };
                    })
                  }
                />
              </div>
              <DangerButton
                onClick={() =>
                  setDraft((p) => ({
                    ...p,
                    about: {
                      ...p.about,
                      albums: p.about.albums.filter((_, i) => i !== idx),
                    },
                  }))
                }
              >
                Remove
              </DangerButton>
            </div>
          ))}
          <MultiMediaUploadButton
            label="+ Upload Album Cover(s)"
            acceptKind="image"
            onUploadedMany={(results) =>
              setDraft((p) => ({
                ...p,
                about: {
                  ...p.about,
                  albums: [...p.about.albums, ...results.map((r) => r.ref)],
                },
              }))
            }
          />
        </div>
      </AdminCard>
    </div>
  );
}
