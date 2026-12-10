import { useState } from "react";
import type {
  AspectRatio,
  GalleryItem,
  Localized,
  Project,
  ProjectSection,
  ProjectTag,
} from "../../data/types";
import {
  sanitizeSlugId,
  usePortfolioData,
} from "../../context/PortfolioDataContext";
import { useToast } from "../../context/ToastContext";
import {
  AdminCard,
  AdminSectionHeader,
  ConfirmDialog,
  DangerButton,
  DirectMediaUpload,
  FieldLabel,
  ImagePreviewThumb,
  LocalizedInput,
  LocalizedTextArea,
  MultiMediaUploadButton,
  PrimaryButton,
  SecondaryButton,
  TextInput,
  ToggleCheckbox,
} from "./AdminShared";

function toLocalized(val: string | Localized<string> | undefined): Localized<string> {
  if (!val) return { en: "", ne: "" };
  if (typeof val === "string") return { en: val, ne: val };
  return { en: val.en ?? "", ne: val.ne ?? "" };
}

function emptyProject(nextSortOrder: number): Project {
  return {
    slug: `new-project-${Date.now()}`,
    sortOrder: nextSortOrder,
    tags: ["ux-ui"],
    title: { en: "New Project", ne: "नयाँ परियोजना" },
    category: "UX/UI",
    tileDescription: { en: "", ne: "" },
    year: String(new Date().getFullYear()),
    role: "UX/UI Designer",
    client: "",
    image: "/images/eqvista/eqvista_thumbnail.jpg",
    imageAlt: "",
    aspect: "tall",
    featured: false,
    tileOnly: false,
    homepageHidden: false,
    hidden: false,
    caseStudyComing: false,
    showreel: [],
    summary: { en: "", ne: "" },
    sections: [
      {
        slot: "overview",
        heading: { en: "Overview", ne: "सारांश" },
        body: { en: [""], ne: [""] },
      },
    ],
    gallery: [],
  };
}

export function ProjectsEditor() {
  const { projects, upsertProject, deleteProject, reportAdminError } =
    usePortfolioData();
  const { toast } = useToast();
  const [editing, setEditing] = useState<Project | null>(null);
  const [previousSlug, setPreviousSlug] = useState<string | undefined>(undefined);
  const [saving, setSaving] = useState(false);
  const [pendingDeleteSlug, setPendingDeleteSlug] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const handleOpenEdit = (project: Project) => {
    setEditing(structuredClone(project));
    setPreviousSlug(project.slug);
  };

  const handleNew = () => {
    setEditing(emptyProject(projects.length));
    setPreviousSlug(undefined);
  };

  const handleSave = async () => {
    if (!editing) return;
    if (!editing.image.trim()) {
      toast("Please upload a cover image.", "error");
      return;
    }
    const cleanSlug = sanitizeSlugId(editing.slug);
    setSaving(true);
    try {
      await upsertProject({ ...editing, slug: cleanSlug }, previousSlug);
      toast("Project saved to Firestore.", "success");
      setEditing(null);
      setPreviousSlug(undefined);
    } catch (err) {
      const parsed = reportAdminError(err, "Failed to save project.");
      toast(parsed.message, "error");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteConfirmed = async () => {
    if (!pendingDeleteSlug) return;
    setDeleting(true);
    try {
      await deleteProject(pendingDeleteSlug);
      toast("Project deleted.", "success");
      if (editing?.slug === pendingDeleteSlug) setEditing(null);
      setPendingDeleteSlug(null);
    } catch (err) {
      const parsed = reportAdminError(err, "Failed to delete project.");
      toast(parsed.message, "error");
    } finally {
      setDeleting(false);
    }
  };

  const handleQuickToggleHidden = async (project: Project) => {
    try {
      await upsertProject(
        { ...project, hidden: !project.hidden },
        project.slug
      );
      toast(
        !project.hidden ? "Project hidden from public site." : "Project published.",
        "success"
      );
    } catch (err) {
      const parsed = reportAdminError(err, "Failed to update visibility.");
      toast(parsed.message, "error");
    }
  };

  if (editing) {
    const titleLoc = toLocalized(editing.title);
    const sections = editing.sections ?? [];
    const gallery = editing.gallery ?? [];
    const showreel = editing.showreel ?? [];

    return (
      <div className="space-y-6">
        <AdminSectionHeader
          title={previousSlug ? `Edit Project: ${previousSlug}` : "New Project"}
          description="All changes update both the portfolio grid and the project's full case study page."
          actions={
            <>
              <SecondaryButton onClick={() => setEditing(null)}>
                Cancel
              </SecondaryButton>
              <PrimaryButton onClick={handleSave} disabled={saving}>
                {saving ? "Saving…" : "Save Project"}
              </PrimaryButton>
            </>
          }
        />

        <AdminCard title="Identity & Metadata">
          <div className="grid gap-4 md:grid-cols-4">
            <div>
              <FieldLabel>URL Slug</FieldLabel>
              <TextInput
                value={editing.slug}
                onChange={(v) =>
                  setEditing({
                    ...editing,
                    slug: v.toLowerCase().replace(/[^a-z0-9_-]/g, "").slice(0, 120),
                  })
                }
              />
            </div>
            <div>
              <FieldLabel>Sort Order</FieldLabel>
              <TextInput
                type="number"
                value={String(editing.sortOrder ?? 0)}
                onChange={(v) =>
                  setEditing({ ...editing, sortOrder: Number(v) || 0 })
                }
              />
            </div>
            <div>
              <FieldLabel>Year</FieldLabel>
              <TextInput
                value={editing.year ?? ""}
                onChange={(year) => setEditing({ ...editing, year })}
              />
            </div>
            <div>
              <FieldLabel>Category Scope</FieldLabel>
              <TextInput
                value={editing.category}
                onChange={(category) => setEditing({ ...editing, category })}
                placeholder="Mobile app design, Website..."
              />
            </div>
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div>
              <FieldLabel>Role</FieldLabel>
              <TextInput
                value={editing.role ?? ""}
                onChange={(role) => setEditing({ ...editing, role })}
              />
            </div>
            <div>
              <FieldLabel>Client</FieldLabel>
              <TextInput
                value={editing.client ?? ""}
                onChange={(client) => setEditing({ ...editing, client })}
              />
            </div>
          </div>

          <div className="mt-4">
            <FieldLabel>Filter Tags</FieldLabel>
            <div className="mt-2 flex gap-6">
              {(["ux-ui", "branding"] as ProjectTag[]).map((tag) => (
                <ToggleCheckbox
                  key={tag}
                  label={tag.toUpperCase()}
                  checked={editing.tags.includes(tag)}
                  onChange={(checked) => {
                    const next = checked
                      ? Array.from(new Set([...editing.tags, tag]))
                      : editing.tags.filter((t) => t !== tag);
                    setEditing({ ...editing, tags: next });
                  }}
                />
              ))}
            </div>
          </div>

          <div className="mt-5 grid gap-4 border-t border-[var(--color-border)] pt-5 md:grid-cols-2 lg:grid-cols-3">
            <ToggleCheckbox
              label="Hidden from public site"
              checked={Boolean(editing.hidden)}
              onChange={(hidden) => setEditing({ ...editing, hidden })}
            />
            <ToggleCheckbox
              label="Hide from Homepage Selected Work"
              checked={Boolean(editing.homepageHidden)}
              onChange={(homepageHidden) =>
                setEditing({ ...editing, homepageHidden })
              }
            />
            <ToggleCheckbox
              label="Tile Only (no case study link)"
              checked={Boolean(editing.tileOnly)}
              onChange={(tileOnly) => setEditing({ ...editing, tileOnly })}
            />
            <ToggleCheckbox
              label="Case Study Coming Soon badge"
              checked={Boolean(editing.caseStudyComing)}
              onChange={(caseStudyComing) =>
                setEditing({ ...editing, caseStudyComing })
              }
            />
            <ToggleCheckbox
              label="Featured project"
              checked={Boolean(editing.featured)}
              onChange={(featured) => setEditing({ ...editing, featured })}
            />
          </div>
        </AdminCard>

        <AdminCard title="Titles & Summaries (EN / NE)">
          <div className="space-y-4">
            <LocalizedInput
              label="Project Title"
              value={titleLoc}
              onChange={(next) => setEditing({ ...editing, title: next })}
            />
            <LocalizedTextArea
              label="Tile Description (Homepage Grid)"
              rows={2}
              value={editing.tileDescription ?? { en: "", ne: "" }}
              onChange={(tileDescription) =>
                setEditing({ ...editing, tileDescription })
              }
            />
            <LocalizedTextArea
              label="Case Study Lead Headline (Summary)"
              rows={2}
              value={editing.summary ?? { en: "", ne: "" }}
              onChange={(summary) => setEditing({ ...editing, summary })}
            />
          </div>
        </AdminCard>

        <AdminCard title="Cover Image & Showreel Frames">
          <div className="space-y-4">
            <DirectMediaUpload
              label="Cover Image"
              value={editing.image}
              acceptKind="image"
              previewClassName="h-32 w-44"
              helperText="Uploaded directly to Firestore database"
              onChange={(image) => setEditing({ ...editing, image })}
            />
            <div className="grid gap-3 md:grid-cols-2">
              <div>
                <FieldLabel>Image Alt Text</FieldLabel>
                <TextInput
                  value={editing.imageAlt ?? ""}
                  onChange={(imageAlt) => setEditing({ ...editing, imageAlt })}
                />
              </div>
              <div>
                <FieldLabel>CSS Object Position (optional)</FieldLabel>
                <TextInput
                  value={editing.imageObjectPosition ?? ""}
                  placeholder="center 30%"
                  onChange={(imageObjectPosition) =>
                    setEditing({ ...editing, imageObjectPosition })
                  }
                />
              </div>
              <div>
                <FieldLabel>Solid Accent Hex (optional tile)</FieldLabel>
                <TextInput
                  value={editing.accent ?? ""}
                  placeholder="#FF6322"
                  onChange={(accent) => setEditing({ ...editing, accent })}
                />
              </div>
              <div>
                <FieldLabel>Accent Tag Label (optional)</FieldLabel>
                <TextInput
                  value={editing.accentTag ?? ""}
                  onChange={(accentTag) => setEditing({ ...editing, accentTag })}
                />
              </div>
            </div>
          </div>

          <div className="mt-6 border-t border-[var(--color-border)] pt-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <FieldLabel>Hover Showreel Frames ({showreel.length}/30)</FieldLabel>
              {showreel.length < 30 && (
                <MultiMediaUploadButton
                  label="+ Upload Showreel Frame(s)"
                  acceptKind="image"
                  maxFiles={30 - showreel.length}
                  onUploadedMany={(results) =>
                    setEditing({
                      ...editing,
                      showreel: [...showreel, ...results.map((r) => r.ref)].slice(
                        0,
                        30
                      ),
                    })
                  }
                />
              )}
            </div>
            {showreel.length > 0 && (
              <div className="mt-3 space-y-2">
                {showreel.map((frame, i) => (
                  <div key={i} className="flex flex-wrap items-center gap-3">
                    <div className="min-w-[240px] flex-1">
                      <DirectMediaUpload
                        value={frame}
                        compact
                        acceptKind="image"
                        previewClassName="h-12 w-16"
                        onChange={(val) => {
                          const next = [...showreel];
                          next[i] = val;
                          setEditing({ ...editing, showreel: next });
                        }}
                      />
                    </div>
                    <DangerButton
                      onClick={() =>
                        setEditing({
                          ...editing,
                          showreel: showreel.filter((_, idx) => idx !== i),
                        })
                      }
                    >
                      Remove
                    </DangerButton>
                  </div>
                ))}
              </div>
            )}
          </div>
        </AdminCard>

        <AdminCard title={`Case Study Sections (${sections.length}/25)`}>
          <div className="space-y-4">
            {sections.map((sec, idx) => (
              <div
                key={idx}
                className="space-y-4 border border-[var(--color-border)] p-4"
              >
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div className="w-48">
                    <FieldLabel>Slot Key (matches gallery slot)</FieldLabel>
                    <TextInput
                      value={sec.slot ?? ""}
                      placeholder="overview / challenge / approach / outcome"
                      onChange={(slot) => {
                        const next = [...sections];
                        next[idx] = { ...next[idx], slot };
                        setEditing({ ...editing, sections: next });
                      }}
                    />
                  </div>
                  <DangerButton
                    onClick={() =>
                      setEditing({
                        ...editing,
                        sections: sections.filter((_, i) => i !== idx),
                      })
                    }
                  >
                    Delete Section
                  </DangerButton>
                </div>

                <LocalizedInput
                  label="Section Heading"
                  value={sec.heading}
                  onChange={(heading) => {
                    const next = [...sections];
                    next[idx] = { ...next[idx], heading };
                    setEditing({ ...editing, sections: next });
                  }}
                />

                <LocalizedTextArea
                  label="Body Paragraphs (separate with blank line)"
                  rows={5}
                  value={{
                    en: sec.body?.en.join("\n\n") ?? "",
                    ne: sec.body?.ne.join("\n\n") ?? "",
                  }}
                  onChange={(val) => {
                    const next = [...sections];
                    next[idx] = {
                      ...next[idx],
                      body: {
                        en: val.en
                          .split(/\n\s*\n/)
                          .map((s) => s.trim())
                          .filter(Boolean),
                        ne: val.ne
                          .split(/\n\s*\n/)
                          .map((s) => s.trim())
                          .filter(Boolean),
                      },
                    };
                    setEditing({ ...editing, sections: next });
                  }}
                />

                <div className="border-t border-[var(--color-border)] pt-3">
                  <div className="flex items-center justify-between">
                    <FieldLabel>
                      Numbered Design Decisions ({sec.decisions?.length ?? 0})
                    </FieldLabel>
                    <SecondaryButton
                      className="h-8 px-3 text-[12px]"
                      onClick={() => {
                        const next = [...sections];
                        const decisions = [...(next[idx].decisions ?? [])];
                        decisions.push({
                          label: { en: "Decision title", ne: "निर्णय शीर्षक" },
                          body: { en: "", ne: "" },
                        });
                        next[idx] = { ...next[idx], decisions };
                        setEditing({ ...editing, sections: next });
                      }}
                    >
                      + Add Decision
                    </SecondaryButton>
                  </div>
                  {sec.decisions && sec.decisions.length > 0 && (
                    <div className="mt-3 space-y-3">
                      {sec.decisions.map((dec, di) => (
                        <div
                          key={di}
                          className="space-y-2 border border-[var(--color-border)] bg-black/20 p-3"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] uppercase tracking-[0.1em] text-[var(--color-text-muted)]">
                              Decision {String(di + 1).padStart(2, "0")}
                            </span>
                            <DangerButton
                              className="h-7 px-2.5 text-[11px]"
                              onClick={() => {
                                const next = [...sections];
                                const remaining = (next[idx].decisions ?? []).filter(
                                  (_, dj) => dj !== di
                                );
                                next[idx] = {
                                  ...next[idx],
                                  decisions:
                                    remaining.length > 0 ? remaining : undefined,
                                };
                                setEditing({ ...editing, sections: next });
                              }}
                            >
                              Remove
                            </DangerButton>
                          </div>
                          <LocalizedInput
                            label="Title"
                            value={dec.label}
                            onChange={(label) => {
                              const next = [...sections];
                              const decisions = [...(next[idx].decisions ?? [])];
                              decisions[di] = { ...decisions[di], label };
                              next[idx] = { ...next[idx], decisions };
                              setEditing({ ...editing, sections: next });
                            }}
                          />
                          <LocalizedTextArea
                            label="Details"
                            rows={2}
                            value={dec.body}
                            onChange={(body) => {
                              const next = [...sections];
                              const decisions = [...(next[idx].decisions ?? [])];
                              decisions[di] = { ...decisions[di], body };
                              next[idx] = { ...next[idx], decisions };
                              setEditing({ ...editing, sections: next });
                            }}
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="border-t border-[var(--color-border)] pt-3">
                  <FieldLabel>Optional CTA Link</FieldLabel>
                  <div className="mt-2 grid gap-3 md:grid-cols-3">
                    <TextInput
                      placeholder="https://apps.apple.com/..."
                      value={sec.cta?.href ?? ""}
                      onChange={(href) => {
                        const next = [...sections];
                        next[idx] = {
                          ...next[idx],
                          cta: href.trim()
                            ? {
                                href,
                                label: sec.cta?.label ?? { en: "View", ne: "हेर्नुहोस्" },
                              }
                            : undefined,
                        };
                        setEditing({ ...editing, sections: next });
                      }}
                    />
                    <TextInput
                      placeholder={sec.cta ? "CTA Label EN" : "Enter URL first"}
                      disabled={!sec.cta}
                      value={sec.cta?.label.en ?? ""}
                      onChange={(en) => {
                        if (!sec.cta) return;
                        const next = [...sections];
                        next[idx] = {
                          ...next[idx],
                          cta: {
                            ...sec.cta,
                            label: { ...sec.cta.label, en },
                          },
                        };
                        setEditing({ ...editing, sections: next });
                      }}
                    />
                    <TextInput
                      placeholder={sec.cta ? "CTA Label NE" : "Enter URL first"}
                      disabled={!sec.cta}
                      value={sec.cta?.label.ne ?? ""}
                      onChange={(ne) => {
                        if (!sec.cta) return;
                        const next = [...sections];
                        next[idx] = {
                          ...next[idx],
                          cta: {
                            ...sec.cta,
                            label: { ...sec.cta.label, ne },
                          },
                        };
                        setEditing({ ...editing, sections: next });
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
            <SecondaryButton
              onClick={() => {
                const newSec: ProjectSection = {
                  slot: "overview",
                  heading: { en: "New Section", ne: "नयाँ खण्ड" },
                  body: { en: [""], ne: [""] },
                };
                setEditing({ ...editing, sections: [...sections, newSec] });
              }}
            >
              + Add Case Study Section
            </SecondaryButton>
          </div>
        </AdminCard>

        <AdminCard title={`Case Study Gallery (${gallery.length}/50)`}>
          <div className="space-y-3">
            {gallery.map((item, idx) => {
              const itemType = item.type ?? "image";
              return (
                <div
                  key={idx}
                  className="space-y-3 border border-[var(--color-border)] p-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-3">
                      <select
                        value={itemType}
                        onChange={(e) => {
                          const t = e.target.value as
                            | "image"
                            | "video"
                            | "comparison"
                            | "ambient";
                          const next = [...gallery];
                          if (t === "comparison") {
                            next[idx] = {
                              type: "comparison",
                              before: "",
                              after: "",
                              beforeLabel: "Before",
                              afterLabel: "After",
                              span: "full",
                              slot: item.slot,
                            };
                          } else if (t === "video") {
                            next[idx] = {
                              type: "video",
                              src: "",
                              span: "full",
                              slot: item.slot,
                            };
                          } else if (t === "ambient") {
                            next[idx] = {
                              type: "ambient",
                              aspect: "4/3",
                              span: "half",
                              slot: item.slot,
                            };
                          } else {
                            next[idx] = {
                              src: "src" in item ? (item.src ?? "") : "",
                              alt: "alt" in item ? (item.alt ?? "") : "",
                              aspect: "16/9",
                              span: item.span ?? "full",
                              slot: item.slot,
                            };
                          }
                          setEditing({ ...editing, gallery: next });
                        }}
                        className="border border-[var(--color-border)] bg-[#16191d] px-2.5 py-1.5 text-[13px] text-[var(--color-text)]"
                      >
                        <option value="image">Image</option>
                        <option value="video">Browser Video</option>
                        <option value="comparison">Before/After Comparison</option>
                        <option value="ambient">Ambient Card</option>
                      </select>

                      <select
                        value={item.span ?? "full"}
                        onChange={(e) => {
                          const next = [...gallery];
                          next[idx] = {
                            ...next[idx],
                            span: e.target.value as "full" | "half",
                          };
                          setEditing({ ...editing, gallery: next });
                        }}
                        className="border border-[var(--color-border)] bg-[#16191d] px-2.5 py-1.5 text-[13px] text-[var(--color-text)]"
                      >
                        <option value="full">Full Width</option>
                        <option value="half">Half Width (2-col)</option>
                      </select>

                      {("aspect" in item || itemType === "image" || itemType === "ambient") && (
                        <select
                          value={("aspect" in item && item.aspect) || "16/9"}
                          onChange={(e) => {
                            const next = [...gallery];
                            next[idx] = {
                              ...next[idx],
                              aspect: e.target.value as AspectRatio,
                            } as GalleryItem;
                            setEditing({ ...editing, gallery: next });
                          }}
                          className="border border-[var(--color-border)] bg-[#16191d] px-2.5 py-1.5 text-[13px] text-[var(--color-text)]"
                        >
                          <option value="16/9">16/9</option>
                          <option value="4/3">4/3</option>
                          <option value="3/4">3/4</option>
                          <option value="1/1">1/1</option>
                          <option value="21/9">21/9</option>
                        </select>
                      )}

                      <input
                        type="text"
                        placeholder="slot (e.g. overview)"
                        value={item.slot ?? ""}
                        onChange={(e) => {
                          const next = [...gallery];
                          next[idx] = { ...next[idx], slot: e.target.value };
                          setEditing({ ...editing, gallery: next });
                        }}
                        className="w-36 border border-[var(--color-border)] bg-[#16191d] px-2.5 py-1.5 text-[13px] text-[var(--color-text)]"
                      />
                    </div>
                    <DangerButton
                      onClick={() =>
                        setEditing({
                          ...editing,
                          gallery: gallery.filter((_, i) => i !== idx),
                        })
                      }
                    >
                      Remove
                    </DangerButton>
                  </div>

                  {item.type === "comparison" ? (
                    <div className="grid gap-3 md:grid-cols-2">
                      <DirectMediaUpload
                        label="Before Image"
                        value={item.before}
                        compact
                        acceptKind="image"
                        previewClassName="h-16 w-24"
                        onChange={(before) => {
                          const next = [...gallery];
                          next[idx] = { ...item, before };
                          setEditing({ ...editing, gallery: next });
                        }}
                      />
                      <DirectMediaUpload
                        label="After Image"
                        value={item.after}
                        compact
                        acceptKind="image"
                        previewClassName="h-16 w-24"
                        onChange={(after) => {
                          const next = [...gallery];
                          next[idx] = { ...item, after };
                          setEditing({ ...editing, gallery: next });
                        }}
                      />
                      <div>
                        <FieldLabel>Before Label</FieldLabel>
                        <TextInput
                          value={item.beforeLabel ?? "Before"}
                          onChange={(beforeLabel) => {
                            const next = [...gallery];
                            next[idx] = { ...item, beforeLabel };
                            setEditing({ ...editing, gallery: next });
                          }}
                        />
                      </div>
                      <div>
                        <FieldLabel>After Label</FieldLabel>
                        <TextInput
                          value={item.afterLabel ?? "After"}
                          onChange={(afterLabel) => {
                            const next = [...gallery];
                            next[idx] = { ...item, afterLabel };
                            setEditing({ ...editing, gallery: next });
                          }}
                        />
                      </div>
                      <div className="md:col-span-2">
                        <FieldLabel>Caption (optional)</FieldLabel>
                        <TextInput
                          value={item.caption ?? ""}
                          onChange={(caption) => {
                            const next = [...gallery];
                            next[idx] = { ...item, caption };
                            setEditing({ ...editing, gallery: next });
                          }}
                        />
                      </div>
                    </div>
                  ) : item.type === "ambient" ? (
                    <div className="space-y-3">
                      <DirectMediaUpload
                        label="Ambient Mockup Image"
                        value={item.src ?? "/images/veevoy/Hanging Vertical Banner Mockup.png"}
                        compact
                        acceptKind="image"
                        previewClassName="h-16 w-24"
                        onChange={(src) => {
                          const next = [...gallery];
                          next[idx] = { ...item, src };
                          setEditing({ ...editing, gallery: next });
                        }}
                      />
                      <div className="grid gap-3 md:grid-cols-2">
                        <div>
                          <FieldLabel>Alt / Label</FieldLabel>
                          <TextInput
                            value={item.alt ?? ""}
                            onChange={(alt) => {
                              const next = [...gallery];
                              next[idx] = { ...item, alt };
                              setEditing({ ...editing, gallery: next });
                            }}
                          />
                        </div>
                        <div>
                          <FieldLabel>Caption (optional)</FieldLabel>
                          <TextInput
                            value={item.caption ?? ""}
                            onChange={(caption) => {
                              const next = [...gallery];
                              next[idx] = { ...item, caption };
                              setEditing({ ...editing, gallery: next });
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  ) : item.type === "video" ? (
                    <div className="space-y-3">
                      <DirectMediaUpload
                        label="Video Clip (MP4 / WebM)"
                        value={item.src}
                        compact
                        acceptKind="video"
                        mediaType="video"
                        previewClassName="h-16 w-28"
                        onChange={(src) => {
                          const next = [...gallery];
                          next[idx] = { ...item, src };
                          setEditing({ ...editing, gallery: next });
                        }}
                      />
                      <div className="grid gap-3 md:grid-cols-2">
                        <div>
                          <FieldLabel>Browser Frame Display Text</FieldLabel>
                          <TextInput
                            value={item.url ?? ""}
                            placeholder="veevoy.com"
                            onChange={(url) => {
                              const next = [...gallery];
                              next[idx] = { ...item, url };
                              setEditing({ ...editing, gallery: next });
                            }}
                          />
                        </div>
                        <div>
                          <FieldLabel>Caption (optional)</FieldLabel>
                          <TextInput
                            value={item.caption ?? ""}
                            onChange={(caption) => {
                              const next = [...gallery];
                              next[idx] = { ...item, caption };
                              setEditing({ ...editing, gallery: next });
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <DirectMediaUpload
                        label="Gallery Image"
                        value={item.src}
                        compact
                        acceptKind="image"
                        previewClassName="h-16 w-24"
                        onChange={(src) => {
                          const next = [...gallery];
                          next[idx] = { ...item, src };
                          setEditing({ ...editing, gallery: next });
                        }}
                      />
                      <div className="grid gap-3 md:grid-cols-2">
                        <div>
                          <FieldLabel>Alt Description</FieldLabel>
                          <TextInput
                            value={item.alt ?? ""}
                            onChange={(alt) => {
                              const next = [...gallery];
                              next[idx] = { ...item, alt };
                              setEditing({ ...editing, gallery: next });
                            }}
                          />
                        </div>
                        <div>
                          <FieldLabel>Caption (optional)</FieldLabel>
                          <TextInput
                            value={item.caption ?? ""}
                            onChange={(caption) => {
                              const next = [...gallery];
                              next[idx] = { ...item, caption };
                              setEditing({ ...editing, gallery: next });
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
            <SecondaryButton
              onClick={() =>
                setEditing({
                  ...editing,
                  gallery: [
                    ...gallery,
                    {
                      src: editing.image,
                      alt: "",
                      aspect: "16/9",
                      span: "full",
                      slot: sections[0]?.slot ?? "overview",
                    },
                  ],
                })
              }
            >
              + Add Gallery Media
            </SecondaryButton>
          </div>
        </AdminCard>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <AdminSectionHeader
        title={`Projects (${projects.length})`}
        description="Create, edit, reorder, hide/publish, or remove portfolio case studies and tiles."
        actions={
          <PrimaryButton onClick={handleNew}>+ New Project</PrimaryButton>
        }
      />

      <div className="grid gap-4">
        {projects.map((p) => {
          const title = typeof p.title === "string" ? p.title : p.title.en;
          return (
            <AdminCard key={p.slug} className="p-4 md:p-5">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="flex items-center gap-4">
                  <ImagePreviewThumb
                    src={p.image}
                    alt={title}
                    className="h-16 w-24 shrink-0"
                  />
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-serif text-[20px] font-light">
                        {title}
                      </span>
                      <span className="border border-[var(--color-border)] px-2 py-0.5 text-[11px] text-[var(--color-text-muted)]">
                        #{p.sortOrder ?? 0}
                      </span>
                      {p.hidden && (
                        <span className="border border-[#E5484D]/40 bg-[#E5484D]/10 px-2 py-0.5 text-[11px] text-[#ff868a]">
                          Hidden
                        </span>
                      )}
                      {p.homepageHidden && (
                        <span className="border border-white/20 px-2 py-0.5 text-[11px] text-[var(--color-text-muted)]">
                          Work-only
                        </span>
                      )}
                      {p.tileOnly && (
                        <span className="border border-white/20 px-2 py-0.5 text-[11px] text-[var(--color-text-muted)]">
                          Tile-only
                        </span>
                      )}
                      {p.caseStudyComing && (
                        <span className="border border-[#AEA8FE]/40 px-2 py-0.5 text-[11px] text-[#AEA8FE]">
                          Soon
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-[13px] text-[var(--color-text-muted)]">
                      /{p.slug} · {p.category} · {p.year || "—"} ·{" "}
                      {p.tags.join(", ")}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <SecondaryButton onClick={() => handleQuickToggleHidden(p)}>
                    {p.hidden ? "Publish" : "Hide"}
                  </SecondaryButton>
                  <PrimaryButton onClick={() => handleOpenEdit(p)}>
                    Edit
                  </PrimaryButton>
                  <DangerButton onClick={() => setPendingDeleteSlug(p.slug)}>
                    Delete
                  </DangerButton>
                </div>
              </div>
            </AdminCard>
          );
        })}
      </div>

      <ConfirmDialog
        open={Boolean(pendingDeleteSlug)}
        title="Delete Project"
        message={`Permanently delete project "${pendingDeleteSlug ?? ""}" from Firestore?`}
        confirmLabel="Delete Project"
        destructive
        busy={deleting}
        onConfirm={() => void handleDeleteConfirmed()}
        onCancel={() => setPendingDeleteSlug(null)}
      />
    </div>
  );
}
