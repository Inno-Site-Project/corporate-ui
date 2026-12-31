"use client";

import * as React from "react";
import { ArrowRight, ChevronDown, Globe, Menu, Monitor, Moon, Sun, X } from "lucide-react";
import { Dialog as D, NavigationMenu as N } from "radix-ui";
import { cn } from "../lib/utils";
import { Link } from "./link";
import { useUiText } from "./locale";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./menu";
import { Sheet, SheetContent, SheetHeader, SheetTrigger } from "./overlay";

export type NavItem = { label: string; href?: string; description?: string; children?: { label: string; href: string; description?: string }[] };

const item = "flex h-full cursor-pointer items-center gap-3 px-4 whitespace-nowrap transition-colors hover:bg-foreground/6 hover:text-foreground";

/** Квадрат 48px в шапке: тема, язык, поиск. */
export function HeaderButton({ className, ...props }: React.ComponentProps<"button">) {
  return <button type="button" className={cn("grid h-full min-h-12 min-w-12 cursor-pointer place-items-center transition-colors hover:bg-foreground/6 hover:text-foreground [&_svg]:size-5", className)} {...props} />;
}

/** Оранжевая кнопка на всю высоту шапки. */
export function HeaderAction({ className, ...props }: React.ComponentProps<typeof Link>) {
  return <Link className={cn("hidden items-center bg-brand px-4 whitespace-nowrap text-brand-foreground transition-colors hover:bg-brand-hover sm:flex", className)} {...props} />;
}

/**
 * Шапка 48px: логотип, меню с раскрытием на всю ширину, справа кнопки и действие.
 * Остаётся сверху при прокрутке, если задан sticky. На телефоне меню уходит под кнопку слева.
 */
export function Header({ logo, homeHref = "/", nav = [], tools, action, sticky = true, className }: { logo: React.ReactNode; homeHref?: string; nav?: NavItem[]; tools?: React.ReactNode; action?: { label: React.ReactNode; href: string }; sticky?: boolean; className?: string }) {
  const t = useUiText();
  const [open, setOpen] = React.useState(false);
  const close = () => setOpen(false);
  return (
    <header className={cn("relative z-30 border-b border-border text-foreground/72 page-gutter", sticky && "sticky top-0", className)}>
      <div aria-hidden className="absolute inset-0 -z-10 bg-background/78 backdrop-blur-lg" />
      <div className="mx-auto flex h-12 max-w-[1584px] items-stretch">
        {nav.length > 0 && (
          <D.Root open={open} onOpenChange={setOpen}>
            <D.Trigger asChild>
              <HeaderButton aria-label={t.menu} className="lg:hidden">{open ? <X aria-hidden /> : <Menu aria-hidden />}</HeaderButton>
            </D.Trigger>
            <D.Portal>
              <D.Content aria-describedby={undefined} className="fixed inset-0 z-50 overflow-y-auto bg-background text-foreground outline-none data-[state=open]:animate-in data-[state=open]:fade-in-0 lg:hidden">
                <div className="flex h-12 items-stretch border-b border-border page-gutter">
                  <D.Close asChild><HeaderButton aria-label={t.close}><X aria-hidden /></HeaderButton></D.Close>
                  <D.Title className="flex items-center text-lg font-medium">{t.menu}</D.Title>
                </div>
                <nav>
                  {nav.map((n, i) =>
                    n.children?.length ? (
                      <details key={i} className="group border-b border-border">
                        <summary className="flex cursor-pointer list-none items-center justify-between px-5 py-3.5 [&::-webkit-details-marker]:hidden">{n.label}<ChevronDown aria-hidden className="size-5 transition-transform group-open:rotate-180" /></summary>
                        <div className="bg-foreground/4">
                          {n.children.map((c) => <Link key={c.href} href={c.href} onClick={close} className="block border-t border-border py-3.5 pr-5 pl-9">{c.label}</Link>)}
                        </div>
                      </details>
                    ) : (
                      <Link key={i} href={n.href ?? "/"} onClick={close} className="block border-b border-border px-5 py-3.5">{n.label}</Link>
                    ),
                  )}
                </nav>
                {action && <Link href={action.href} onClick={close} className="m-5 flex items-center justify-between bg-brand px-5 py-3.5 text-brand-foreground">{action.label}<ArrowRight aria-hidden className="size-6" strokeWidth={1.5} /></Link>}
              </D.Content>
            </D.Portal>
          </D.Root>
        )}
        <Link href={homeHref} className="flex min-w-0 items-center overflow-hidden pr-6 text-lg font-medium whitespace-nowrap text-foreground [&_img]:h-[22px] [&_img]:w-auto [&_svg]:h-[22px] [&_svg]:w-auto">{logo}</Link>
        <N.Root delayDuration={100} className="hidden min-w-0 flex-1 lg:flex">
          <N.List className="m-0 flex h-full list-none p-0">
            {nav.map((n, i) => (
              <N.Item key={i} className="flex">
                {n.children?.length ? (
                  <>
                    <N.Trigger className={cn(item, "group data-[state=open]:bg-foreground/6 data-[state=open]:text-foreground data-[state=open]:outline data-[state=open]:outline-brand")}>
                      {n.label}<ChevronDown aria-hidden className="size-4 transition-transform duration-150 group-data-[state=open]:rotate-180" />
                    </N.Trigger>
                    <N.Content className="mx-auto grid max-w-[1584px] grid-cols-[320px_1fr]">
                      <p className="border-r border-border px-4 py-5 text-2xl leading-[1.33] font-medium">
                        {n.label}
                        {n.description && <span className="mt-4 block text-sm font-normal text-muted-foreground">{n.description}</span>}
                      </p>
                      <ul className="grid list-none grid-cols-3 content-start py-6 pl-4">
                        {n.children.map((c) => (
                          <li key={c.href}>
                            <N.Link asChild><Link href={c.href} className="block px-4 py-3 text-lg leading-[1.55] hover:bg-foreground/6">{c.label}{c.description && <span className="block text-sm leading-[1.43] text-muted-foreground">{c.description}</span>}</Link></N.Link>
                          </li>
                        ))}
                      </ul>
                    </N.Content>
                  </>
                ) : (
                  <N.Link asChild><Link href={n.href ?? "/"} className={item}>{n.label}</Link></N.Link>
                )}
              </N.Item>
            ))}
          </N.List>
          <N.Viewport className="absolute inset-x-0 top-full mt-px max-h-[calc(100vh-3rem)] overflow-y-auto bg-background text-foreground shadow-[0_0_0_200vmax_rgb(0_0_0/.7)] [clip-path:inset(0_-100vmax_-200vmax)] page-gutter data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        </N.Root>
        <div className="ml-auto flex items-stretch">
          {tools}
          {action && <HeaderAction href={action.href}>{action.label}</HeaderAction>}
        </div>
      </div>
    </header>
  );
}

export type ThemeChoice = "light" | "dark" | "system";
/** Светлая, тёмная или как в системе. Сам выбор хранит сайт. */
export function ThemeMenu({ value, onChange }: { value: ThemeChoice; onChange: (v: ThemeChoice) => void }) {
  const t = useUiText();
  const all = [["light", Sun, t.light], ["dark", Moon, t.dark], ["system", Monitor, t.system]] as const;
  const Now = all.find(([v]) => v === value)?.[1] ?? Sun;
  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild><HeaderButton aria-label={t.theme}><Now aria-hidden /></HeaderButton></DropdownMenuTrigger>
      <DropdownMenuContent>
        {all.map(([v, Icon, label]) => <DropdownMenuItem key={v} active={v === value} onSelect={() => onChange(v)}><Icon aria-hidden />{label}</DropdownMenuItem>)}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/** Выбор языка в панели справа. */
export function LanguagePanel({ languages, value }: { languages: { code: string; label: string; href: string }[]; value: string }) {
  const t = useUiText();
  return (
    <Sheet>
      <SheetTrigger asChild><HeaderButton aria-label={t.language}><Globe aria-hidden /></HeaderButton></SheetTrigger>
      <SheetContent>
        <SheetHeader eyebrow={<><Globe aria-hidden />{t.language}</>} title={t.chooseLanguage} />
        <nav className="grid gap-1 px-4 py-8">
          {languages.map((l) => (
            <Link key={l.code} href={l.href} hrefLang={l.code} aria-current={l.code === value ? "true" : undefined} className="flex items-center justify-between gap-4 border-2 border-transparent bg-surface px-4.5 py-4 transition-colors hover:border-brand aria-current:border-brand">
              {l.label}<ArrowRight aria-hidden className="size-5" strokeWidth={1.5} />
            </Link>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  );
}
