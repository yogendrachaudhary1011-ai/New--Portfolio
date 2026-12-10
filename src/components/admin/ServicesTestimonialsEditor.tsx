import { useEffect, useMemo, useRef, useState } from "react";
import type { SiteConfigData } from "../../data/types";
import { usePortfolioData } from "../../context/PortfolioDataContext";
import { useToast } from "../../context/ToastContext";
import { areSiteConfigsEquivalent } from "../../utils/adminAuth";
import {
  AdminCard,
  AdminSectionHeader,
  DangerButton,
  FieldLabel,
  LocalizedInput,
  LocalizedTextArea,
  PrimaryButton,
  SecondaryButton,
  TextInput,
  UnsavedBadge,
} from "./AdminShared";

export function ServicesTestimonialsEditor() {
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
      toast("Services & Testimonials saved to Firestore.", "success");
    } catch (err) {
      const parsed = reportAdminError(err, "Failed to save changes.");
      toast(parsed.message, "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <AdminSectionHeader
        title="Services & Testimonials"
        description="Manage bilingual service offerings (01–06), the consultation CTA banner, and client testimonials."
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

      <AdminCard title="Services Section Header & CTA">
        <div className="space-y-4">
          <LocalizedInput
            label="Section Heading"
            value={{
              en: draft.dictionaries.en.home.services.heading,
              ne: draft.dictionaries.ne.home.services.heading,
            }}
            onChange={(val) =>
              setDraft((p) => ({
                ...p,
                dictionaries: {
                  en: {
                    ...p.dictionaries.en,
                    home: {
                      ...p.dictionaries.en.home,
                      services: { ...p.dictionaries.en.home.services, heading: val.en },
                    },
                  },
                  ne: {
                    ...p.dictionaries.ne,
                    home: {
                      ...p.dictionaries.ne.home,
                      services: { ...p.dictionaries.ne.home.services, heading: val.ne },
                    },
                  },
                },
              }))
            }
          />
          <LocalizedInput
            label="CTA Banner Text"
            value={{
              en: draft.dictionaries.en.home.services.ctaLine,
              ne: draft.dictionaries.ne.home.services.ctaLine,
            }}
            onChange={(val) =>
              setDraft((p) => ({
                ...p,
                dictionaries: {
                  en: {
                    ...p.dictionaries.en,
                    home: {
                      ...p.dictionaries.en.home,
                      services: { ...p.dictionaries.en.home.services, ctaLine: val.en },
                    },
                  },
                  ne: {
                    ...p.dictionaries.ne,
                    home: {
                      ...p.dictionaries.ne.home,
                      services: { ...p.dictionaries.ne.home.services, ctaLine: val.ne },
                    },
                  },
                },
              }))
            }
          />
          <LocalizedInput
            label="CTA Button Label"
            value={{
              en: draft.dictionaries.en.home.services.ctaButton,
              ne: draft.dictionaries.ne.home.services.ctaButton,
            }}
            onChange={(val) =>
              setDraft((p) => ({
                ...p,
                dictionaries: {
                  en: {
                    ...p.dictionaries.en,
                    home: {
                      ...p.dictionaries.en.home,
                      services: {
                        ...p.dictionaries.en.home.services,
                        ctaButton: val.en,
                      },
                    },
                  },
                  ne: {
                    ...p.dictionaries.ne,
                    home: {
                      ...p.dictionaries.ne.home,
                      services: {
                        ...p.dictionaries.ne.home.services,
                        ctaButton: val.ne,
                      },
                    },
                  },
                },
              }))
            }
          />
        </div>
      </AdminCard>

      <AdminCard title={`Services (${draft.services.length}/24)`}>
        <div className="space-y-4">
          {draft.services.map((srv, idx) => (
            <div
              key={idx}
              className="space-y-4 border border-[var(--color-border)] p-4"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="w-24">
                  <FieldLabel>Index</FieldLabel>
                  <TextInput
                    value={srv.index}
                    onChange={(val) =>
                      setDraft((p) => {
                        const services = [...p.services];
                        services[idx] = { ...services[idx], index: val };
                        return { ...p, services };
                      })
                    }
                  />
                </div>
                <DangerButton
                  onClick={() =>
                    setDraft((p) => ({
                      ...p,
                      services: p.services.filter((_, i) => i !== idx),
                    }))
                  }
                >
                  Delete Service
                </DangerButton>
              </div>
              <LocalizedInput
                label="Service Title"
                value={srv.title}
                onChange={(title) =>
                  setDraft((p) => {
                    const services = [...p.services];
                    services[idx] = { ...services[idx], title };
                    return { ...p, services };
                  })
                }
              />
              <LocalizedTextArea
                label="Service Description"
                rows={3}
                value={srv.description}
                onChange={(description) =>
                  setDraft((p) => {
                    const services = [...p.services];
                    services[idx] = { ...services[idx], description };
                    return { ...p, services };
                  })
                }
              />
            </div>
          ))}
          {draft.services.length < 24 && (
            <SecondaryButton
              onClick={() =>
                setDraft((p) => ({
                  ...p,
                  services: [
                    ...p.services,
                    {
                      index: String(p.services.length + 1).padStart(2, "0"),
                      title: { en: "New Service", ne: "नयाँ सेवा" },
                      description: { en: "", ne: "" },
                    },
                  ],
                }))
              }
            >
              + Add Service
            </SecondaryButton>
          )}
        </div>
      </AdminCard>

      <AdminCard title={`Testimonials (${draft.testimonials.length}/30)`}>
        <div className="space-y-5">
          {draft.testimonials.map((tItem, idx) => (
            <div
              key={idx}
              className="space-y-4 border border-[var(--color-border)] p-4"
            >
              <div className="flex items-end justify-between gap-4">
                <div className="flex-1">
                  <FieldLabel>Author</FieldLabel>
                  <TextInput
                    value={tItem.author}
                    onChange={(author) =>
                      setDraft((p) => {
                        const testimonials = [...p.testimonials];
                        testimonials[idx] = { ...testimonials[idx], author };
                        return { ...p, testimonials };
                      })
                    }
                  />
                </div>
                <DangerButton
                  onClick={() =>
                    setDraft((p) => ({
                      ...p,
                      testimonials: p.testimonials.filter((_, i) => i !== idx),
                    }))
                  }
                >
                  Delete
                </DangerButton>
              </div>
              <LocalizedTextArea
                label="Quote"
                rows={4}
                value={tItem.quote}
                onChange={(quote) =>
                  setDraft((p) => {
                    const testimonials = [...p.testimonials];
                    testimonials[idx] = { ...testimonials[idx], quote };
                    return { ...p, testimonials };
                  })
                }
              />
              <div className="space-y-2">
                <FieldLabel>Affiliations</FieldLabel>
                {tItem.affiliations.map((aff, j) => (
                  <div key={j} className="flex items-end gap-2">
                    <div className="flex-1">
                      <LocalizedInput
                        label={`Line ${j + 1}`}
                        value={aff}
                        onChange={(nextAff) =>
                          setDraft((p) => {
                            const testimonials = [...p.testimonials];
                            const affiliations = [...testimonials[idx].affiliations];
                            affiliations[j] = nextAff;
                            testimonials[idx] = {
                              ...testimonials[idx],
                              affiliations,
                            };
                            return { ...p, testimonials };
                          })
                        }
                      />
                    </div>
                    <DangerButton
                      onClick={() =>
                        setDraft((p) => {
                          const testimonials = [...p.testimonials];
                          testimonials[idx] = {
                            ...testimonials[idx],
                            affiliations: testimonials[idx].affiliations.filter(
                              (_, aj) => aj !== j
                            ),
                          };
                          return { ...p, testimonials };
                        })
                      }
                    >
                      Remove
                    </DangerButton>
                  </div>
                ))}
                <SecondaryButton
                  onClick={() =>
                    setDraft((p) => {
                      const testimonials = [...p.testimonials];
                      testimonials[idx] = {
                        ...testimonials[idx],
                        affiliations: [
                          ...testimonials[idx].affiliations,
                          { en: "", ne: "" },
                        ],
                      };
                      return { ...p, testimonials };
                    })
                  }
                >
                  + Add Affiliation Line
                </SecondaryButton>
              </div>
            </div>
          ))}
          {draft.testimonials.length < 30 && (
            <SecondaryButton
              onClick={() =>
                setDraft((p) => ({
                  ...p,
                  testimonials: [
                    ...p.testimonials,
                    {
                      author: "Client Name",
                      quote: { en: "", ne: "" },
                      affiliations: [{ en: "Role, Company", ne: "पद, कम्पनी" }],
                    },
                  ],
                }))
              }
            >
              + Add Testimonial
            </SecondaryButton>
          )}
        </div>
      </AdminCard>
    </div>
  );
}
