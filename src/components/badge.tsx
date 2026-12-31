import * as React from "react";
import { cn, initials } from "../lib/utils";

const tones = {
  neutral: "bg-surface-2 text-foreground",
  brand: "bg-brand text-brand-foreground",
  soft: "bg-brand-soft text-foreground",
  dark: "bg-ink text-ink-foreground",
  success: "bg-success/12 text-success",
  warning: "bg-warning/12 text-warning",
  danger: "bg-danger/12 text-danger",
  info: "bg-info/12 text-info",
};
export type Tone = keyof typeof tones;

export function Badge({ tone = "neutral", className, ...props }: React.ComponentProps<"span"> & { tone?: Tone }) {
  return <span className={cn("inline-flex w-fit items-center gap-1.5 px-2.5 py-1 text-sm leading-none font-medium whitespace-nowrap [&_svg]:size-4", tones[tone], className)} {...props} />;
}

const notes = { info: "border-info bg-info/11", success: "border-success bg-success/11", warning: "border-warning bg-warning/11", danger: "border-danger bg-danger/11", brand: "border-brand bg-brand/11" };
/** Заметка с цветной полосой слева. */
export function Note({ tone = "info", title, className, children, ...props }: Omit<React.ComponentProps<"div">, "title"> & { tone?: keyof typeof notes; title?: React.ReactNode }) {
  return (
    <div className={cn("border-l-4 px-5 py-4", notes[tone], className)} {...props}>
      {title && <p className="text-lg font-medium">{title}</p>}
      {children && <div className={cn("text-base leading-[1.6]", title && "mt-1")}>{children}</div>}
    </div>
  );
}

export function Avatar({ name, src, size = 48, className }: { name: string; src?: string; size?: number; className?: string }) {
  return (
    <span className={cn("inline-grid shrink-0 place-items-center overflow-hidden rounded-full bg-surface-2 font-medium text-muted-foreground", className)} style={{ width: size, height: size, fontSize: size * 0.36 }}>
      {src ? <img src={src} alt={name} className="size-full object-cover" /> : <span aria-label={name} role="img">{initials(name)}</span>}
    </span>
  );
}

export function Separator({ className, ...props }: React.ComponentProps<"hr">) {
  return <hr className={cn("my-6 w-full border-0 border-t border-border", className)} {...props} />;
}

export function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return <div aria-hidden className={cn("animate-pulse bg-surface-2", className)} {...props} />;
}

export function Progress({ value, label, className }: { value: number; label: string; className?: string }) {
  const v = Math.min(100, Math.max(0, value));
  return (
    <div role="progressbar" aria-label={label} aria-valuenow={v} aria-valuemin={0} aria-valuemax={100} className={cn("h-1.5 w-full bg-surface-2", className)}>
      <div className="h-full bg-brand transition-[width] duration-300" style={{ width: `${v}%` }} />
    </div>
  );
}
