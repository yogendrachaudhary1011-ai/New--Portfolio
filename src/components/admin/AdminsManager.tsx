import { useCallback, useEffect, useState } from "react";
import type { AdminUserDoc } from "../../data/types";
import { usePortfolioData } from "../../context/PortfolioDataContext";
import { useToast } from "../../context/ToastContext";
import { PRIMARY_ADMIN_EMAIL } from "../../firebase";
import {
  AdminCard,
  AdminSectionHeader,
  ConfirmDialog,
  DangerButton,
  FieldLabel,
  PrimaryButton,
  SecondaryButton,
  TextInput,
} from "./AdminShared";

export function AdminsManager() {
  const { user, fetchAdmins, addAdmin, removeAdmin, reportAdminError } =
    usePortfolioData();
  const { toast } = useToast();

  const [admins, setAdmins] = useState<AdminUserDoc[]>([]);
  const [loading, setLoading] = useState(true);
  const [uid, setUid] = useState("");
  const [email, setEmail] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [saving, setSaving] = useState(false);
  const [pendingRemoveUid, setPendingRemoveUid] = useState<string | null>(null);
  const [removing, setRemoving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const list = await fetchAdmins();
      setAdmins(list);
    } catch (err) {
      const parsed = reportAdminError(err, "Failed to load admins.");
      toast(parsed.message, "error");
    } finally {
      setLoading(false);
    }
  }, [fetchAdmins, reportAdminError, toast]);

  useEffect(() => {
    void load();
  }, [load]);

  const handleAdd = async () => {
    const cleanUid = uid.trim();
    const cleanEmail = email.trim();
    if (!cleanUid || !cleanEmail) {
      toast("Both Firebase UID and Email are required.", "error");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      toast("Enter a valid email address.", "error");
      return;
    }
    setSaving(true);
    try {
      await addAdmin({ uid: cleanUid, email: cleanEmail, displayName });
      setUid("");
      setEmail("");
      setDisplayName("");
      toast("Admin added.", "success");
      await load();
    } catch (err) {
      const parsed = reportAdminError(err, "Failed to add admin.");
      toast(parsed.message, "error");
    } finally {
      setSaving(false);
    }
  };

  const handleRemoveConfirmed = async () => {
    if (!pendingRemoveUid) return;
    setRemoving(true);
    try {
      await removeAdmin(pendingRemoveUid);
      setAdmins((prev) => prev.filter((a) => a.uid !== pendingRemoveUid));
      toast("Admin removed.", "success");
      setPendingRemoveUid(null);
    } catch (err) {
      const parsed = reportAdminError(err, "Failed to remove admin.");
      toast(parsed.message, "error");
    } finally {
      setRemoving(false);
    }
  };

  return (
    <div className="space-y-6">
      <AdminSectionHeader
        title="Admin Access Control"
        description="Only the primary owner email and UIDs registered in Firestore /admins can access this panel or write portfolio data."
        actions={
          <SecondaryButton onClick={() => void load()} disabled={loading}>
            Refresh
          </SecondaryButton>
        }
      />

      <AdminCard title="Primary Bootstrapped Owner & Current Session">
        <div className="space-y-2 text-[14px]">
          <p>
            <span className="text-[var(--color-text-muted)]">Primary Email: </span>
            <span className="text-[#AEA8FE]">{PRIMARY_ADMIN_EMAIL}</span>
          </p>
          {user && (
            <p className="flex flex-wrap items-center gap-2">
              <span className="text-[var(--color-text-muted)]">Your Auth UID: </span>
              <code className="border border-[var(--color-border)] bg-black/40 px-2 py-0.5 text-[12px]">
                {user.uid}
              </code>
              <button
                type="button"
                onClick={() => {
                  void navigator.clipboard.writeText(user.uid);
                  toast("UID copied.", "info");
                }}
                className="text-[12px] text-[#AEA8FE] hover:underline"
              >
                Copy UID
              </button>
            </p>
          )}
        </div>
      </AdminCard>

      <AdminCard title="Grant Admin Access by Firebase Auth UID">
        <div className="grid gap-3 md:grid-cols-3">
          <div>
            <FieldLabel>Firebase Auth UID</FieldLabel>
            <TextInput
              value={uid}
              placeholder="Paste user UID"
              onChange={setUid}
            />
          </div>
          <div>
            <FieldLabel>Verified Google Email</FieldLabel>
            <TextInput
              type="email"
              value={email}
              placeholder="collaborator@gmail.com"
              onChange={setEmail}
            />
          </div>
          <div>
            <FieldLabel>Display Name (optional)</FieldLabel>
            <TextInput
              value={displayName}
              placeholder="Name"
              onChange={setDisplayName}
            />
          </div>
        </div>
        <div className="mt-4">
          <PrimaryButton onClick={() => void handleAdd()} disabled={saving}>
            {saving ? "Adding…" : "Add Admin"}
          </PrimaryButton>
        </div>
      </AdminCard>

      <AdminCard title={`Additional Admins (${admins.length})`}>
        {loading ? (
          <p className="text-[14px] text-[var(--color-text-muted)]">Loading…</p>
        ) : admins.length === 0 ? (
          <p className="text-[14px] text-[var(--color-text-muted)]">
            No extra admins added beyond the primary owner.
          </p>
        ) : (
          <div className="space-y-3">
            {admins.map((admin) => (
              <div
                key={admin.uid}
                className="flex flex-col gap-3 border border-[var(--color-border)] p-3 md:flex-row md:items-center md:justify-between"
              >
                <div>
                  <p className="text-[14px] font-medium">
                    {admin.displayName || admin.email}
                  </p>
                  <p className="text-[12px] text-[var(--color-text-muted)]">
                    {admin.email} · UID: {admin.uid}
                  </p>
                </div>
                <DangerButton onClick={() => setPendingRemoveUid(admin.uid)}>
                  Revoke
                </DangerButton>
              </div>
            ))}
          </div>
        )}
      </AdminCard>

      <ConfirmDialog
        open={Boolean(pendingRemoveUid)}
        title="Revoke Admin Access"
        message={`Remove admin privileges for UID "${pendingRemoveUid ?? ""}"? They will no longer be able to sign into /admin or modify Firestore.`}
        confirmLabel="Revoke Access"
        destructive
        busy={removing}
        onConfirm={() => void handleRemoveConfirmed()}
        onCancel={() => setPendingRemoveUid(null)}
      />
    </div>
  );
}
