"use client";

import * as React from "react";
import { ArrowRight, Plus, Star } from "lucide-react";
import { cn } from "../lib/utils";
import { Link } from "./link";
import { useUiText } from "./locale";
import { Dialog, DialogBody, DialogContent, DialogHeader } from "./overlay";
import { Avatar } from "./badge";

const panel = "relative bg-surface text-foreground";

/** Серая плашка без рамки. Со ссылкой темнеет при наведении. */
export function Panel({ href, className, children, ...props }: React.HTMLAttributes<HTMLElement> & { href?: string }) {
  if (href) return <Link data-panel="" href={href} className={cn(panel, "block p-6 transition-opacity hover:opacity-90", className)} {...props}>{children}</Link>;
  return <div data-panel="" className={cn(panel, "p-6", className)} {...props}>{children}</div>;
}

/** Карточка: картинка сверху, заголовок и подпись. */
export function Card({ image, imageAlt = "", title, description, href, className, children }: { image?: string; imageAlt?: string; title: React.ReactNode; description?: React.ReactNode; href?: string; className?: string; children?: React.ReactNode }) {
  return (
    <Panel href={href} className={cn("flex flex-col p-0", className)}>
      {image && <img src={image} alt={imageAlt} className="block aspect-video w-full object-cover" loading="lazy" />}
      <div className="grid flex-1 content-start gap-2 p-6">
        <h3 className="type-display text-xl leading-tight font-medium">{title}</h3>
        {description && <p className="leading-[1.6] text-muted-foreground">{description}</p>}
        {children}
      </div>
    </Panel>
  );
}

/**
 * Возможность: при наведении лицо карточки уходит вверх и появляется текст.
 * Если передать details, внизу появится «+», и карточка откроет окно с подробностями.
 */
export function FeatureCard({ icon, title, text, details, className }: { icon?: React.ReactNode; title: string; text?: React.ReactNode; details?: React.ReactNode; className?: string }) {
  const t = useUiText();
  const [open, setOpen] = React.useState(false);
  const face = "transition duration-300 ease-out [grid-area:1/1]";
  return (
    <div data-panel="" className={cn(panel, "group p-6", details && "pb-[68px]", className)}>
      <div className="grid gap-4 [@media(hover:none)]:gap-3">
        <div className={cn("grid content-start gap-4", text && cn(face, "[@media(hover:hover)]:group-focus-within:-translate-y-4 [@media(hover:hover)]:group-focus-within:opacity-0 [@media(hover:hover)]:group-hover:-translate-y-4 [@media(hover:hover)]:group-hover:opacity-0 [@media(hover:none)]:[grid-area:auto]"))}>
          {icon && <span className="grid size-[60px] place-items-center text-brand [&>img]:size-full [&>img]:object-contain [&>svg]:size-12 [&>svg]:stroke-[1.25]">{icon}</span>}
          <h3 className="type-display text-2xl leading-tight font-medium">{title}</h3>
        </div>
        {text && (
          <div className={cn("leading-[1.6]", face, "[@media(hover:hover)]:translate-y-4 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-focus-within:translate-y-0 [@media(hover:hover)]:group-focus-within:opacity-100 [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:none)]:text-muted-foreground [@media(hover:none)]:[grid-area:auto]")}>{text}</div>
        )}
      </div>
      {details && (
        <>
          <span aria-hidden className="absolute right-5 bottom-5 grid size-10 place-items-center rounded-full bg-foreground text-background"><Plus className="size-5" /></span>
          <button type="button" aria-label={`${title}: ${t.more}`} onClick={() => setOpen(true)} className="absolute inset-0 cursor-pointer hover:bg-current/5" />
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent>
              <DialogHeader title={title} />
              <DialogBody>{details}</DialogBody>
            </DialogContent>
          </Dialog>
        </>
      )}
    </div>
  );
}

/** Число, которое досчитывает до значения, когда попадает на экран: 1500 мс, один раз. «24/7» и «ISO 9001» не считает. */
export function CountUp({ value }: { value: string }) {
  const ref = React.useRef<HTMLSpanElement>(null);
  React.useEffect(() => {
    const el = ref.current;
    const m = /^(\D*)(\d[\d\s]*)([^\d/]*)$/.exec(value);
    if (!el || !m || /[a-zа-яё]\s*$/i.test(m[1]) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const [, before, digits, after] = m;
    const space = /\d\s\d/.test(digits);
    const total = Number(digits.replace(/\s/g, ""));
    const tail = /\s$/.test(digits) ? " " : "";
    let frame = 0;
    const seen = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        seen.disconnect();
        const start = performance.now();
        const step = (now: number) => {
          const k = Math.min(1, (now - start) / 1500);
          const n = Math.round(total * (1 - (1 - k) ** 3));
          el.textContent = k === 1 ? value : before + (space ? n.toLocaleString("ru-RU") : n) + tail + after;
          if (k < 1) frame = requestAnimationFrame(step);
        };
        frame = requestAnimationFrame(step);
      },
      { threshold: 0.3 },
    );
    seen.observe(el);
    return () => {
      seen.disconnect();
      cancelAnimationFrame(frame);
      el.textContent = value;
    };
  }, [value]);
  return <span ref={ref} className="tabular-nums">{value}</span>;
}

/** Цифра о компании с иконкой в белом квадрате. */
export function Stat({ icon, value, label, className }: { icon?: React.ReactNode; value: string; label: React.ReactNode; className?: string }) {
  return (
    <div data-panel="" className={cn(panel, "flex items-center gap-5 p-5", className)}>
      {icon && <span className="grid size-20 shrink-0 place-items-center bg-background text-brand min-[481px]:size-32 [&>img]:size-3/5 [&>img]:object-contain [&>svg]:size-3/5 [&>svg]:stroke-[1.25]">{icon}</span>}
      <div className="min-w-0">
        <p className="mb-1.5 text-[clamp(20px,2vw,24px)] leading-tight font-medium"><CountUp value={value} /></p>
        <p className="leading-normal text-muted-foreground">{label}</p>
      </div>
    </div>
  );
}

/** Карточки «Рекомендуем»: стоят вплотную с общей рамкой. Кладите LinkCard внутрь LinkCards. */
export function LinkCards({ columns = 4, className, ...props }: React.ComponentProps<"div"> & { columns?: 2 | 3 | 4 }) {
  return <div className={cn("grid pr-px pb-px", { 2: "md:grid-cols-2", 3: "md:grid-cols-2 lg:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" }[columns], className)} {...props} />;
}
export function LinkCard({ href, image, imageAlt = "", label, title, className }: { href: string; image?: string; imageAlt?: string; label?: React.ReactNode; title: React.ReactNode; className?: string }) {
  return (
    <Link href={href} className={cn("group -mr-px -mb-px flex gap-3 border border-border p-5 transition-colors hover:bg-current/5", className)}>
      <span className="flex min-h-28 min-w-0 flex-1 flex-col">
        {label && <span className="mb-1.5 text-[13px] text-muted-foreground">{label}</span>}
        <span className="mb-4 text-lg leading-tight font-medium">{title}</span>
        <ArrowRight aria-hidden className="mt-auto size-6 text-brand transition-transform group-hover:translate-x-1" strokeWidth={1.5} />
      </span>
      {image && <img src={image} alt={imageAlt} loading="lazy" className="aspect-square w-2/5 max-w-38 shrink-0 self-start object-cover" />}
    </Link>
  );
}

export function PartnerLogo({ name, image, href, className }: { name: string; image?: string; href?: string; className?: string }) {
  const cls = cn("flex aspect-3/2 items-center justify-center border border-border bg-surface p-6 text-center text-sm text-muted-foreground transition-opacity", href && "hover:opacity-80", className);
  const inner = image ? <img src={image} alt={name} loading="lazy" className="size-full min-h-0 object-contain" /> : name;
  return href ? <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>{inner}</a> : <div className={cls}>{inner}</div>;
}

export function PersonCard({ name, role, photo, className }: { name: string; role?: React.ReactNode; photo?: string; className?: string }) {
  return (
    <figure className={cn("m-0 grid content-start gap-4", className)}>
      <span className="grid aspect-3/4 place-items-center overflow-hidden bg-surface">
        {photo ? <img src={photo} alt={name} loading="lazy" className="size-full min-h-0 object-cover" /> : <Avatar name={name} size={96} />}
      </span>
      <figcaption>
        <p className="text-xl leading-tight font-medium">{name}</p>
        {role && <p className="mt-1 text-[15px] text-muted-foreground">{role}</p>}
      </figcaption>
    </figure>
  );
}

export function QuoteCard({ name, role, photo, rating, className, children }: { name: string; role?: React.ReactNode; photo?: string; rating?: number; className?: string; children: React.ReactNode }) {
  const t = useUiText();
  return (
    <figure data-panel="" className={cn(panel, "m-0 flex flex-col gap-4 p-6", className)}>
      {rating != null && (
        <span role="img" aria-label={`${t.rating}: ${rating}/5`} className="flex gap-1 text-brand">
          {[1, 2, 3, 4, 5].map((n) => <Star key={n} aria-hidden className={cn("size-5", n <= rating ? "fill-current" : "opacity-35")} strokeWidth={1.5} />)}
        </span>
      )}
      <blockquote className="m-0 flex-1 leading-[1.6]">{children}</blockquote>
      <figcaption className="flex items-center gap-3 border-t border-border pt-4">
        <Avatar name={name} src={photo} />
        <span>
          <span className="block font-medium">{name}</span>
          {role && <span className="block text-[15px] text-muted-foreground">{role}</span>}
        </span>
      </figcaption>
    </figure>
  );
}
