"use client";

import * as React from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "../lib/utils";
import { Link } from "./link";
import { useUiText } from "./locale";

export function MoreLink({ className, children, ...props }: React.ComponentProps<typeof Link>) {
  return (
    <Link className={cn("group inline-flex w-fit shrink-0 items-center gap-2 font-medium transition-colors hover:text-brand-strong", className)} {...props}>
      {children}
      <ArrowRight aria-hidden className="size-5 transition-transform group-hover:translate-x-1" strokeWidth={1.5} />
    </Link>
  );
}

export function Breadcrumbs({ items, className }: { items: { label: string; href?: string }[]; className?: string }) {
  const t = useUiText();
  return (
    <nav aria-label={t.breadcrumbs} className={className}>
      <ol className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
        {items.map((b, i) => (
          <li key={i} className="flex items-center gap-2">
            {i > 0 && <ChevronRight aria-hidden className="size-4" />}
            {b.href && i < items.length - 1 ? (
              <Link href={b.href} className="hover:text-brand-strong">{b.label}</Link>
            ) : (
              <span aria-current={i === items.length - 1 ? "page" : undefined} className="text-foreground">{b.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Номера страниц: первая, последняя и соседние. */
export function Pagination({ page, pages, hrefFor, onPage, className }: { page: number; pages: number; hrefFor?: (page: number) => string; onPage?: (page: number) => void; className?: string }) {
  const t = useUiText();
  if (pages < 2) return null;
  const shown = Array.from({ length: pages }, (_, i) => i + 1).filter((p) => p === 1 || p === pages || Math.abs(p - page) <= 1);
  const cell = (p: number, content: React.ReactNode, label?: string) => {
    const off = p < 1 || p > pages;
    const cls = cn("grid size-12 place-items-center text-base transition-colors", p === page ? "bg-brand text-brand-foreground" : "bg-surface hover:bg-surface-2", off && "pointer-events-none opacity-40");
    const common = { className: cls, "aria-label": label, "aria-current": p === page ? ("page" as const) : undefined };
    if (hrefFor && !off) return <Link href={hrefFor(p)} onClick={() => onPage?.(p)} {...common}>{content}</Link>;
    return <button type="button" disabled={off} onClick={() => onPage?.(p)} {...common}>{content}</button>;
  };
  return (
    <nav aria-label={t.pages} className={cn("flex flex-wrap items-center gap-1", className)}>
      {cell(page - 1, <ChevronLeft aria-hidden className="size-5" />, t.prev)}
      {shown.map((p, i) => (
        <React.Fragment key={p}>
          {i > 0 && p - shown[i - 1] > 1 && <span aria-hidden className="grid size-12 place-items-center">…</span>}
          {cell(p, p)}
        </React.Fragment>
      ))}
      {cell(page + 1, <ChevronRight aria-hidden className="size-5" />, t.next)}
    </nav>
  );
}
