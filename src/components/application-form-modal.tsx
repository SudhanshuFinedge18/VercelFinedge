import { useEffect, useMemo, useRef, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RefreshCw, Upload, ArrowRight } from "lucide-react";
import { CountryCodeSelect, isPhoneValid, maxDigitsFor } from "@/components/country-code-select";

interface ApplicationFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  role: string;
}

function generateCaptcha() {
  return Math.random().toString(36).slice(2, 8);
}

export function ApplicationFormModal({ open, onOpenChange, role }: ApplicationFormModalProps) {
  const [captcha, setCaptcha] = useState(() => generateCaptcha());
  const [form, setForm] = useState({ name: "", email: "", mobile: "", captchaInput: "" });
  const [countryCode, setCountryCode] = useState("+91");
  const [fileName, setFileName] = useState<string>("");
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setCaptcha(generateCaptcha());
      setForm({ name: "", email: "", mobile: "", captchaInput: "" });
      setCountryCode("+91");
      setFileName("");
    }
  }, [open]);

  const mobileDigits = form.mobile.replace(/\D/g, "");
  const canSubmit = useMemo(
    () =>
      form.name.trim() &&
      form.email.trim() &&
      isPhoneValid(countryCode, mobileDigits) &&
      form.captchaInput.trim().toLowerCase() === captcha.toLowerCase(),
    [form, countryCode, mobileDigits, captcha]
  );

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSubmit) return;
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg overflow-hidden rounded-3xl border-border-strong bg-background p-0 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.25)]">
        <div className="relative">
          <div
            aria-hidden
            className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-primary/10 via-primary/5 to-transparent"
          />
          <div className="relative px-7 pt-7 sm:px-9 sm:pt-9">
            <DialogHeader>
              <DialogTitle className="text-center text-2xl font-semibold tracking-tight sm:text-[1.75rem]">
                Application Form
              </DialogTitle>
              <p className="mt-1 text-center text-sm text-muted-foreground">
                We&apos;d love to hear from you. Fill in your details below.
              </p>
            </DialogHeader>
          </div>

          <form onSubmit={handleSubmit} className="relative space-y-4 px-7 pb-8 pt-6 sm:px-9 sm:pb-10">
            <div>
              <Label htmlFor="role" className="sr-only">Role</Label>
              <div
                id="role"
                className="flex h-12 items-center rounded-xl border border-border-strong bg-surface-2/60 px-3 text-sm font-medium text-foreground"
              >
                {role}
              </div>
            </div>

            <div>
              <Label htmlFor="name" className="sr-only">Name</Label>
              <Input
                id="name"
                placeholder="Name"
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                className="h-12 rounded-xl border-border-strong bg-background"
                required
              />
            </div>

            <div>
              <Label htmlFor="email" className="sr-only">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="Email"
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                className="h-12 rounded-xl border-border-strong bg-background"
                required
              />
            </div>

            <div>
              <Label htmlFor="mobile" className="sr-only">Mobile Number</Label>
              <div className="flex h-12 overflow-hidden rounded-xl border border-border-strong bg-background focus-within:border-ring">
                <div className="flex shrink-0 items-center border-r border-border bg-surface-2/60">
                  <CountryCodeSelect
                    value={countryCode}
                    onChange={(dial) => {
                      setCountryCode(dial);
                      setForm((f) => ({ ...f, mobile: "" }));
                    }}
                  />
                </div>
                <input
                  id="mobile"
                  type="tel"
                  inputMode="tel"
                  placeholder={countryCode === "+91" ? "10-digit mobile" : "Mobile number"}
                  value={form.mobile}
                  onChange={(e) =>
                    setForm((f) => ({
                      ...f,
                      mobile: e.target.value.replace(/\D/g, "").slice(0, maxDigitsFor(countryCode)),
                    }))
                  }
                  className="flex-1 bg-transparent px-4 text-sm text-foreground outline-none"
                  required
                />
              </div>
            </div>

            <div>
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="flex h-12 w-full items-center gap-3 rounded-xl border border-dashed border-border-strong bg-surface-2/40 px-4 text-left text-sm transition-colors hover:bg-surface-2"
              >
                <span className="inline-flex h-8 items-center justify-center rounded-lg bg-primary/10 px-3 text-xs font-semibold text-primary">
                  <Upload className="mr-1.5 h-3.5 w-3.5" />
                  Choose file
                </span>
                <span className="truncate text-muted-foreground">
                  {fileName || "Upload PDF file"}
                </span>
              </button>
              <input
                ref={fileRef}
                type="file"
                accept="application/pdf"
                className="hidden"
                onChange={(e) => setFileName(e.target.files?.[0]?.name ?? "")}
              />
            </div>

            <div className="flex items-center gap-3">
              <div className="relative flex h-12 items-center gap-2 overflow-hidden rounded-xl border border-border-strong bg-surface-2 px-4">
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 opacity-40"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(0deg,transparent,transparent 2px,hsl(var(--border)) 2px,hsl(var(--border)) 3px),repeating-linear-gradient(90deg,transparent,transparent 2px,hsl(var(--border)) 2px,hsl(var(--border)) 3px)",
                  }}
                />
                <span className="relative select-none font-mono text-base font-semibold tracking-[0.35em] text-foreground">
                  {captcha.split("").map((ch, i) => (
                    <span
                      key={i}
                      className="inline-block"
                      style={{
                        transform: `translateY(${i % 2 === 0 ? "-1px" : "1px"}) rotate(${i % 2 === 0 ? "-3deg" : "3deg"})`,
                      }}
                    >
                      {ch}
                    </span>
                  ))}
                </span>
                <button
                  type="button"
                  onClick={() => setCaptcha(generateCaptcha())}
                  className="relative rounded-md p-1 text-muted-foreground transition-colors hover:bg-background hover:text-foreground"
                  aria-label="Refresh captcha"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                </button>
              </div>
              <Input
                placeholder="Enter Captcha"
                value={form.captchaInput}
                onChange={(e) => setForm((f) => ({ ...f, captchaInput: e.target.value }))}
                className="h-12 flex-1 rounded-xl border-border-strong bg-background"
                required
              />
            </div>

            <div className="flex justify-center pt-2">
              <button
                type="submit"
                disabled={!canSubmit}
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-8 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Submit
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
