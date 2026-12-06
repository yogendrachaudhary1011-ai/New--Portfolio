import type { ReactNode } from "react";
import type { Localized } from "../../data/types";
import { cn } from "../../utils/cn";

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
  placeholderCs,
}: {
  label: string;
  value: Localized<string>;
  onChange: (next: Localized<string>) => void;
  maxLength?: number;
  placeholderEn?: string;
  placeholderCs?: string;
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
            Czech (CS)
          </span>
          <TextInput
            value={value.cs}
            maxLength={maxLength}
            placeholder={placeholderCs}
            onChange={(cs) => onChange({ ...value, cs })}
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
            Czech (CS)
          </span>
          <TextArea
            rows={rows}
            maxLength={maxLength}
            value={value.cs}
            onChange={(cs) => onChange({ ...value, cs })}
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
  className = "h-20 w-28",
}: {
  src: string;
  alt?: string;
  className?: string;
}) {
  if (!src.trim()) {
    return (
      <div
        className={cn(
          "flex items-center justify-center border border-dashed border-[var(--color-border)] bg-white/[0.02] text-[11px] text-[var(--color-text-muted)]",
          className
        )}
      >
        No image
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
      <img
        src={src}
        alt={alt}
        className="h-full w-full object-cover"
        onError={(e) => {
          e.currentTarget.style.opacity = "0.25";
        }}
      />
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
