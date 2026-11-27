import {
  BookOpen,
  ChevronRight,
  CircleDot,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function PageHeader({
  section,
  title,
  description,
  status,
  actions,
}: {
  section: string;
  title: string;
  description: string;
  status?: React.ReactNode;
  actions?: React.ReactNode;
}) {
  return (
    <div className="flex min-h-[76px] flex-wrap items-center gap-4 border-b border-[var(--line)] bg-[rgba(252,251,247,0.84)] px-4 py-3 backdrop-blur-sm sm:px-6">
      <div className="min-w-0 flex-1">
        <div className="mb-1 flex items-center gap-1.5 text-[10px] text-[var(--faint)]">
          <span>AgentOS</span>
          <ChevronRight className="size-3" />
          <span>{section}</span>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <h1 className="truncate text-[19px] font-semibold tracking-[-0.025em] text-[var(--ink)]">
            {title}
          </h1>
          {status}
        </div>
        <p className="mt-0.5 truncate text-[11px] text-[var(--muted-foreground)]">
          {description}
        </p>
      </div>
      {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
    </div>
  );
}

export function MockBadge({ compact = false }: { compact?: boolean }) {
  return (
    <Badge variant="warning" className={cn(compact && "px-2 text-[10px]")}>
      <CircleDot className="size-2.5" />
      演示数据 · Mock
    </Badge>
  );
}

export function ResetButton({
  onClick,
  label = "重置演示",
}: {
  onClick: () => void;
  label?: string;
}) {
  return (
    <Button variant="outline" size="sm" onClick={onClick}>
      <RotateCcw className="size-3.5" />
      {label}
    </Button>
  );
}

export function SectionLabel({
  children,
  right,
}: {
  children: React.ReactNode;
  right?: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.09em] text-[var(--muted-foreground)]">
        {children}
      </div>
      {right}
    </div>
  );
}

export function StatusDot({
  tone = "success",
  pulse = false,
}: {
  tone?: "success" | "warning" | "danger" | "violet" | "neutral";
  pulse?: boolean;
}) {
  const colors = {
    success: "bg-[#55a88f]",
    warning: "bg-[#db9e40]",
    danger: "bg-[#d76761]",
    violet: "bg-[#8172e5]",
    neutral: "bg-[#9a989f]",
  };
  return (
    <span className="relative flex size-2">
      {pulse && (
        <span
          className={cn(
            "absolute inline-flex size-full animate-ping rounded-full opacity-25",
            colors[tone],
          )}
        />
      )}
      <span className={cn("relative inline-flex size-2 rounded-full", colors[tone])} />
    </span>
  );
}

export function SignalChip({
  tone = "neutral",
  children,
}: {
  tone?: "green" | "amber" | "red" | "violet" | "blue" | "neutral";
  children: React.ReactNode;
}) {
  const styles = {
    green:
      "bg-[var(--success-bg)] text-[var(--success)] border-[var(--success-line)]",
    amber:
      "bg-[var(--warning-bg)] text-[var(--warning)] border-[var(--warning-line)]",
    red: "bg-[var(--danger-bg)] text-[var(--danger)] border-[var(--danger-line)]",
    violet:
      "bg-[var(--violet-wash)] text-[var(--violet-strong)] border-[var(--violet-line)]",
    blue: "bg-[var(--blue-bg)] text-[var(--blue)] border-[#d3e5f7]",
    neutral: "bg-[#f2f0ea] text-[var(--muted-foreground)] border-[var(--line)]",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-md border px-1.5 py-0.5 text-[10px] font-medium leading-4",
        styles[tone],
      )}
    >
      {children}
    </span>
  );
}

export function MiniMetric({
  label,
  value,
  meta,
  tone,
}: {
  label: string;
  value: string;
  meta: string;
  tone?: "success" | "danger" | "violet";
}) {
  return (
    <div className="flex items-baseline justify-between gap-2">
      <span className="text-[10.5px] text-[var(--muted-foreground)]">{label}</span>
      <span
        className={cn(
          "data-number text-[13px] font-semibold text-[var(--ink)]",
          tone === "success" && "text-[var(--success)]",
          tone === "danger" && "text-[var(--danger)]",
          tone === "violet" && "text-[var(--violet-strong)]",
        )}
      >
        {value}
        <span className="ml-1 text-[9px] font-normal text-[var(--faint)]">
          {meta}
        </span>
      </span>
    </div>
  );
}

export function SafeNote({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-2 rounded-lg bg-[#f7f4ed] px-2.5 py-2 text-[10px] leading-4 text-[var(--muted-foreground)]">
      <ShieldCheck className="mt-0.5 size-3.5 shrink-0 text-[var(--success)]" />
      <span>{children}</span>
    </div>
  );
}

export function DocIcon() {
  return (
    <span className="flex size-7 shrink-0 items-center justify-center rounded-md border border-[#dad4c8] bg-[#fbfaf6] text-[#8a7a62]">
      <BookOpen className="size-3.5" />
    </span>
  );
}
