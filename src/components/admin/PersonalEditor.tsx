import { useEffect, useMemo, useRef, useState } from "react";
import type {
  PersonalCategoryId,
  PersonalFilterTag,
  PersonalItemDoc,
  SiteConfigData,
} from "../../data/types";
import { usePortfolioData } from "../../context/PortfolioDataContext";
import { useToast } from "../../context/ToastContext";
import { areSiteConfigsEquivalent } from "../../utils/adminAuth";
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
  UnsavedBadge,
} from "./AdminShared";

const CATEGORY_TABS: Array<{ id: PersonalCategoryId; label: string }> = [
  { id: "photography", label: "Photography" },
  { id: "2d", label: "2D & Graphic" },
  { id: "3d", label: "3D Design" },
];

export function PersonalEditor() {
  const {
    siteConfig,
    saveSiteConfig,
    personalItems,
    upsertPersonalItem,
    deletePersonalItem,
    reportAdminError,
  } = usePortfolioData();
  const { toast } = useToast();

  const [activeCategory, setActiveCategory] =
    useState<PersonalCategoryId>("photography");
  const [configDraft, setConfigDraft] = useState<SiteConfigData>(() =>
    structuredClone(siteConfig)
  );
  const [savingCat, setSavingCat] = useState(false);
  const isDirty = useMemo(
    () => !areSiteConfigsEquivalent(configDraft, siteConfig),
    [configDraft, siteConfig]
  );
  const isDirtyRef = useRef(false);
  isDirtyRef.current = isDirty;

  const [editingItem, setEditingItem] = useState<PersonalItemDoc | null>(null);
  const [savingItem, setSavingItem] = useState(false);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  const [deletingItem, setDeletingItem] = useState(false);

  useEffect(() => {
    if (!isDirtyRef.current) {
      setConfigDraft(structuredClone(siteConfig));
    }
  }, [siteConfig]);

  const catItems = personalItems
    .filter((i) => i.categoryId === activeCategory)
    .sort((a, b) => a.sortOrder - b.sortOrder);

  const handleSaveCategories = async () => {
    setSavingCat(true);
    try {
      await saveSiteConfig(configDraft);
      toast("Personal hub & categories saved.", "success");
    } catch (err) {
      const parsed = reportAdminError(err, "Failed to save categories.");
      toast(parsed.message, "error");
    } finally {
      setSavingCat(false);
    }
  };

  const handleSaveItem = async () => {
    if (!editingItem) return;
    if (!editingItem.src.trim()) {
      toast("Please upload a media file first.", "error");
      return;
    }
    setSavingItem(true);
    try {
      await upsertPersonalItem(editingItem);
      toast("Gallery item saved.", "success");
      setEditingItem(null);
    } catch (err) {
      const parsed = reportAdminError(err, "Failed to save item.");
      toast(parsed.message, "error");
    } finally {
      setSavingItem(false);
    }
  };

  const handleDeleteConfirmed = async () => {
    if (!pendingDeleteId) return;
    setDeletingItem(true);
    try {
      await deletePersonalItem(pendingDeleteId);
      toast("Item deleted.", "success");
      if (editingItem?.id === pendingDeleteId) setEditingItem(null);
      setPendingDeleteId(null);
    } catch (err) {
      const parsed = reportAdminError(err, "Failed to delete item.");
      toast(parsed.message, "error");
    } finally {
      setDeletingItem(false);
    }
  };

  const catIndex = configDraft.personalCategories.findIndex(
    (c) => c.id === activeCategory
  );
  const currentCategory = configDraft.personalCategories[catIndex];

  return (
    <div className="space-y-6">
      <AdminSectionHeader
        title="Personal Works & Galleries"
        description="Edit the Personal Hub headline, category covers (Photography, 2D & Graphic, 3D Design), and all gallery items."
        actions={
          <>
            <UnsavedBadge visible={isDirty} />
            {isDirty && (
              <SecondaryButton onClick={() => setConfigDraft(structuredClone(siteConfig))}>
                Reset Hub
              </SecondaryButton>
            )}
            <PrimaryButton onClick={handleSaveCategories} disabled={savingCat}>
              {savingCat ? "Saving…" : "Save Hub & Categories"}
            </PrimaryButton>
          </>
        }
      />

      <AdminCard title="Personal Hub Headline">
        <LocalizedTextArea
          label="Page Title (/personal)"
          rows={2}
          value={{
            en: configDraft.dictionaries.en.personal.title,
            ne: configDraft.dictionaries.ne.personal.title,
          }}
          onChange={(val) =>
            setConfigDraft((p) => ({
              ...p,
              dictionaries: {
                en: {
                  ...p.dictionaries.en,
                  personal: { ...p.dictionaries.en.personal, title: val.en },
                },
                ne: {
                  ...p.dictionaries.ne,
                  personal: { ...p.dictionaries.ne.personal, title: val.ne },
                },
              },
            }))
          }
        />
      </AdminCard>

      <div className="flex flex-wrap gap-2">
        {CATEGORY_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => {
              setActiveCategory(tab.id);
              setEditingItem(null);
            }}
            className={`inline-flex h-9 items-center rounded-full border px-4 text-[13px] transition-colors ${
              activeCategory === tab.id
                ? "border-white bg-white text-black"
                : "border-[var(--color-border)] text-[var(--color-text-muted)] hover:border-white/40 hover:text-[var(--color-text)]"
            }`}
          >
            {tab.label} (
            {personalItems.filter((i) => i.categoryId === tab.id).length})
          </button>
        ))}
      </div>

      {currentCategory && (
        <AdminCard title={`${currentCategory.title.en} Category Settings`}>
          <div className="space-y-4">
            <DirectMediaUpload
              label="Category Cover Image"
              value={currentCategory.cover}
              acceptKind="image"
              previewClassName="h-24 w-36"
              onChange={(cover) =>
                setConfigDraft((p) => {
                  const next = [...p.personalCategories];
                  next[catIndex] = { ...next[catIndex], cover };
                  return { ...p, personalCategories: next };
                })
              }
            />
            <LocalizedInput
              label="Category Title"
              value={currentCategory.title}
              onChange={(title) =>
                setConfigDraft((p) => {
                  const next = [...p.personalCategories];
                  next[catIndex] = { ...next[catIndex], title };
                  return { ...p, personalCategories: next };
                })
              }
            />
            <LocalizedTextArea
              label="Category Intro"
              rows={2}
              value={currentCategory.intro ?? { en: "", ne: "" }}
              onChange={(intro) =>
                setConfigDraft((p) => {
                  const next = [...p.personalCategories];
                  next[catIndex] = { ...next[catIndex], intro };
                  return { ...p, personalCategories: next };
                })
              }
            />
            <LocalizedInput
              label="Category Cover Alt Text"
              value={currentCategory.coverAlt ?? { en: "", ne: "" }}
              onChange={(coverAlt) =>
                setConfigDraft((p) => {
                  const next = [...p.personalCategories];
                  next[catIndex] = { ...next[catIndex], coverAlt };
                  return { ...p, personalCategories: next };
                })
              }
            />
          </div>
        </AdminCard>
      )}

      {editingItem && (
        <AdminCard title="Edit Gallery Item">
          <div className="space-y-4">
            <DirectMediaUpload
              label="Media File (Image or Short Video)"
              value={editingItem.src}
              acceptKind="any"
              mediaType={editingItem.type}
              previewClassName="h-28 w-36"
              onChange={(src) => setEditingItem({ ...editingItem, src })}
              onUploaded={(res) =>
                setEditingItem({
                  ...editingItem,
                  src: res.ref,
                  type: res.type,
                  width: res.width ?? editingItem.width,
                  height: res.height ?? editingItem.height,
                })
              }
            />
            <div className="grid gap-3 md:grid-cols-2">
              <div>
                <FieldLabel>Alt Description</FieldLabel>
                <TextInput
                  value={editingItem.alt ?? ""}
                  onChange={(alt) => setEditingItem({ ...editingItem, alt })}
                />
              </div>
              <div>
                <FieldLabel>Caption (optional)</FieldLabel>
                <TextInput
                  value={editingItem.caption ?? ""}
                  onChange={(caption) =>
                    setEditingItem({ ...editingItem, caption })
                  }
                />
              </div>
              <div>
                <FieldLabel>Media Type</FieldLabel>
                <select
                  value={editingItem.type}
                  onChange={(e) =>
                    setEditingItem({
                      ...editingItem,
                      type: e.target.value as "image" | "video",
                    })
                  }
                  className="mt-1.5 w-full border border-[var(--color-border)] bg-[#16191d] px-3 py-2 text-[14px]"
                >
                  <option value="image">Image</option>
                  <option value="video">Video</option>
                </select>
              </div>
                <div>
                  <FieldLabel>Sort Order</FieldLabel>
                  <TextInput
                    type="number"
                    value={String(editingItem.sortOrder)}
                    onChange={(v) =>
                      setEditingItem({
                        ...editingItem,
                        sortOrder: Number(v) || 0,
                      })
                    }
                  />
                </div>
                <div>
                  <FieldLabel>Width (px)</FieldLabel>
                  <TextInput
                    type="number"
                    value={editingItem.width ? String(editingItem.width) : ""}
                    placeholder="1500"
                    onChange={(v) => {
                      const n = Number(v);
                      setEditingItem({
                        ...editingItem,
                        width: n > 0 && n <= 20000 ? n : undefined,
                      });
                    }}
                  />
                </div>
                <div>
                  <FieldLabel>Height (px)</FieldLabel>
                  <TextInput
                    type="number"
                    value={editingItem.height ? String(editingItem.height) : ""}
                    placeholder="1000"
                    onChange={(v) => {
                      const n = Number(v);
                      setEditingItem({
                        ...editingItem,
                        height: n > 0 && n <= 20000 ? n : undefined,
                      });
                    }}
                  />
                </div>
                {activeCategory === "photography" && (
                  <div>
                    <FieldLabel>Photography Filter Tag</FieldLabel>
                    <select
                      value={editingItem.filterTag ?? "other"}
                      onChange={(e) =>
                        setEditingItem({
                          ...editingItem,
                          filterTag: e.target.value as PersonalFilterTag,
                        })
                      }
                      className="mt-1.5 w-full border border-[var(--color-border)] bg-[#16191d] px-3 py-2 text-[14px]"
                    >
                      <option value="sport">Sport</option>
                      <option value="people">People</option>
                      <option value="nature">Nature & Urban</option>
                      <option value="product">Product</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <ToggleCheckbox
                label="Hidden from public gallery"
                checked={editingItem.hidden}
                onChange={(hidden) => setEditingItem({ ...editingItem, hidden })}
              />
              <div className="flex gap-2">
                <SecondaryButton onClick={() => setEditingItem(null)}>
                  Cancel
                </SecondaryButton>
                <PrimaryButton onClick={handleSaveItem} disabled={savingItem}>
                  {savingItem ? "Saving…" : "Save Item"}
                </PrimaryButton>
              </div>
            </div>
          </div>
        </AdminCard>
      )}

      <div className="flex items-center justify-between">
        <h3 className="text-[14px] text-[var(--color-text-muted)]">
          Gallery Items ({catItems.length})
        </h3>
        <PrimaryButton
          onClick={() =>
            setEditingItem({
              id: `${activeCategory}-${Date.now()}`,
              categoryId: activeCategory,
              filterTag: activeCategory === "photography" ? "other" : undefined,
              sortOrder: catItems.length,
              type: "image",
              src: currentCategory?.cover ?? "",
              alt: "",
              width: 1500,
              height: 1000,
              hidden: false,
            })
          }
        >
          + Add Item to {CATEGORY_TABS.find((t) => t.id === activeCategory)?.label}
        </PrimaryButton>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {catItems.map((item) => (
          <AdminCard key={item.id} className="p-3">
            <div className="flex items-start gap-3">
              <ImagePreviewThumb
                src={item.src}
                alt={item.alt}
                mediaType={item.type}
                className="h-20 w-20 shrink-0"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13px] font-medium">
                  {item.alt || item.id}
                </p>
                <p className="mt-0.5 truncate text-[12px] text-[var(--color-text-muted)]">
                  #{item.sortOrder}
                  {item.filterTag ? ` · ${item.filterTag}` : ""}
                  {item.hidden ? " · Hidden" : ""}
                </p>
                <div className="mt-2.5 flex gap-2">
                  <SecondaryButton
                    className="h-7 px-3 text-[12px]"
                    onClick={() => setEditingItem({ ...item })}
                  >
                    Edit
                  </SecondaryButton>
                  <DangerButton
                    className="h-7 px-3 text-[11px]"
                    onClick={() => setPendingDeleteId(item.id)}
                  >
                    Delete
                  </DangerButton>
                </div>
              </div>
            </div>
          </AdminCard>
        ))}
      </div>

      <ConfirmDialog
        open={Boolean(pendingDeleteId)}
        title="Delete Gallery Item"
        message="Permanently remove this item from the personal gallery in Firestore?"
        confirmLabel="Delete Item"
        destructive
        busy={deletingItem}
        onConfirm={() => void handleDeleteConfirmed()}
        onCancel={() => setPendingDeleteId(null)}
      />
    </div>
  );
}
