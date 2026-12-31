"use client";

import * as React from "react";
import { Checkbox as C, RadioGroup as R, Select as S, Switch as W } from "radix-ui";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "../lib/utils";
import { useUiText } from "./locale";

const field =
  "w-full min-w-0 rounded-field border border-input bg-background px-4 py-3 text-base leading-6 text-foreground transition-colors outline-none placeholder:text-zinc-400 focus:border-brand focus:ring-2 focus:ring-brand/20 focus-visible:outline-none disabled:opacity-60 aria-invalid:border-danger";

export function Input({ className, ...props }: React.ComponentProps<"input">) {
  return <input className={cn(field, className)} {...props} />;
}

export function Textarea({ className, rows = 4, ...props }: React.ComponentProps<"textarea">) {
  return <textarea rows={rows} className={cn(field, "resize-y", className)} {...props} />;
}

type FieldProps = { label: React.ReactNode; hint?: React.ReactNode; error?: React.ReactNode; optional?: boolean; className?: string; children: React.ReactElement<{ id?: string; "aria-describedby"?: string; "aria-invalid"?: boolean }> };
/** Подпись, поле и ошибка. Связывает их сам: id и описание ставить не нужно. */
export function Field({ label, hint, error, optional, className, children }: FieldProps) {
  const t = useUiText();
  const own = React.useId();
  const id = children.props.id ?? own;
  const note = error ?? hint;
  return (
    <div className={cn("grid content-start gap-2", className)}>
      <label htmlFor={id} className="text-[15px] font-medium">
        {label}
        {optional && <span className="ml-1.5 font-normal text-muted-foreground">({t.optional})</span>}
      </label>
      {React.cloneElement(children, { id, "aria-describedby": note ? `${id}-note` : undefined, "aria-invalid": error ? true : undefined })}
      {note && <p id={`${id}-note`} className={cn("text-sm", error ? "text-danger" : "text-muted-foreground")}>{note}</p>}
    </div>
  );
}

export type SelectOption = { value: string; label: React.ReactNode; disabled?: boolean };
export function Select({ options, placeholder, className, id, value, defaultValue, onValueChange, ...props }: { options: SelectOption[]; placeholder?: string; className?: string; id?: string; value?: string; defaultValue?: string; onValueChange?: (value: string) => void; name?: string; required?: boolean; disabled?: boolean; "aria-label"?: string; "aria-describedby"?: string; "aria-invalid"?: boolean }) {
  const t = useUiText();
  const { name, required, disabled, ...aria } = props;
  return (
    <S.Root value={value} defaultValue={defaultValue} onValueChange={onValueChange} name={name} required={required} disabled={disabled}>
      <S.Trigger id={id} {...aria} className={cn(field, "flex cursor-pointer items-center justify-between gap-3 text-start data-[placeholder]:text-muted-foreground", className)}>
        <span className="truncate"><S.Value placeholder={placeholder ?? t.choose} /></span>
        <S.Icon asChild><ChevronDown aria-hidden className="size-5 shrink-0" /></S.Icon>
      </S.Trigger>
      <S.Portal>
        <S.Content position="popper" sideOffset={4} className="z-50 max-h-(--radix-select-content-available-height) min-w-(--radix-select-trigger-width) overflow-hidden border border-border bg-popover p-1 text-foreground shadow-xl data-[state=open]:animate-in data-[state=open]:fade-in-0">
          <S.Viewport>
            {options.map((o) => (
              <S.Item key={o.value} value={o.value} disabled={o.disabled} className="flex cursor-pointer items-center justify-between gap-4 px-3.5 py-2 text-base outline-none select-none data-[disabled]:opacity-50 data-[highlighted]:bg-foreground/7">
                <S.ItemText>{o.label}</S.ItemText>
                <S.ItemIndicator><Check aria-hidden className="size-4 text-brand-strong" /></S.ItemIndicator>
              </S.Item>
            ))}
          </S.Viewport>
        </S.Content>
      </S.Portal>
    </S.Root>
  );
}

const row = "flex cursor-pointer items-start gap-3 text-base leading-6";

export function Checkbox({ children, className, ...props }: React.ComponentProps<typeof C.Root>) {
  return (
    <label className={cn(row, className)}>
      <C.Root className="mt-0.5 grid size-5 shrink-0 cursor-pointer place-items-center border border-foreground/40 bg-background text-brand-foreground data-[state=checked]:border-brand data-[state=checked]:bg-brand disabled:opacity-50" {...props}>
        <C.Indicator><Check aria-hidden className="size-4" strokeWidth={3} /></C.Indicator>
      </C.Root>
      {children && <span>{children}</span>}
    </label>
  );
}

export function RadioGroup({ className, ...props }: React.ComponentProps<typeof R.Root>) {
  return <R.Root className={cn("grid gap-3", className)} {...props} />;
}
export function Radio({ children, className, ...props }: React.ComponentProps<typeof R.Item>) {
  return (
    <label className={cn(row, className)}>
      <R.Item className="mt-0.5 grid size-5 shrink-0 cursor-pointer place-items-center rounded-full border border-foreground/40 bg-background data-[state=checked]:border-brand disabled:opacity-50" {...props}>
        <R.Indicator className="size-2.5 rounded-full bg-brand" />
      </R.Item>
      <span>{children}</span>
    </label>
  );
}

export function Switch({ children, className, ...props }: React.ComponentProps<typeof W.Root>) {
  return (
    <label className={cn(row, className)}>
      <W.Root className="mt-0.5 inline-flex h-5 w-9 shrink-0 cursor-pointer items-center bg-foreground/45 p-0.5 transition-colors data-[state=checked]:bg-brand disabled:opacity-50" {...props}>
        <W.Thumb className="block size-4 bg-white transition-transform data-[state=checked]:translate-x-4" />
      </W.Root>
      {children && <span>{children}</span>}
    </label>
  );
}

/** Плашка с формой: заголовок, поля и кнопка на всю ширину. */
export function FormCard({ title, description, className, children, ...props }: Omit<React.ComponentProps<"form">, "title"> & { title?: React.ReactNode; description?: React.ReactNode }) {
  return (
    <form data-panel="" className={cn("grid content-start gap-5 bg-surface p-6 md:p-8 [&>button[type=submit]]:w-full", className)} {...props}>
      {(title || description) && (
        <div className="grid gap-2">
          {title && <h3 className="type-display text-2xl leading-tight">{title}</h3>}
          {description && <p className="text-muted-foreground">{description}</p>}
        </div>
      )}
      {children}
    </form>
  );
}
