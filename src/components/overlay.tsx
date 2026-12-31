"use client";

import * as React from "react";
import { Dialog as D } from "radix-ui";
import { X } from "lucide-react";
import { cn } from "../lib/utils";
import { useUiText } from "./locale";

export const Dialog = D.Root;
export const DialogTrigger = D.Trigger;
export const DialogClose = D.Close;

const veil = "fixed inset-0 z-50 bg-overlay backdrop-blur-sm duration-150 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0";

/** Окно: 640px, скругление 16, фон размыт. */
export function DialogContent({ className, children, ...props }: React.ComponentProps<typeof D.Content>) {
  const t = useUiText();
  return (
    <D.Portal>
      <D.Overlay className={veil} />
      <D.Content
        className={cn("fixed top-1/2 left-1/2 z-50 flex max-h-[90dvh] w-[min(640px,calc(100vw-2rem))] -translate-x-1/2 -translate-y-1/2 flex-col rounded-window bg-surface text-foreground shadow-2xl duration-150 outline-none data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95", className)}
        {...props}
      >
        {children}
        <D.Close aria-label={t.close} className="absolute top-5 right-5 grid size-9 cursor-pointer place-items-center rounded-full bg-foreground/5 transition-colors hover:bg-foreground/10">
          <X aria-hidden className="size-5" />
        </D.Close>
      </D.Content>
    </D.Portal>
  );
}

export function DialogHeader({ title, description }: { title: React.ReactNode; description?: React.ReactNode }) {
  return (
    <div className="grid gap-2 px-6 pt-8 pr-16 pb-4 sm:px-8 sm:pr-18">
      <D.Title className="type-display text-[clamp(20px,2vw,24px)] leading-tight font-semibold">{title}</D.Title>
      <D.Description className={description ? "text-muted-foreground" : "sr-only"}>{description ?? title}</D.Description>
    </div>
  );
}

export function DialogBody({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("min-h-0 flex-1 overflow-y-auto px-6 pb-6 leading-[1.6] sm:px-8", className)} {...props} />;
}

export function DialogFooter({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("flex flex-wrap justify-end gap-2 px-6 pb-6 sm:px-8", className)} {...props} />;
}

/** Боковая панель на всю высоту, как выбор языка на innomart.uz. */
export const Sheet = D.Root;
export const SheetTrigger = D.Trigger;
export const SheetClose = D.Close;

export function SheetContent({ side = "right", className, children, ...props }: React.ComponentProps<typeof D.Content> & { side?: "right" | "left" }) {
  const t = useUiText();
  return (
    <D.Portal>
      <D.Overlay className={veil} />
      <D.Content
        className={cn("fixed inset-y-0 z-50 flex w-[min(384px,100vw)] flex-col overflow-y-auto bg-background text-foreground shadow-2xl duration-200 outline-none data-[state=closed]:animate-out data-[state=open]:animate-in", side === "right" ? "right-0 data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right" : "left-0 data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left", className)}
        {...props}
      >
        {children}
        <D.Close aria-label={t.close} className="absolute top-6 right-6 cursor-pointer hover:text-brand-strong"><X aria-hidden className="size-6" /></D.Close>
      </D.Content>
    </D.Portal>
  );
}

export function SheetHeader({ title, eyebrow }: { title: React.ReactNode; eyebrow?: React.ReactNode }) {
  return (
    <div className="grid gap-2.5 border-b border-border p-6 pr-18">
      {eyebrow && <p className="flex items-center gap-2.5 [&_svg]:size-5 [&_svg]:text-brand">{eyebrow}</p>}
      <D.Title className="text-[22px] leading-[1.3] font-semibold">{title}</D.Title>
      <D.Description className="sr-only">{title}</D.Description>
    </div>
  );
}
