"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Link } from "./link";

export type FooterColumn = { title: string; links: { label: string; href: string }[] };

/** Тёмный подвал: слева логотип, слоган и контакты, справа колонки ссылок, внизу строка с правами. */
export function Footer({ logo, slogan, contacts = [], columns = [], note, links = [], className }: { logo?: React.ReactNode; slogan?: React.ReactNode; contacts?: { icon?: React.ReactNode; label: React.ReactNode; href?: string }[]; columns?: FooterColumn[]; note?: React.ReactNode; links?: { label: string; href: string }[]; className?: string }) {
  const a = "transition-colors hover:text-brand";
  return (
    <footer className={cn("dark bg-footer text-footer-foreground", className)}>
      <div className="page-gutter">
        <div className="mx-auto flex max-w-[1584px] flex-col gap-12 py-12 lg:flex-row lg:gap-20 lg:py-18">
          <div className="grid shrink-0 content-start gap-8 lg:w-[432px]">
            {logo && <div className="text-2xl font-semibold [&_img]:h-11 [&_img]:w-auto [&_svg]:h-11 [&_svg]:w-auto">{logo}</div>}
            {slogan && <p className="text-xl leading-[1.3] font-medium whitespace-pre-line text-brand">{slogan}</p>}
            {contacts.length > 0 && (
              <ul className="m-0 grid list-none gap-3 p-0">
                {contacts.map((c, i) => (
                  <li key={i} className="flex min-w-0 items-center gap-4 text-xl font-semibold wrap-anywhere sm:text-2xl [&_svg]:size-6 [&_svg]:shrink-0">
                    {c.icon}{c.href ? <a href={c.href} className={a}>{c.label}</a> : <span className="text-base font-normal">{c.label}</span>}
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="grid flex-1 grid-cols-[repeat(auto-fit,minmax(min(176px,100%),1fr))] gap-x-12 gap-y-10">
            {columns.map((c) => (
              <div key={c.title}>
                <p className="mb-5 text-2xl leading-tight font-semibold">{c.title}</p>
                <ul className="m-0 list-none p-0">{c.links.map((l) => <li key={l.href}><Link href={l.href} className={cn(a, "block py-1 text-lg opacity-90")}>{l.label}</Link></li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </div>
      {(note || links.length > 0) && (
        <div className="border-t border-white/12 page-gutter">
          <div className="mx-auto flex max-w-[1584px] flex-wrap items-center justify-between gap-x-8 gap-y-3 py-6 text-sm text-white/75">
            <span>{note}</span>
            <span className="flex flex-wrap gap-x-7 gap-y-2">{links.map((l) => <Link key={l.href} href={l.href} className="hover:text-white">{l.label}</Link>)}</span>
          </div>
        </div>
      )}
    </footer>
  );
}
