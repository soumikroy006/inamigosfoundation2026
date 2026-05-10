import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import { X, Copy, CheckCircle2 } from "lucide-react";
import qr from "@/assets/donate-qr.jpeg";
import { NGO } from "@/lib/ngo";

type Ctx = { open: () => void; close: () => void; isOpen: boolean };
const DonateCtx = createContext<Ctx | null>(null);

export function DonateProvider({ children }: { children: ReactNode }) {
  const [isOpen, setOpen] = useState(false);
  const open = useCallback(() => setOpen(true), []);
  const close = useCallback(() => setOpen(false), []);
  return (
    <DonateCtx.Provider value={{ open, close, isOpen }}>
      {children}
      <DonateModal isOpen={isOpen} onClose={close} />
    </DonateCtx.Provider>
  );
}

export function useDonate() {
  const ctx = useContext(DonateCtx);
  if (!ctx) return { open: () => {}, close: () => {}, isOpen: false };
  return ctx;
}

function DonateModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [copied, setCopied] = useState<string | null>(null);
  if (!isOpen) return null;

  const copy = (label: string, value: string) => {
    navigator.clipboard?.writeText(value);
    setCopied(label);
    setTimeout(() => setCopied(null), 1600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in">
      <div className="absolute inset-0 bg-foreground/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-2xl overflow-hidden rounded-3xl bg-card shadow-warm animate-scale-in">
        <div className="bg-gradient-warm px-6 py-5 text-primary-foreground">
          <div className="flex items-start justify-between">
            <div>
              <p className="font-hand text-2xl">With your kindness…</p>
              <h2 className="font-display text-3xl font-bold">Donate to InAmigos</h2>
              <p className="mt-1 text-sm opacity-90">Every rupee fuels a smile, a meal, a future.</p>
            </div>
            <button onClick={onClose} aria-label="Close" className="rounded-full bg-white/20 p-2 hover:bg-white/30">
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="grid gap-6 p-6 md:grid-cols-2">
          <div className="flex flex-col items-center justify-center rounded-2xl bg-muted p-4">
            <div className="rounded-xl bg-white p-3 shadow-soft">
              <img src={qr} alt="Donate via UPI QR" className="h-56 w-56 object-contain" />
            </div>
            <p className="mt-3 text-center text-xs text-muted-foreground">Scan with PhonePe · GPay · Paytm</p>
            <div className="mt-2 flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
              UPI · {NGO.bank.upi}
            </div>
          </div>

          <div className="space-y-3 text-sm">
            <h3 className="font-display text-lg font-semibold">Bank Transfer</h3>
            {[
              { label: "Account Name", value: "INAMIGOS FOUNDATION" },
              { label: "Account No.", value: NGO.bank.ac },
              { label: "IFSC", value: NGO.bank.ifsc },
              { label: "UPI ID", value: NGO.bank.upi },
            ].map((row) => (
              <div key={row.label} className="flex items-center justify-between rounded-lg border border-border bg-background px-3 py-2">
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{row.label}</div>
                  <div className="font-mono font-semibold text-foreground">{row.value}</div>
                </div>
                <button onClick={() => copy(row.label, row.value)} className="rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-primary">
                  {copied === row.label ? <CheckCircle2 className="h-4 w-4 text-leaf" /> : <Copy className="h-4 w-4" />}
                </button>
              </div>
            ))}
            <p className="text-xs text-muted-foreground">
              80G & 12A certified — your donation is tax-exempt. For receipts, email <span className="text-primary">{NGO.email}</span>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
