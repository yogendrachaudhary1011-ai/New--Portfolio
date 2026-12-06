import { useEffect, useState } from "react";
import type { SiteConfigData } from "../../data/types";
import { usePortfolioData } from "../../context/PortfolioDataContext";
import { useToast } from "../../context/ToastContext";
import {
  AdminCard,
  AdminSectionHeader,
  DangerButton,
  FieldLabel,
  ImagePreviewThumb,
  LocalizedInput,
  LocalizedTextArea,
  PrimaryButton,
  SecondaryButton,
  TextInput,
} from "./AdminShared";

export function AboutEditor() {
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
      toast("About page saved to Firestore.", "success");
    } catch (err) {
      toast(
        err instanceof Error ? err.message : "Failed to save About page.",
        "error"
      );
    } finally {
      setSaving(false);
    }
  };

  const enAbout = draft.dictionaries.en.about;
  const csAbout = draft.dictionaries.cs.about;

  return (
    <div className="space-y-6">
      <AdminSectionHeader
        title="About Page Editor"
        description="Manage bilingual story sections, hero photo, 4-photo grid, skills, tools, and album covers."
        actions={
          <>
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
          <div className="flex flex-col gap-4 md:flex-row md:items-start">
            <ImagePreviewThumb
              src={draft.about.introImage}
              className="h-24 w-40 shrink-0"
            />
            <div className="flex-1 space-y-3">
              <div>
                <FieldLabel>Intro Image Path / URL</FieldLabel>
                <TextInput
                  value={draft.about.introImage}
                  onChange={(introImage) =>
                    setDraft((p) => ({
                      ...p,
                      about: { ...p.about, introImage },
                    }))
                  }
                />
              </div>
              <LocalizedInput
                label="Intro Image Alt Text"
                value={{ en: enAbout.intro.imageAlt, cs: csAbout.intro.imageAlt }}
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
                      cs: {
                        ...p.dictionaries.cs,
                        about: {
                          ...p.dictionaries.cs.about,
                          intro: { ...p.dictionaries.cs.about.intro, imageAlt: val.cs },
                        },
                      },
                    },
                  }))
                }
              />
            </div>
          </div>

          <LocalizedInput
            label="Intro Heading"
            value={{ en: enAbout.intro.heading, cs: csAbout.intro.heading }}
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
                  cs: {
                    ...p.dictionaries.cs,
                    about: {
                      ...p.dictionaries.cs.about,
                      intro: { ...p.dictionaries.cs.about.intro, heading: val.cs },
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
              cs: csAbout.intro.paragraphs.join("\n\n"),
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
                  cs: {
                    ...p.dictionaries.cs,
                    about: {
                      ...p.dictionaries.cs.about,
                      intro: {
                        ...p.dictionaries.cs.about.intro,
                        paragraphs: val.cs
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
            const csSec = csAbout.sections[idx] ?? { heading: "", paragraphs: [] };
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
                          cs: {
                            ...p.dictionaries.cs,
                            about: {
                              ...p.dictionaries.cs.about,
                              sections: p.dictionaries.cs.about.sections.filter(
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
                  value={{ en: enSec.heading, cs: csSec.heading }}
                  onChange={(val) =>
                    setDraft((p) => {
                      const enSecs = [...p.dictionaries.en.about.sections];
                      const csSecs = [...p.dictionaries.cs.about.sections];
                      enSecs[idx] = { ...enSecs[idx], heading: val.en };
                      csSecs[idx] = {
                        ...(csSecs[idx] ?? { heading: "", paragraphs: [] }),
                        heading: val.cs,
                      };
                      return {
                        ...p,
                        dictionaries: {
                          en: {
                            ...p.dictionaries.en,
                            about: { ...p.dictionaries.en.about, sections: enSecs },
                          },
                          cs: {
                            ...p.dictionaries.cs,
                            about: { ...p.dictionaries.cs.about, sections: csSecs },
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
                    cs: csSec.paragraphs.join("\n\n"),
                  }}
                  onChange={(val) =>
                    setDraft((p) => {
                      const enSecs = [...p.dictionaries.en.about.sections];
                      const csSecs = [...p.dictionaries.cs.about.sections];
                      enSecs[idx] = {
                        ...enSecs[idx],
                        paragraphs: val.en
                          .split(/\n\s*\n/)
                          .map((s) => s.trim())
                          .filter(Boolean),
                      };
                      csSecs[idx] = {
                        ...(csSecs[idx] ?? { heading: "", paragraphs: [] }),
                        paragraphs: val.cs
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
                          cs: {
                            ...p.dictionaries.cs,
                            about: { ...p.dictionaries.cs.about, sections: csSecs },
                          },
                        },
                      };
                    })
                  }
                />

                <div className="grid gap-3 md:grid-cols-2">
                  <div>
                    <FieldLabel>Optional Inline Photo URL</FieldLabel>
                    <TextInput
                      value={enSec.image?.src ?? ""}
                      placeholder="/images/about/working.jpeg"
                      onChange={(src) =>
                        setDraft((p) => {
                          const enSecs = [...p.dictionaries.en.about.sections];
                          const csSecs = [...p.dictionaries.cs.about.sections];
                          enSecs[idx] = {
                            ...enSecs[idx],
                            image: src.trim()
                              ? { src, alt: enSecs[idx].image?.alt ?? "" }
                              : undefined,
                          };
                          csSecs[idx] = {
                            ...csSecs[idx],
                            image: src.trim()
                              ? { src, alt: csSecs[idx]?.image?.alt ?? "" }
                              : undefined,
                          };
                          return {
                            ...p,
                            dictionaries: {
                              en: {
                                ...p.dictionaries.en,
                                about: { ...p.dictionaries.en.about, sections: enSecs },
                              },
                              cs: {
                                ...p.dictionaries.cs,
                                about: { ...p.dictionaries.cs.about, sections: csSecs },
                              },
                            },
                          };
                        })
                      }
                    />
                  </div>
                  <div>
                    <LocalizedInput
                      label="Photo Alt"
                      value={{
                        en: enSec.image?.alt ?? "",
                        cs: csSec.image?.alt ?? "",
                      }}
                      onChange={(val) =>
                        setDraft((p) => {
                          const enSecs = [...p.dictionaries.en.about.sections];
                          const csSecs = [...p.dictionaries.cs.about.sections];
                          const src = enSecs[idx]?.image?.src;
                          if (src) {
                            enSecs[idx] = {
                              ...enSecs[idx],
                              image: { src, alt: val.en },
                            };
                            csSecs[idx] = {
                              ...(csSecs[idx] ?? { heading: "", paragraphs: [] }),
                              image: { src, alt: val.cs },
                            };
                          }
                          return {
                            ...p,
                            dictionaries: {
                              en: {
                                ...p.dictionaries.en,
                                about: { ...p.dictionaries.en.about, sections: enSecs },
                              },
                              cs: {
                                ...p.dictionaries.cs,
                                about: { ...p.dictionaries.cs.about, sections: csSecs },
                              },
                            },
                          };
                        })
                      }
                    />
                  </div>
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
                  cs: {
                    ...p.dictionaries.cs,
                    about: {
                      ...p.dictionaries.cs.about,
                      sections: [
                        ...p.dictionaries.cs.about.sections,
                        { heading: "Nová sekce", paragraphs: [""] },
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
            <div key={idx} className="flex flex-col gap-3 md:flex-row md:items-center">
              <ImagePreviewThumb src={photo.src} className="h-16 w-16 shrink-0" />
              <div className="grid flex-1 gap-3 md:grid-cols-2">
                <TextInput
                  value={photo.src}
                  placeholder="/images/about/..."
                  onChange={(src) =>
                    setDraft((p) => {
                      const photos = [...p.about.photos];
                      photos[idx] = { ...photos[idx], src };
                      return { ...p, about: { ...p.about, photos } };
                    })
                  }
                />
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
          ))}
          <SecondaryButton
            onClick={() =>
              setDraft((p) => ({
                ...p,
                about: {
                  ...p.about,
                  photos: [
                    ...p.about.photos,
                    { src: "/images/about/personal-1.jpeg", alt: "Photo" },
                  ],
                },
              }))
            }
          >
            + Add Photo
          </SecondaryButton>
        </div>
      </AdminCard>

      <div className="grid gap-6 md:grid-cols-2">
        <AdminCard title="Skills (comma or newline separated)">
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
            <div key={idx} className="flex items-center gap-3">
              <ImagePreviewThumb src={src} className="h-14 w-14 shrink-0" />
              <div className="flex-1">
                <TextInput
                  value={src}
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
          <SecondaryButton
            onClick={() =>
              setDraft((p) => ({
                ...p,
                about: {
                  ...p.about,
                  albums: [...p.about.albums, "/images/albums/album-1.jpg"],
                },
              }))
            }
          >
            + Add Album Cover
          </SecondaryButton>
        </div>
      </AdminCard>
    </div>
  );
}
