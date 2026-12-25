"use client";

import StateIllustration, { type StateIllustrationSize } from "./StateIllustration";

export interface EmptyStateProps {
  title: string;
  description?: string;
  label?: string;
  actionLabel?: string;
  onAction?: () => void;
  size?: StateIllustrationSize;
  className?: string;
}

export function EmptyState({
  title,
  description,
  label,
  actionLabel,
  onAction,
  size = "md",
  className = "",
}: EmptyStateProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center rounded-[var(--brand-radius,16px)] border px-6 py-10 text-center ${className}`}
      style={{
        borderColor: "var(--brand-border, #DFE5EE)",
        background: "var(--brand-surface, #FFFFFF)",
      }}
    >
      <StateIllustration variant="empty" size={size} label={label} />
      <h3
        className="mt-4 text-[18px] font-semibold leading-snug"
        style={{
          color: "var(--brand-ink, #0A1533)",
          fontFamily: "var(--brand-font-display, 'Plus Jakarta Sans', system-ui, sans-serif)",
        }}
      >
        {title}
      </h3>
      {description ? (
        <p
          className="mt-1.5 max-w-[44ch] text-[13.5px] leading-relaxed opacity-70"
          style={{ color: "var(--brand-ink, #0A1533)" }}
        >
          {description}
        </p>
      ) : null}
      {actionLabel && onAction ? (
        <button
          type="button"
          onClick={onAction}
          className="bk-press mt-5 inline-flex h-10 items-center justify-center border px-5 text-[13px] font-semibold transition-colors hover:opacity-85"
          style={{
            borderColor: "var(--brand-border, #DFE5EE)",
            color: "var(--brand-ink, #0A1533)",
            background: "var(--brand-surface, #FFFFFF)",
            borderRadius: "var(--brand-btn-radius, 9999px)",
          }}
        >
          {actionLabel}
        </button>
      ) : null}
    </div>
  );
}

export interface LoadingStateProps {
  label?: string;
  size?: StateIllustrationSize;
  fullPage?: boolean;
  className?: string;
}

export function LoadingState({
  label = "Memuat jadwal",
  size = "md",
  fullPage = false,
  className = "",
}: LoadingStateProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex flex-col items-center justify-center px-6 text-center ${
        fullPage ? "min-h-[70vh] py-16" : "py-10"
      } ${className}`}
      style={{
        background: fullPage ? "var(--brand-bg, #F8FAFC)" : undefined,
        color: "var(--brand-ink, #0A1533)",
      }}
    >
      <StateIllustration variant="loading" size={size} label={label} />
      <span className="sr-only">{label}</span>
    </div>
  );
}

export interface ErrorStateProps {
  title?: string;
  message: string;
  status?: number;
  onRetry?: () => void;
  size?: StateIllustrationSize;
  className?: string;
}

export function ErrorState({
  title = "Data belum dapat dimuat",
  message,
  status,
  onRetry,
  size = "md",
  className = "",
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      aria-live="polite"
      className={`flex flex-col items-center justify-center rounded-[var(--brand-radius,16px)] border px-6 py-10 text-center ${className}`}
      style={{
        borderColor: "var(--status-danger-fg)",
        background: "var(--status-danger-bg)",
      }}
    >
      <StateIllustration
        variant="offline"
        size={size}
        sublabel={status !== undefined ? `GET · ${status}` : undefined}
      />
      <h3
        className="mt-4 text-[18px] font-semibold leading-snug"
        style={{
          color: "var(--brand-ink, #0A1533)",
          fontFamily: "var(--brand-font-display, 'Plus Jakarta Sans', system-ui, sans-serif)",
        }}
      >
        {title}
      </h3>
      <p
        className="mt-1.5 max-w-[46ch] text-[13.5px] leading-relaxed opacity-80"
        style={{ color: "var(--brand-ink, #0A1533)" }}
      >
        {message}
      </p>
      {onRetry ? (
        <button
          type="button"
          onClick={onRetry}
          className="bk-press mt-5 inline-flex h-10 items-center justify-center px-5 text-[13px] font-semibold text-white hover:brightness-110"
          style={{
            background: "var(--brand-ink, #0A1533)",
            borderRadius: "var(--brand-btn-radius, 9999px)",
          }}
        >
          Coba lagi
        </button>
      ) : null}
    </div>
  );
}
