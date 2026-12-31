import * as React from "react";
import { cn } from "../lib/utils";
import { MoreLink } from "./navigation";

/** Полоса содержимого до 1584px с полями страницы. */
export function Container({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div className="page-gutter">
      <div className={cn("mx-auto w-full max-w-[1584px]", className)} {...props} />
    </div>
  );
}

const tones = {
  plain: "",
  surface: "bg-surface [&_[data-panel]]:bg-background",
  brand: "bg-brand text-brand-foreground",
  dark: "dark bg-background text-foreground",
};
export type SectionTone = keyof typeof tones;

/** Раздел страницы: сверху и снизу 32, 48 или 70px по ширине экрана. */
export function Section({ tone = "plain", className, children, ...props }: React.ComponentProps<"section"> & { tone?: SectionTone }) {
  return (
    <section className={cn("py-8 min-[720px]:py-12 xl:py-[70px]", tones[tone], className)} {...props}>
      <Container>{children}</Container>
    </section>
  );
}

const headings = {
  1: "text-[clamp(28px,3.5vw,46px)] leading-[1.2]",
  2: "text-[clamp(28px,3.5vw,46px)] leading-[1.2]",
  3: "text-2xl leading-tight",
  4: "text-xl leading-tight",
};
export function Heading({ level = 2, as, className, ...props }: React.ComponentProps<"h2"> & { level?: 1 | 2 | 3 | 4; as?: React.ElementType }) {
  const Tag = as ?? (`h${level}` as "h2");
  return <Tag className={cn("type-display m-0 text-balance", headings[level], className)} {...props} />;
}

export function Text({ muted, className, ...props }: React.ComponentProps<"p"> & { muted?: boolean }) {
  return <p className={cn("m-0 text-base leading-[1.6]", muted && "text-muted-foreground", className)} {...props} />;
}

/** Заголовок раздела со ссылкой «Все» справа. */
export function SectionHeader({ title, description, link, level = 2, className }: { title: React.ReactNode; description?: React.ReactNode; link?: { label: React.ReactNode; href: string }; level?: 1 | 2; className?: string }) {
  return (
    <header className={cn("mb-8 flex items-end justify-between gap-4", className)}>
      <div className="grid gap-3">
        <Heading level={level}>{title}</Heading>
        {description && <Text muted className="max-w-3xl text-lg">{description}</Text>}
      </div>
      {link && <MoreLink href={link.href}>{link.label}</MoreLink>}
    </header>
  );
}

const cols = { 2: "md:grid-cols-2", 3: "md:grid-cols-2 lg:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4", 6: "grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6" };
/** Сетка карточек; на телефоне одна колонка. */
export function Grid({ columns = 3, className, ...props }: React.ComponentProps<"div"> & { columns?: 2 | 3 | 4 | 6 }) {
  return <div className={cn("grid gap-4", cols[columns], className)} {...props} />;
}
