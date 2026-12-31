"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Container } from "./layout";
import { useUiText } from "./locale";

export type HeroProps = {
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Обычно две кнопки Button arrow size="lg": встают рядом равной ширины */
  actions?: React.ReactNode;
  image?: string;
  imageAlt?: string;
  /** Оранжевый градиент в заголовке; по умолчанию включён */
  gradient?: boolean;
  tone?: "plain" | "surface" | "dark";
  className?: string;
};

/** Первый экран: заголовок слева сверху, описание и две широкие кнопки внизу, картинка справа. */
export function Hero({ title, description, actions, image, imageAlt = "", gradient = true, tone = "plain", className }: HeroProps) {
  const boxed = tone !== "plain";
  return (
    <Container>
      <div className={cn("grid overflow-hidden", image ? "gap-8 md:min-h-[592px] md:grid-cols-2 md:gap-0" : "py-6", boxed ? "bg-surface" : "py-10", tone === "dark" && "dark bg-background text-foreground", className)}>
        <div className={cn("flex min-w-0 flex-col justify-between gap-14", boxed ? "p-6 md:p-12" : "md:py-5")}>
          <h1 className={cn("type-display m-0 pb-[.1em] text-[30px] leading-[1.15] whitespace-pre-line md:text-4xl xl:text-5xl", gradient && "text-brand-gradient")}>{title}</h1>
          <div className="grid gap-6">
            {description && <div className="max-w-3xl text-lg leading-[1.3] md:text-xl xl:text-2xl">{description}</div>}
            {actions && <div className="grid gap-2 sm:grid-cols-2 [&>*]:w-full">{actions}</div>}
          </div>
        </div>
        {image && (
          <div className={cn("min-w-0", boxed ? "min-h-72" : "md:pl-12")}>
            <img src={image} alt={imageAlt} className={cn("block size-full object-cover", !boxed && "aspect-video md:aspect-13/9")} />
          </div>
        )}
      </div>
    </Container>
  );
}

/** Несколько первых экранов по очереди: 6 секунд, пауза при наведении и фокусе, листается пальцем. */
export function HeroSlider({ children, interval = 6000, className }: { children: React.ReactNode; interval?: number; className?: string }) {
  const t = useUiText();
  const track = React.useRef<HTMLDivElement>(null);
  const [now, setNow] = React.useState(0);
  const [paused, setPaused] = React.useState(false);
  const slides = React.Children.toArray(children);
  const go = (i: number) => {
    const el = track.current;
    if (!el) return;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: el.clientWidth * i, behavior: calm ? "auto" : "smooth" });
  };
  React.useEffect(() => {
    if (paused || slides.length < 2 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(() => go((now + 1) % slides.length), interval);
    return () => clearTimeout(id);
  }, [now, paused, slides.length, interval]);
  return (
    <div role="region" aria-roledescription="carousel" aria-label={t.slides} className={cn("relative", className)} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocusCapture={() => setPaused(true)} onBlurCapture={() => setPaused(false)}>
      <div ref={track} className="flex snap-x snap-mandatory overflow-x-auto scrollbar-none" onScroll={(e) => setNow(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}>
        {slides.map((s, i) => (
          <div key={i} role="group" aria-label={`${t.slide} ${i + 1}/${slides.length}`} inert={i !== now} className="w-full min-w-0 shrink-0 snap-start pb-8">{s}</div>
        ))}
      </div>
      {slides.length > 1 && (
        <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2">
          {slides.map((_, i) => (
            <button key={i} type="button" aria-label={`${t.slide} ${i + 1}`} aria-current={i === now || undefined} onClick={() => go(i)} className="group cursor-pointer px-1 py-2">
              <span className="block h-2 w-2 rounded-full bg-foreground/35 transition-all group-aria-current:w-6 group-aria-current:bg-foreground/75" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/** Витрина: фото на половину ширины, рядом текст и светлая плашка со ссылкой в углу. */
export function Showcase({ image, imageAlt = "", eyebrow, title, description, action, reverse, tone = "dark", className }: { image: string; imageAlt?: string; eyebrow?: React.ReactNode; title: React.ReactNode; description?: React.ReactNode; action?: React.ReactNode; reverse?: boolean; tone?: "dark" | "light"; className?: string }) {
  return (
    <div className={cn("flex flex-col overflow-hidden md:min-h-[528px]", reverse ? "md:flex-row-reverse" : "md:flex-row", tone === "dark" ? "dark bg-footer text-footer-foreground" : "bg-surface text-foreground", className)}>
      <div className="relative aspect-video md:aspect-auto md:w-1/2"><img src={image} alt={imageAlt} loading="lazy" className="absolute inset-0 size-full object-cover" /></div>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="grid gap-2 p-5 md:p-10">
          {eyebrow && <p className="text-[19px] font-medium text-brand">{eyebrow}</p>}
          <h2 className="type-display text-[clamp(28px,3.2vw,44px)] leading-[1.15] whitespace-pre-line">{title}</h2>
          {description && <div className="mt-4 text-[clamp(16px,1.5vw,20px)] leading-[1.5] opacity-70">{description}</div>}
        </div>
        {action && <div className="mt-auto ml-auto [&>*]:flex [&>*]:h-32 [&>*]:w-72 [&>*]:max-w-full [&>*]:items-end [&>*]:justify-end [&>*]:gap-2 [&>*]:bg-current/9 [&>*]:px-6 [&>*]:py-4 [&>*]:text-xl [&>*]:transition-colors [&>*:hover]:bg-current/17">{action}</div>}
      </div>
    </div>
  );
}
