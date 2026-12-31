"use client";

import * as React from "react";
import { AlertTriangle, CheckCircle2, Info, X, XCircle } from "lucide-react";
import { cn } from "../lib/utils";
import { useUiText } from "./locale";

type ToastTone = "success" | "error" | "info" | "warning";
export type ToastInput = { title: string; description?: string; tone?: ToastTone };
type Item = ToastInput & { id: number; tone: ToastTone };

const Ctx = React.createContext<(t: ToastInput) => void>(() => {});
const looks = { success: [CheckCircle2, "text-success"], error: [XCircle, "text-danger"], info: [Info, "text-info"], warning: [AlertTriangle, "text-warning"] } as const;

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const t = useUiText();
  const [items, setItems] = React.useState<Item[]>([]);
  const next = React.useRef(0);
  const drop = React.useCallback((id: number) => setItems((s) => s.filter((x) => x.id !== id)), []);
  const push = React.useCallback(
    (toast: ToastInput) => {
      const id = ++next.current;
      setItems((s) => [...s.slice(-3), { tone: "success", ...toast, id }]);
      setTimeout(() => drop(id), 4500);
    },
    [drop],
  );
  return (
    <Ctx.Provider value={push}>
      {children}
      <div role="status" aria-live="polite" className="pointer-events-none fixed right-4 bottom-4 z-[100] flex w-90 max-w-[calc(100%-2rem)] flex-col gap-2">
        {items.map((x) => {
          const [Icon, color] = looks[x.tone];
          return (
            <div key={x.id} className="pointer-events-auto flex items-start gap-3 border border-border bg-popover p-4 text-foreground shadow-xl animate-in fade-in-0 slide-in-from-bottom-2">
              <Icon aria-hidden className={cn("mt-0.5 size-5 shrink-0", color)} />
              <div className="min-w-0 flex-1">
                <p className="font-medium">{x.title}</p>
                {x.description && <p className="mt-0.5 text-sm text-muted-foreground">{x.description}</p>}
              </div>
              <button type="button" aria-label={t.close} onClick={() => drop(x.id)} className="cursor-pointer text-muted-foreground hover:text-foreground"><X aria-hidden className="size-5" /></button>
            </div>
          );
        })}
      </div>
    </Ctx.Provider>
  );
}

export const useToast = () => React.useContext(Ctx);
