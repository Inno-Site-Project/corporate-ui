"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useUiText } from "./locale";

/** Согласие на cookie в правом нижнем углу. Когда показать и куда записать ответ, решает сайт. */
export function CookieNotice({ title, text, onAccept, onDecline, className }: { title?: React.ReactNode; text?: React.ReactNode; onAccept: () => void; onDecline?: () => void; className?: string }) {
  const t = useUiText();
  const id = React.useId();
  const button = "cursor-pointer px-4 py-2 text-sm font-medium transition-colors";
  return (
    <section aria-labelledby={id} className={cn("fixed right-4 bottom-4 z-40 w-[min(448px,calc(100vw-2rem))] border border-border bg-background p-5 text-foreground shadow-2xl", className)}>
      <h2 id={id} className="text-base font-semibold">{title ?? t.cookieTitle}</h2>
      <div className="mt-2 text-sm leading-relaxed text-muted-foreground">{text ?? t.cookieText}</div>
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" onClick={onAccept} className={cn(button, "bg-brand text-brand-foreground hover:bg-brand-hover")}>{t.accept}</button>
        {onDecline && <button type="button" onClick={onDecline} className={cn(button, "bg-surface hover:bg-surface-2")}>{t.decline}</button>}
      </div>
    </section>
  );
}
