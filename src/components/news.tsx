"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Link } from "./link";
import { MoreLink } from "./navigation";

export type NewsEntry = { href: string; title: string; excerpt?: string; image?: string; date?: string };

/** Последние новости одной серой плашкой: первая крупно слева, остальные строками справа. */
export function News({ items, more, className }: { items: NewsEntry[]; more?: { label: React.ReactNode; href: string }; className?: string }) {
  const [first, ...rest] = items;
  if (!first) return null;
  const date = (d?: string) => d && <span className="mb-1 block text-[13px] text-muted-foreground">{d}</span>;
  return (
    <div data-panel="" className={cn("grid bg-surface text-foreground lg:grid-cols-2", className)}>
      <Link href={first.href} className="group flex min-w-0 flex-col gap-5 p-5 transition-colors hover:bg-surface-2">
        {first.image && <img src={first.image} alt="" loading="lazy" className="h-[clamp(192px,22vw,285px)] w-full object-cover" />}
        <span>
          {date(first.date)}
          <span className="type-display block text-2xl leading-tight font-medium transition-colors group-hover:text-brand-strong">{first.title}</span>
          {first.excerpt && <span className="mt-2 line-clamp-2 leading-[1.55] text-muted-foreground">{first.excerpt}</span>}
        </span>
      </Link>
      <div className="flex min-w-0 flex-col gap-5 p-5">
        {rest.map((n) => (
          <Link key={n.href} href={n.href} className="group flex gap-4">
            {n.image && <img src={n.image} alt="" loading="lazy" className="h-26 w-2/5 shrink-0 object-cover" />}
            <span className="min-w-0">
              {date(n.date)}
              <span className="type-display block text-lg leading-tight font-medium transition-colors group-hover:text-brand-strong">{n.title}</span>
              {n.excerpt && <span className="mt-1 line-clamp-2 text-sm leading-[1.55] text-muted-foreground">{n.excerpt}</span>}
            </span>
          </Link>
        ))}
        {more && <MoreLink href={more.href} className="mt-auto">{more.label}</MoreLink>}
      </div>
    </div>
  );
}
