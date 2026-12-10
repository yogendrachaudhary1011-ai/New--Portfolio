import { useState } from "react";
import type { Article, AspectRatio, GalleryItem, ProjectSection } from "../../data/types";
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
  PrimaryButton,
  SecondaryButton,
  TextInput,
  ToggleCheckbox,
} from "./AdminShared";

function emptyArticle(sortOrder: number): Article {
  return {
    slug: `new-article-${Date.now()}`,
    sortOrder,
    title: { en: "New Article", ne: "नयाँ लेख" },
    description: { en: "", ne: "" },
    image: "/images/articles/ferrari/ferrari1.png",
    imageAlt: "",
    date: String(new Date().getFullYear()),
    height: "md",
    summary: { en: "", ne: "" },
    body: { en: [""], ne: [""] },
    sections: [],
    gallery: [],
    hidden: false,
  };
}

export function ArticlesEditor() {
  const { articles, upsertArticle, deleteArticle, reportAdminError } =
    usePortfolioData();
  const { toast } = useToast();
  const [editing, setEditing] = useState<Article | null>(null);
  const [previousSlug, setPreviousSlug] = useState<string | undefined>(undefined);
  const [contentMode, setContentMode] = useState<"paragraphs" | "sections">("paragraphs");
  const [saving, setSaving] = useState(false);
  const [pendingDeleteSlug, setPendingDeleteSlug] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const openEditor = (art: Article, prevSlug?: string) => {
    setEditing(structuredClone(art));
    setPreviousSlug(prevSlug);
    setContentMode(
      !art.body && art.sections && art.sections.length > 0
        ? "sections"
        : "paragraphs"
    );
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
      await upsertArticle({ ...editing, slug: cleanSlug }, previousSlug);
      toast("Article saved to Firestore.", "success");
      setEditing(null);
      setPreviousSlug(undefined);
    } catch (err) {
      const parsed = reportAdminError(err, "Failed to save article.");
      toast(parsed.message, "error");
    } finally {
      setSaving(false);
    }
  };

  const handleQuickToggleHidden = async (art: Article) => {
    try {
      const nextHidden = !art.hidden;
      await upsertArticle({ ...art, hidden: nextHidden }, art.slug);
      toast(
        nextHidden ? "Article hidden from public site." : "Article published.",
        "success"
      );
    } catch (err) {
      const parsed = reportAdminError(err, "Failed to update article visibility.");
      toast(parsed.message, "error");
    }
  };

  const handleDeleteConfirmed = async () => {
    if (!pendingDeleteSlug) return;
    setDeleting(true);
    try {
      await deleteArticle(pendingDeleteSlug);
      toast("Article deleted.", "success");
      if (editing?.slug === pendingDeleteSlug) setEditing(null);
      setPendingDeleteSlug(null);
    } catch (err) {
      const parsed = reportAdminError(err, "Failed to delete article.");
      toast(parsed.message, "error");
    } finally {
      setDeleting(false);
    }
  };

  if (editing) {
    const sections = editing.sections ?? [];
    const gallery = editing.gallery ?? [];
    const useStructuredSections = contentMode === "sections";

    return (
      <div className="space-y-6">
        <AdminSectionHeader
          title={previousSlug ? `Edit Article: ${previousSlug}` : "New Article"}
          description="Edit article headline, badge, story body or stats-backed sections, and gallery."
          actions={
            <>
              <SecondaryButton onClick={() => setEditing(null)}>Cancel</SecondaryButton>
              <PrimaryButton onClick={handleSave} disabled={saving}>
                {saving ? "Saving…" : "Save Article"}
              </PrimaryButton>
            </>
          }
        />

        <AdminCard title="Metadata & Cover">
          <div className="grid gap-4 md:grid-cols-4">
            <div>
              <FieldLabel>Slug</FieldLabel>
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
              <FieldLabel>Date / Year</FieldLabel>
              <TextInput
                value={editing.date ?? ""}
                onChange={(date) => setEditing({ ...editing, date })}
              />
            </div>
            <div className="flex items-end pb-2">
              <ToggleCheckbox
                label="Hidden from public"
                checked={Boolean(editing.hidden)}
                onChange={(hidden) => setEditing({ ...editing, hidden })}
              />
            </div>
          </div>

          <div className="mt-4 space-y-4">
            <DirectMediaUpload
              label="Cover Image"
              value={editing.image}
              acceptKind="image"
              previewClassName="h-28 w-44"
              helperText="Saved directly to Firestore"
              onChange={(image) => setEditing({ ...editing, image })}
            />
            <div className="grid gap-3 md:grid-cols-2">
              <div>
                <FieldLabel>Image Alt</FieldLabel>
                <TextInput
                  value={editing.imageAlt ?? ""}
                  onChange={(imageAlt) => setEditing({ ...editing, imageAlt })}
                />
              </div>
              <div>
                <FieldLabel>CSS Object Position (optional)</FieldLabel>
                <TextInput
                  value={editing.imageObjectPosition ?? ""}
                  placeholder="center center"
                  onChange={(imageObjectPosition) =>
                    setEditing({ ...editing, imageObjectPosition })
                  }
                />
              </div>
            </div>
            <DirectMediaUpload
              label="Award Badge Image (optional)"
              value={editing.badge?.src ?? ""}
              compact
              allowClear
              acceptKind="image"
              previewClassName="h-16 w-16"
              onChange={(src) =>
                setEditing({
                  ...editing,
                  badge: src.trim()
                    ? { src, alt: editing.badge?.alt ?? "Award badge" }
                    : undefined,
                })
              }
            />
            {editing.badge && (
              <div>
                <FieldLabel>Badge Alt Text</FieldLabel>
                <TextInput
                  value={editing.badge.alt}
                  onChange={(alt) =>
                    setEditing({
                      ...editing,
                      badge: { ...editing.badge!, alt },
                    })
                  }
                />
              </div>
            )}
          </div>
        </AdminCard>

        <AdminCard title="Headlines & Summary (EN / NE)">
          <div className="space-y-4">
            <LocalizedInput
              label="Article Title"
              value={editing.title}
              onChange={(title) => setEditing({ ...editing, title })}
            />
            <LocalizedTextArea
              label="Short Card Description"
              rows={2}
              value={editing.description}
              onChange={(description) => setEditing({ ...editing, description })}
            />
            <LocalizedTextArea
              label="Article Lead Summary"
              rows={2}
              value={editing.summary ?? { en: "", ne: "" }}
              onChange={(summary) => setEditing({ ...editing, summary })}
            />
          </div>
        </AdminCard>

        <AdminCard title="Article Content">
          <div className="mb-4 flex items-center gap-3">
            <SecondaryButton
              onClick={() => {
                setContentMode("paragraphs");
                setEditing({
                  ...editing,
                  body: editing.body ?? { en: [""], ne: [""] },
                  sections: [],
                });
              }}
              className={!useStructuredSections ? "border-white text-white" : ""}
            >
              Paragraph Mode
            </SecondaryButton>
            <SecondaryButton
              onClick={() => {
                setContentMode("sections");
                setEditing({
                  ...editing,
                  body: undefined,
                  sections:
                    sections.length > 0
                      ? sections
                      : [
                          {
                            slot: "overview",
                            heading: { en: "About the project", ne: "परियोजनाको बारेमा" },
                            body: { en: [""], ne: [""] },
                          },
                        ],
                });
              }}
              className={useStructuredSections ? "border-white text-white" : ""}
            >
              Structured Sections & Stats Mode
            </SecondaryButton>
          </div>

          {!useStructuredSections ? (
            <LocalizedTextArea
              label="Body Paragraphs (separate paragraphs with blank line)"
              rows={10}
              value={{
                en: editing.body?.en.join("\n\n") ?? "",
                ne: editing.body?.ne.join("\n\n") ?? "",
              }}
              onChange={(val) =>
                setEditing({
                  ...editing,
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
                })
              }
            />
          ) : (
            <div className="space-y-4">
              {sections.map((sec, idx) => (
                <div
                  key={idx}
                  className="space-y-3 border border-[var(--color-border)] p-4"
                >
                  <div className="flex flex-wrap items-end justify-between gap-4">
                    <div className="w-48">
                      <FieldLabel>Slot Key (optional)</FieldLabel>
                      <TextInput
                        value={sec.slot ?? ""}
                        placeholder="e.g. outcome"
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
                    label="Heading"
                    value={sec.heading}
                    onChange={(heading) => {
                      const next = [...sections];
                      next[idx] = { ...next[idx], heading };
                      setEditing({ ...editing, sections: next });
                    }}
                  />
                  <LocalizedTextArea
                    label="Body (blank line between paragraphs)"
                    rows={4}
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
                      <FieldLabel>Stats ({sec.stats?.length ?? 0})</FieldLabel>
                      <SecondaryButton
                        className="h-8 px-3 text-[12px]"
                        onClick={() => {
                          const next = [...sections];
                          const stats = [...(next[idx].stats ?? [])];
                          stats.push({
                            value: { en: "100%", ne: "१००%" },
                            label: { en: "Metric label", ne: "मेट्रिक लेबल" },
                          });
                          next[idx] = { ...next[idx], stats };
                          setEditing({ ...editing, sections: next });
                        }}
                      >
                        + Add Stat
                      </SecondaryButton>
                    </div>
                    {sec.stats && sec.stats.length > 0 && (
                      <div className="mt-3 space-y-2">
                        {sec.stats.map((st, si) => {
                          const valLoc =
                            typeof st.value === "string"
                              ? { en: st.value, ne: st.value }
                              : st.value;
                          return (
                            <div
                              key={si}
                              className="space-y-2 border border-[var(--color-border)] bg-black/20 p-3"
                            >
                              <div className="flex items-center justify-between">
                                <span className="text-[11px] uppercase tracking-[0.1em] text-[var(--color-text-muted)]">
                                  Stat {si + 1}
                                </span>
                                <DangerButton
                                  className="h-7 px-2.5 text-[11px]"
                                  onClick={() => {
                                    const next = [...sections];
                                    const remaining = (next[idx].stats ?? []).filter(
                                      (_, sj) => sj !== si
                                    );
                                    next[idx] = {
                                      ...next[idx],
                                      stats: remaining.length > 0 ? remaining : undefined,
                                    };
                                    setEditing({ ...editing, sections: next });
                                  }}
                                >
                                  Remove
                                </DangerButton>
                              </div>
                              <LocalizedInput
                                label="Stat Value"
                                value={valLoc}
                                onChange={(value) => {
                                  const next = [...sections];
                                  const stats = [...(next[idx].stats ?? [])];
                                  stats[si] = { ...stats[si], value };
                                  next[idx] = { ...next[idx], stats };
                                  setEditing({ ...editing, sections: next });
                                }}
                              />
                              <LocalizedInput
                                label="Stat Label"
                                value={st.label}
                                onChange={(label) => {
                                  const next = [...sections];
                                  const stats = [...(next[idx].stats ?? [])];
                                  stats[si] = { ...stats[si], label };
                                  next[idx] = { ...next[idx], stats };
                                  setEditing({ ...editing, sections: next });
                                }}
                              />
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              ))}
              <SecondaryButton
                onClick={() => {
                  const newSec: ProjectSection = {
                    heading: { en: "Section", ne: "खण्ड" },
                    body: { en: [""], ne: [""] },
                  };
                  setEditing({ ...editing, sections: [...sections, newSec] });
                }}
              >
                + Add Section
              </SecondaryButton>
            </div>
          )}
        </AdminCard>

        <AdminCard title={`Article Gallery (${gallery.length}/50)`}>
          <div className="space-y-3">
            {gallery.map((item, idx) => {
              if (item.type && item.type !== "image") return null;
              return (
                <div
                  key={idx}
                  className="space-y-3 border border-[var(--color-border)] p-3"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-[260px] flex-1">
                      <DirectMediaUpload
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
                  <div className="grid gap-3 md:grid-cols-3">
                    <TextInput
                      placeholder="Alt text"
                      value={item.alt ?? ""}
                      onChange={(alt) => {
                        const next = [...gallery];
                        next[idx] = { ...item, alt };
                        setEditing({ ...editing, gallery: next });
                      }}
                    />
                    <TextInput
                      placeholder="Caption (optional)"
                      value={item.caption ?? ""}
                      onChange={(caption) => {
                        const next = [...gallery];
                        next[idx] = { ...item, caption };
                        setEditing({ ...editing, gallery: next });
                      }}
                    />
                    <div className="flex flex-wrap items-center gap-2">
                      <select
                        value={item.aspect ?? "16/9"}
                        onChange={(e) => {
                          const next = [...gallery];
                          next[idx] = {
                            ...item,
                            aspect: e.target.value as AspectRatio,
                          } as GalleryItem;
                          setEditing({ ...editing, gallery: next });
                        }}
                        className="mt-1.5 border border-[var(--color-border)] bg-[#16191d] px-2.5 py-2 text-[13px]"
                      >
                        <option value="16/9">16/9</option>
                        <option value="4/3">4/3</option>
                        <option value="21/9">21/9</option>
                      </select>
                      <select
                        value={item.span ?? "full"}
                        onChange={(e) => {
                          const next = [...gallery];
                          next[idx] = {
                            ...item,
                            span: e.target.value as "full" | "half",
                          };
                          setEditing({ ...editing, gallery: next });
                        }}
                        className="mt-1.5 border border-[var(--color-border)] bg-[#16191d] px-2.5 py-2 text-[13px]"
                      >
                        <option value="full">Full</option>
                        <option value="half">Half</option>
                      </select>
                      <input
                        type="text"
                        placeholder="slot (optional)"
                        value={item.slot ?? ""}
                        onChange={(e) => {
                          const next = [...gallery];
                          next[idx] = { ...item, slot: e.target.value };
                          setEditing({ ...editing, gallery: next });
                        }}
                        className="mt-1.5 w-28 border border-[var(--color-border)] bg-[#16191d] px-2.5 py-2 text-[13px]"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
            <SecondaryButton
              onClick={() =>
                setEditing({
                  ...editing,
                  gallery: [
                    ...gallery,
                    { src: editing.image, alt: "", aspect: "16/9", span: "full" },
                  ],
                })
              }
            >
              + Add Gallery Image
            </SecondaryButton>
          </div>
        </AdminCard>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <AdminSectionHeader
        title={`Articles (${articles.length})`}
        description="Manage stories in 'Things worth sharing' with bilingual copy, badges, stats, and galleries."
        actions={
          <PrimaryButton
            onClick={() => openEditor(emptyArticle(articles.length), undefined)}
          >
            + New Article
          </PrimaryButton>
        }
      />

      <div className="grid gap-4">
        {articles.map((art) => (
          <AdminCard key={art.slug} className="p-4 md:p-5">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="flex items-center gap-4">
                <ImagePreviewThumb
                  src={art.image}
                  alt={art.title.en}
                  className="h-16 w-24 shrink-0"
                />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-serif text-[20px] font-light">
                      {art.title.en}
                    </span>
                    {art.hidden && (
                      <span className="border border-[#E5484D]/40 bg-[#E5484D]/10 px-2 py-0.5 text-[11px] text-[#ff868a]">
                        Hidden
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-[13px] text-[var(--color-text-muted)]">
                    /articles/{art.slug} · {art.date || "—"}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <SecondaryButton onClick={() => void handleQuickToggleHidden(art)}>
                  {art.hidden ? "Publish" : "Hide"}
                </SecondaryButton>
                <PrimaryButton onClick={() => openEditor(art, art.slug)}>
                  Edit
                </PrimaryButton>
                <DangerButton onClick={() => setPendingDeleteSlug(art.slug)}>
                  Delete
                </DangerButton>
              </div>
            </div>
          </AdminCard>
        ))}
      </div>

      <ConfirmDialog
        open={Boolean(pendingDeleteSlug)}
        title="Delete Article"
        message={`Permanently delete article "${pendingDeleteSlug ?? ""}" from Firestore?`}
        confirmLabel="Delete Article"
        destructive
        busy={deleting}
        onConfirm={() => void handleDeleteConfirmed()}
        onCancel={() => setPendingDeleteSlug(null)}
      />
    </div>
  );
}
