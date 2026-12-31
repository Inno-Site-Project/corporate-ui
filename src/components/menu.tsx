"use client";

import * as React from "react";
import { DropdownMenu as M, Popover as P, Tooltip as T } from "radix-ui";
import { cn } from "../lib/utils";

const drop = "z-50 border border-border bg-popover text-foreground shadow-xl duration-150 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0";

export const DropdownMenu = M.Root;
export const DropdownMenuTrigger = M.Trigger;
export function DropdownMenuContent({ className, align = "end", sideOffset = 0, ...props }: React.ComponentProps<typeof M.Content>) {
  return (
    <M.Portal>
      <M.Content align={align} sideOffset={sideOffset} className={cn(drop, "min-w-44 p-1", className)} {...props} />
    </M.Portal>
  );
}
export function DropdownMenuItem({ active, className, ...props }: React.ComponentProps<typeof M.Item> & { active?: boolean }) {
  return <M.Item className={cn("flex cursor-pointer items-center gap-3.5 px-3.5 py-2 text-base outline-none select-none data-[disabled]:opacity-50 data-[highlighted]:bg-foreground/7 [&_svg]:size-5", active && "text-brand-strong", className)} {...props} />;
}

export const Popover = P.Root;
export const PopoverTrigger = P.Trigger;
export function PopoverContent({ className, align = "end", sideOffset = 4, ...props }: React.ComponentProps<typeof P.Content>) {
  return (
    <P.Portal>
      <P.Content align={align} sideOffset={sideOffset} className={cn(drop, "w-80 p-5 outline-none", className)} {...props} />
    </P.Portal>
  );
}

/** Подсказка. Провайдер внутри, отдельно подключать не нужно. */
export function Tooltip({ content, side = "top", children }: { content: React.ReactNode; side?: "top" | "right" | "bottom" | "left"; children: React.ReactElement }) {
  return (
    <T.Provider delayDuration={200}>
      <T.Root>
        <T.Trigger asChild>{children}</T.Trigger>
        <T.Portal>
          <T.Content side={side} sideOffset={6} className="z-60 max-w-xs bg-ink px-3 py-1.5 text-sm text-ink-foreground animate-in fade-in-0">{content}</T.Content>
        </T.Portal>
      </T.Root>
    </T.Provider>
  );
}
