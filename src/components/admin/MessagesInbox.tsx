import { useCallback, useEffect, useState } from "react";
import type {
  ContactMessageDoc,
  ContactMessageStatus,
} from "../../data/types";
import { usePortfolioData } from "../../context/PortfolioDataContext";
import { useToast } from "../../context/ToastContext";
import {
  AdminCard,
  AdminSectionHeader,
  ConfirmDialog,
  DangerButton,
  FieldLabel,
  PrimaryButton,
  SecondaryButton,
  TextArea,
} from "./AdminShared";

function formatTimestamp(ts: unknown): string {
  if (ts && typeof (ts as { toDate?: () => Date }).toDate === "function") {
    return (ts as { toDate: () => Date }).toDate().toLocaleString();
  }
  return "Just now";
}

export function MessagesInbox() {
  const {
    fetchContactMessages,
    updateContactMessage,
    deleteContactMessage,
    reportAdminError,
  } = usePortfolioData();
  const { toast } = useToast();

  const [messages, setMessages] = useState<ContactMessageDoc[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"all" | ContactMessageStatus>("all");
  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});
  const [savingId, setSavingId] = useState<string | null>(null);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const list = await fetchContactMessages();
      setMessages(list);
      const notes: Record<string, string> = {};
      list.forEach((m) => {
        notes[m.id] = m.adminNote ?? "";
      });
      setNoteDrafts(notes);
    } catch (err) {
      const parsed = reportAdminError(err, "Failed to load messages.");
      toast(parsed.message, "error");
    } finally {
      setLoading(false);
    }
  }, [fetchContactMessages, reportAdminError, toast]);

  useEffect(() => {
    void load();
  }, [load]);

  const handleUpdate = async (
    id: string,
    status: ContactMessageStatus,
    adminNote?: string
  ) => {
    setSavingId(id);
    try {
      await updateContactMessage(id, { status, adminNote });
      setMessages((prev) =>
        prev.map((m) =>
          m.id === id
            ? { ...m, status, adminNote: adminNote ?? m.adminNote }
            : m
        )
      );
      toast("Message updated.", "success");
    } catch (err) {
      const parsed = reportAdminError(err, "Failed to update message.");
      toast(parsed.message, "error");
    } finally {
      setSavingId(null);
    }
  };

  const handleDeleteConfirmed = async () => {
    if (!pendingDeleteId) return;
    setDeleting(true);
    try {
      await deleteContactMessage(pendingDeleteId);
      setMessages((prev) => prev.filter((m) => m.id !== pendingDeleteId));
      toast("Message deleted.", "success");
      setPendingDeleteId(null);
    } catch (err) {
      const parsed = reportAdminError(err, "Failed to delete message.");
      toast(parsed.message, "error");
    } finally {
      setDeleting(false);
    }
  };

  const filtered =
    filter === "all" ? messages : messages.filter((m) => m.status === filter);

  return (
    <div className="space-y-6">
      <AdminSectionHeader
        title={`Contact Inbox (${messages.length})`}
        description="Messages submitted from /contact stored securely in Firestore (admin-only read access)."
        actions={
          <SecondaryButton onClick={() => void load()} disabled={loading}>
            {loading ? "Refreshing…" : "Refresh"}
          </SecondaryButton>
        }
      />

      <div className="flex flex-wrap gap-2">
        {(["all", "new", "read", "replied", "archived"] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setFilter(tab)}
            className={`inline-flex h-9 items-center rounded-full border px-4 text-[12px] uppercase tracking-[0.08em] transition-colors ${
              filter === tab
                ? "border-white bg-white text-black"
                : "border-[var(--color-border)] text-[var(--color-text-muted)] hover:border-white/40 hover:text-[var(--color-text)]"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="text-[14px] text-[var(--color-text-muted)]">
          Loading messages…
        </p>
      ) : filtered.length === 0 ? (
        <AdminCard>
          <p className="text-[14px] text-[var(--color-text-muted)]">
            No messages in this view.
          </p>
        </AdminCard>
      ) : (
        <div className="space-y-4">
          {filtered.map((msg) => (
            <AdminCard key={msg.id} className="space-y-4">
              <div className="flex flex-col gap-3 border-b border-[var(--color-border)] pb-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-serif text-[22px] font-light">
                      {msg.name}
                    </span>
                    <a
                      href={`mailto:${msg.email}`}
                      className="text-[13px] text-[#AEA8FE] hover:underline"
                    >
                      {msg.email}
                    </a>
                    <span className="border border-[var(--color-border)] px-2 py-0.5 text-[11px] uppercase tracking-[0.08em] text-[var(--color-text-muted)]">
                      {msg.status}
                    </span>
                  </div>
                  <p className="mt-1 text-[12px] text-[var(--color-text-muted)]">
                    {formatTimestamp(msg.createdAt)}
                    {msg.locale ? ` · Locale: ${msg.locale.toUpperCase()}` : ""}
                    {msg.subject ? ` · Subject: ${msg.subject}` : ""}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <select
                    value={msg.status}
                    disabled={savingId === msg.id}
                    onChange={(e) =>
                      void handleUpdate(
                        msg.id,
                        e.target.value as ContactMessageStatus,
                        noteDrafts[msg.id]
                      )
                    }
                    className="h-9 border border-[var(--color-border)] bg-[#16191d] px-3 text-[12px] uppercase tracking-[0.08em]"
                  >
                    <option value="new">New</option>
                    <option value="read">Read</option>
                    <option value="replied">Replied</option>
                    <option value="archived">Archived</option>
                  </select>
                  <a
                    href={`mailto:${msg.email}?subject=${encodeURIComponent(
                      `Re: ${msg.subject || "Portfolio inquiry"}`
                    )}`}
                    className="inline-flex h-9 items-center rounded-full border border-[var(--color-border)] px-4 text-[12px] hover:border-white/50"
                  >
                    Reply via Email
                  </a>
                  <DangerButton onClick={() => setPendingDeleteId(msg.id)}>
                    Delete
                  </DangerButton>
                </div>
              </div>

              <p className="whitespace-pre-wrap text-[15px] leading-relaxed text-[var(--color-text-soft)]">
                {msg.message}
              </p>

              <div className="border-t border-[var(--color-border)] pt-3">
                <FieldLabel>Internal Admin Note</FieldLabel>
                <div className="mt-1.5 flex flex-col gap-2 md:flex-row md:items-end">
                  <div className="flex-1">
                    <TextArea
                      rows={2}
                      maxLength={2000}
                      placeholder="Private triage notes…"
                      value={noteDrafts[msg.id] ?? ""}
                      onChange={(v) =>
                        setNoteDrafts((p) => ({ ...p, [msg.id]: v }))
                      }
                    />
                  </div>
                  <PrimaryButton
                    disabled={savingId === msg.id}
                    onClick={() =>
                      void handleUpdate(msg.id, msg.status, noteDrafts[msg.id])
                    }
                  >
                    Save Note
                  </PrimaryButton>
                </div>
              </div>
            </AdminCard>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(pendingDeleteId)}
        title="Delete Contact Message"
        message="Permanently delete this visitor inquiry from Firestore? This cannot be undone."
        confirmLabel="Delete Message"
        destructive
        busy={deleting}
        onConfirm={() => void handleDeleteConfirmed()}
        onCancel={() => setPendingDeleteId(null)}
      />
    </div>
  );
}
