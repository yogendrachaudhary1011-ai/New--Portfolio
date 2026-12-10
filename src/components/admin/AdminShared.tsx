import { useId, useRef, useState, type ReactNode } from "react";
import { usePortfolioData } from "../../context/PortfolioDataContext";
import type { Localized } from "../../data/types";
import { cn } from "../../utils/cn";
import {
  uploadMediaFileToFirestore,
  useResolvedMediaSrc,
  type UploadedMediaResult,
} from "../../utils/mediaStore";

export function UnsavedBadge({ visible }: { visible: boolean }) {
  if (!visible) return null;
  return (
    <span className="inline-flex h-7 items-center rounded-full border border-[#EBE1B0]/45 bg-[#EBE1B0]/10 px-3 text-[11px] uppercase tracking-[0.08em] text-[#EBE1B0]">
      Unsaved changes
    </span>
  );
}

export function AdminSectionHeader({
  title,
  description,
  actions,
}: {
  title: string;
  description?: string;
  actions?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 border-b border-[var(--color-border)] pb-6 md:flex-row md:items-end md:justify-between">
      <div>
        <h2 className="font-serif text-[28px] font-light tracking-[-0.02em] text-[var(--color-text)] md:text-[34px]">
          {title}
        </h2>
        {description && (
          <p className="mt-1.5 max-w-[60ch] text-[14px] text-[var(--color-text-muted)]">
            {description}
          </p>
        )}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2.5">{actions}</div>}
    </div>
  );
}

export function AdminCard({
  title,
  children,
  className,
}: {
  title?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "border border-[var(--color-border)] bg-white/[0.02] p-5 md:p-6",
        className
      )}
    >
      {title && (
        <h3 className="mb-4 text-[11px] uppercase tracking-[0.14em] text-[var(--color-text-muted)]">
          {title}
        </h3>
      )}
      {children}
    </div>
  );
}

export function FieldLabel({
  children,
  htmlFor,
}: {
  children: ReactNode;
  htmlFor?: string;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="block text-[11px] uppercase tracking-[0.12em] text-[var(--color-text-muted)]"
    >
      {children}
    </label>
  );
}

export function TextInput({
  value,
  onChange,
  placeholder,
  id,
  type = "text",
  maxLength,
  disabled,
  className,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  id?: string;
  type?: string;
  maxLength?: number;
  disabled?: boolean;
  className?: string;
}) {
  return (
    <input
      id={id}
      type={type}
      value={value}
      disabled={disabled}
      maxLength={maxLength}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className={cn(
        "mt-1.5 w-full border border-[var(--color-border)] bg-[#16191d] px-3 py-2 text-[14px] text-[var(--color-text)] outline-none transition-colors placeholder:text-[var(--color-text-muted)]/50 focus:border-[#AEA8FE] disabled:opacity-50",
        className
      )}
    />
  );
}

export function TextArea({
  value,
  onChange,
  placeholder,
  rows = 3,
  id,
  maxLength,
  className,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  rows?: number;
  id?: string;
  maxLength?: number;
  className?: string;
}) {
  return (
    <textarea
      id={id}
      rows={rows}
      value={value}
      maxLength={maxLength}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className={cn(
        "mt-1.5 w-full border border-[var(--color-border)] bg-[#16191d] px-3 py-2 text-[14px] leading-relaxed text-[var(--color-text)] outline-none transition-colors placeholder:text-[var(--color-text-muted)]/50 focus:border-[#AEA8FE]",
        className
      )}
    />
  );
}

export function LocalizedInput({
  label,
  value,
  onChange,
  maxLength,
  placeholderEn,
  placeholderNe,
}: {
  label: string;
  value: Localized<string>;
  onChange: (next: Localized<string>) => void;
  maxLength?: number;
  placeholderEn?: string;
  placeholderNe?: string;
}) {
  return (
    <div>
      <FieldLabel>{label}</FieldLabel>
      <div className="mt-1.5 grid gap-3 md:grid-cols-2">
        <div>
          <span className="text-[10px] uppercase tracking-[0.1em] text-[var(--color-text-muted)]">
            English (EN)
          </span>
          <TextInput
            value={value.en}
            maxLength={maxLength}
            placeholder={placeholderEn}
            onChange={(en) => onChange({ ...value, en })}
          />
        </div>
        <div>
          <span className="text-[10px] uppercase tracking-[0.1em] text-[var(--color-text-muted)]">
            Nepali (NE)
          </span>
          <TextInput
            value={value.ne}
            maxLength={maxLength}
            placeholder={placeholderNe}
            onChange={(ne) => onChange({ ...value, ne })}
          />
        </div>
      </div>
    </div>
  );
}

export function LocalizedTextArea({
  label,
  value,
  onChange,
  rows = 3,
  maxLength,
}: {
  label: string;
  value: Localized<string>;
  onChange: (next: Localized<string>) => void;
  rows?: number;
  maxLength?: number;
}) {
  return (
    <div>
      <FieldLabel>{label}</FieldLabel>
      <div className="mt-1.5 grid gap-3 md:grid-cols-2">
        <div>
          <span className="text-[10px] uppercase tracking-[0.1em] text-[var(--color-text-muted)]">
            English (EN)
          </span>
          <TextArea
            rows={rows}
            maxLength={maxLength}
            value={value.en}
            onChange={(en) => onChange({ ...value, en })}
          />
        </div>
        <div>
          <span className="text-[10px] uppercase tracking-[0.1em] text-[var(--color-text-muted)]">
            Nepali (NE)
          </span>
          <TextArea
            rows={rows}
            maxLength={maxLength}
            value={value.ne}
            onChange={(ne) => onChange({ ...value, ne })}
          />
        </div>
      </div>
    </div>
  );
}

export function ToggleCheckbox({
  checked,
  onChange,
  label,
  hint,
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  hint?: string;
}) {
  return (
    <label className="flex cursor-pointer items-start gap-2.5 select-none">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-0.5 h-4 w-4 accent-[#AEA8FE]"
      />
      <span>
        <span className="block text-[13px] text-[var(--color-text)]">{label}</span>
        {hint && (
          <span className="block text-[12px] text-[var(--color-text-muted)]">
            {hint}
          </span>
        )}
      </span>
    </label>
  );
}

export function PrimaryButton({
  children,
  onClick,
  disabled,
  type = "button",
  className,
}: {
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  type?: "button" | "submit";
  className?: string;
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "inline-flex h-10 items-center gap-2 rounded-full border border-white bg-white px-5 text-[13px] font-medium text-black transition-colors hover:bg-transparent hover:text-white disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
    >
      {children}
    </button>
  );
}

export function SecondaryButton({
  children,
  onClick,
  disabled,
  type = "button",
  className,
}: {
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  type?: "button" | "submit";
  className?: string;
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "inline-flex h-10 items-center gap-2 rounded-full border border-[var(--color-border)] px-4 text-[13px] text-[var(--color-text)] transition-colors hover:border-white/50 disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
    >
      {children}
    </button>
  );
}

export function DangerButton({
  children,
  onClick,
  disabled,
  className,
}: {
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "inline-flex h-9 items-center gap-1.5 rounded-full border border-[#E5484D]/40 px-3.5 text-[12px] text-[#ff868a] transition-colors hover:border-[#E5484D] hover:bg-[#E5484D]/15 disabled:opacity-50",
        className
      )}
    >
      {children}
    </button>
  );
}

export function ImagePreviewThumb({
  src,
  alt = "Preview",
  mediaType,
  className = "h-20 w-28",
}: {
  src: string;
  alt?: string;
  mediaType?: "image" | "video";
  className?: string;
}) {
  const { resolvedSrc, loading } = useResolvedMediaSrc(src);
  const looksLikeVideo =
    mediaType === "video" ||
    (resolvedSrc?.startsWith("data:video/") ?? false) ||
    /\.(mp4|webm|mov)(\?|$)/i.test(src);

  if (!src.trim()) {
    return (
      <div
        className={cn(
          "flex items-center justify-center border border-dashed border-[var(--color-border)] bg-white/[0.02] text-[11px] text-[var(--color-text-muted)]",
          className
        )}
      >
        No media
      </div>
    );
  }

  if (loading || !resolvedSrc) {
    return (
      <div
        className={cn(
          "flex items-center justify-center border border-[var(--color-border)] bg-[#0b0d0f] text-[10px] text-[var(--color-text-muted)]",
          className
        )}
      >
        Loading…
      </div>
    );
  }

  return (
    <div
      className={cn(
        "overflow-hidden border border-[var(--color-border)] bg-[#0b0d0f]",
        className
      )}
    >
      {looksLikeVideo ? (
        <video
          src={resolvedSrc}
          muted
          playsInline
          loop
          autoPlay
          className="h-full w-full object-cover"
        />
      ) : (
        <img
          src={resolvedSrc}
          alt={alt}
          className="h-full w-full object-cover"
          onError={(e) => {
            e.currentTarget.style.opacity = "0.25";
          }}
        />
      )}
    </div>
  );
}

export function DirectMediaUpload({
  label,
  value,
  onChange,
  onUploaded,
  acceptKind = "image",
  mediaType,
  previewClassName = "h-24 w-36",
  allowClear = false,
  compact = false,
  helperText,
}: {
  label?: string;
  value: string;
  onChange: (nextRef: string) => void;
  onUploaded?: (result: UploadedMediaResult) => void;
  acceptKind?: "image" | "video" | "any";
  mediaType?: "image" | "video";
  previewClassName?: string;
  allowClear?: boolean;
  compact?: boolean;
  helperText?: string;
}) {
  const { reportAdminError } = usePortfolioData();
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastMeta, setLastMeta] = useState<string | null>(null);

  const acceptAttr =
    acceptKind === "video"
      ? "video/mp4,video/webm,video/quicktime"
      : acceptKind === "any"
        ? "image/*,video/mp4,video/webm,video/quicktime"
        : "image/*";

  const handleFile = async (file: File | undefined) => {
    if (!file || uploading) return;
    setUploading(true);
    setError(null);
    try {
      const res = await uploadMediaFileToFirestore(file, acceptKind);
      onChange(res.ref);
      onUploaded?.(res);
      const kb = (res.byteSize / 1024).toFixed(0);
      setLastMeta(`Saved to Firestore (${kb} KB)`);
    } catch (err) {
      const parsed = reportAdminError(err, "Upload failed.");
      setError(parsed.message);
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  const statusTag = value.startsWith("db://media/")
    ? "Stored in Firestore DB"
    : value.trim()
      ? "Bundled default asset"
      : "No file selected";

  return (
    <div className="space-y-1.5">
      {label && <FieldLabel htmlFor={inputId}>{label}</FieldLabel>}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          void handleFile(e.dataTransfer.files?.[0]);
        }}
        className={cn(
          "flex flex-wrap items-center gap-3 border p-2.5 transition-colors",
          dragging
            ? "border-[#AEA8FE] bg-[#AEA8FE]/10"
            : "border-[var(--color-border)] bg-[#16191d]/60",
          compact ? "p-2" : "p-3"
        )}
      >
        <ImagePreviewThumb
          src={value}
          mediaType={mediaType}
          className={cn("shrink-0", previewClassName)}
        />
        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <input
              id={inputId}
              ref={inputRef}
              type="file"
              accept={acceptAttr}
              disabled={uploading}
              onChange={(e) => void handleFile(e.target.files?.[0])}
              className="sr-only"
            />
            <button
              type="button"
              disabled={uploading}
              onClick={() => inputRef.current?.click()}
              className="inline-flex h-8 items-center gap-1.5 rounded-full border border-white/80 bg-white px-3.5 text-[12px] font-medium text-black transition-colors hover:bg-transparent hover:text-white disabled:opacity-50"
            >
              {uploading
                ? "Uploading…"
                : value.trim()
                  ? "Replace File"
                  : acceptKind === "video"
                    ? "Upload Video"
                    : "Upload Image"}
            </button>
            {allowClear && value.trim() && (
              <DangerButton
                className="h-8 px-3 text-[11px]"
                onClick={() => {
                  onChange("");
                  setLastMeta(null);
                  setError(null);
                }}
              >
                Clear
              </DangerButton>
            )}
          </div>
          <p className="truncate text-[11px] text-[var(--color-text-muted)]">
            {lastMeta ? `${lastMeta} · ` : ""}
            {statusTag}
            {helperText ? ` · ${helperText}` : ""}
          </p>
          {error && (
            <p className="text-[11px] text-[#ff868a]">{error}</p>
          )}
        </div>
      </div>
    </div>
  );
}

export function MultiMediaUploadButton({
  label,
  acceptKind = "image",
  maxFiles = 20,
  disabled,
  onUploadedMany,
}: {
  label: string;
  acceptKind?: "image" | "video" | "any";
  maxFiles?: number;
  disabled?: boolean;
  onUploadedMany: (results: UploadedMediaResult[]) => void;
}) {
  const { reportAdminError } = usePortfolioData();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const acceptAttr =
    acceptKind === "video"
      ? "video/mp4,video/webm,video/quicktime"
      : acceptKind === "any"
        ? "image/*,video/mp4,video/webm,video/quicktime"
        : "image/*";

  const handleFiles = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0 || busy) return;
    setBusy(true);
    setError(null);
    const chosen = Array.from(fileList).slice(0, maxFiles);
    const uploaded: UploadedMediaResult[] = [];
    try {
      for (const f of chosen) {
        const res = await uploadMediaFileToFirestore(f, acceptKind);
        uploaded.push(res);
      }
      if (uploaded.length > 0) {
        onUploadedMany(uploaded);
      }
    } catch (err) {
      if (uploaded.length > 0) onUploadedMany(uploaded);
      const parsed = reportAdminError(err, "Failed to upload one or more files.");
      setError(parsed.message);
    } finally {
      setBusy(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <div className="inline-flex flex-col items-start gap-1">
      <input
        ref={inputRef}
        type="file"
        multiple
        accept={acceptAttr}
        disabled={disabled || busy}
        onChange={(e) => void handleFiles(e.target.files)}
        className="sr-only"
      />
      <SecondaryButton
        disabled={disabled || busy}
        onClick={() => inputRef.current?.click()}
      >
        {busy ? "Uploading to Firestore…" : label}
      </SecondaryButton>
      {error && <span className="text-[11px] text-[#ff868a]">{error}</span>}
    </div>
  );
}

export function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = "Confirm",
  destructive = false,
  busy = false,
  onConfirm,
  onCancel,
}: {
  open: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  destructive?: boolean;
  busy?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  if (!open) return null;
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-[9600] flex items-center justify-center bg-black/75 px-4 backdrop-blur-sm"
      onClick={() => {
        if (!busy) onCancel();
      }}
    >
      <div
        className="w-full max-w-md border border-[var(--color-border)] bg-[#16191d] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="font-serif text-[24px] font-light tracking-[-0.02em] text-[var(--color-text)]">
          {title}
        </h3>
        <p className="mt-2.5 text-[14px] leading-relaxed text-[var(--color-text-muted)]">
          {message}
        </p>
        <div className="mt-6 flex flex-wrap justify-end gap-2.5">
          <SecondaryButton onClick={onCancel} disabled={busy}>
            Cancel
          </SecondaryButton>
          {destructive ? (
            <DangerButton onClick={onConfirm} disabled={busy} className="h-10 px-5 text-[13px]">
              {busy ? "Working…" : confirmLabel}
            </DangerButton>
          ) : (
            <PrimaryButton onClick={onConfirm} disabled={busy}>
              {busy ? "Working…" : confirmLabel}
            </PrimaryButton>
          )}
        </div>
      </div>
    </div>
  );
}
