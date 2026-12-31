"use client";

import * as React from "react";
import { Accordion as A } from "radix-ui";
import { ChevronDown } from "lucide-react";
import { cn } from "../lib/utils";

/** Вопросы и ответы: линии сверху, снизу и между строк. */
export function Accordion({ className, ...props }: React.ComponentProps<typeof A.Root>) {
  return <A.Root className={cn("divide-y divide-border border-y border-border", className)} {...props} />;
}

export function AccordionItem({ title, children, className, ...props }: Omit<React.ComponentProps<typeof A.Item>, "title"> & { title: React.ReactNode }) {
  return (
    <A.Item className={className} {...props}>
      <A.Header className="m-0">
        <A.Trigger className="group flex w-full cursor-pointer items-center justify-between gap-6 px-2 py-6 text-start text-lg font-medium hover:text-brand-strong">
          {title}
          <ChevronDown aria-hidden className="size-5 shrink-0 transition-transform duration-150 group-data-[state=open]:rotate-180" />
        </A.Trigger>
      </A.Header>
      <A.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
        <div className="max-w-4xl px-2 pb-6 text-base leading-[1.6] text-muted-foreground">{children}</div>
      </A.Content>
    </A.Item>
  );
}
