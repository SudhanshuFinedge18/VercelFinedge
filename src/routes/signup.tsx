import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ArrowRight, Check, Quote } from "lucide-react";
import { CountryCodeSelect, isPhoneValid, maxDigitsFor } from "@/components/country-code-select";
import { useGlobalText } from "@/lib/global-variables";
import {sendSignupOtp, createProspect} from "@/services/auth";
import radhikaGupta from "@/assets/radhika-gupta.png.asset.json";
import nileshShah from "@/assets/nilesh-shah.png.asset.json";
import avinashSatwalekar from "@/assets/avinash-satwalekar.png.asset.json";
import kalpenParekh from "@/assets/kalpen-parekh.png.asset.json";
import saurabhNanavati from "@/assets/saurabh-nanavati.png.asset.json";
import { Turnstile } from "@marsidev/react-turnstile";

export const Route = createFileRoute("/signup")({
  head: () => ({
    meta: [
      { title: "Sign up — FinEdge" },
      { name: "description", content: "Create your FinEdge account." },
      { property: "og:title", content: "Sign up — FinEdge" },
      { property: "og:description", content: "Create your FinEdge account." },
    ],
  }),
  component: SignupPage,
});

type Testimonial = {
  quote: string;
  name: string;
  role: string;
  avatar?: string;
};

// Placeholder industry testimonials — replace with final copy & images later.
const TESTIMONIALS: Testimonial[] = [
  {
    quote: "FinEdge's consistent growth speaks about their dedication and the trust they've earned from their clients.",
    name: "Radhika Gupta",
    role: "MD & CEO, Edelweiss AMC",
    avatar: radhikaGupta.url,
  },
  {
    quote: "FinEdge's unique 'Bionic' business model brilliantly blends human expertise with cutting-edge technology, enabling a more efficient, personalized approach to investing.",
    name: "Nilesh Shah",
    role: "President & MD, Kotak Mutual Fund",
    avatar: nileshShah.url,
  },
  {
    quote: "Their belief that 'Direction is more important than Speed' is highlighted by the fact that their team of Qualified Goal Planners provide unbiased recommendations to investors without sales or product targets.",
    name: "Avinash Satwalekar",
    role: "President, Franklin Templeton India",
    avatar: avinashSatwalekar.url,
  },
  {
    quote: "FinEdge has used technology to make investing accessible & simple for their investors at the same time personalising portfolios in scale via human touch and well defined processes.",
    name: "Kalpen Parekh",
    role: "MD & CEO, DSP Mutual Fund",
    avatar: kalpenParekh.url,
  },
  {
    quote: "FinEdge's 'Dreams into Action' investing platform and outstanding client centric approach is helping them to deliver superior investment experience to clients and helping them achieve their financial goals.",
    name: "Saurabh Nanavati",
    role: "CEO, Invesco Asset Management",
    avatar: saurabhNanavati.url,
  },
];

function SignupPage() {
  return (
    <div className="w-full bg-background text-foreground">
      <div className="relative flex min-h-[100dvh] w-full flex-col">
        <SiteHeader />

        {/* Gradient backdrop: blue, mint, lavender */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_85%_15%,#c8b6ff_0%,transparent_55%),radial-gradient(110%_75%_at_15%_85%,#b8e6d2_0%,transparent_55%),radial-gradient(120%_90%_at_50%_50%,#bcd4ff_0%,transparent_60%)]" />
          <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-white/30" />
        </div>

        <div className="flex flex-1 items-center px-4 sm:px-5 lg:px-6">
          <div className="relative mt-8 w-full overflow-hidden rounded-3xl border border-white/40 bg-white/15 p-6 shadow-[0_30px_80px_-30px_rgba(70,80,160,0.35)] backdrop-blur-2xl sm:p-10 lg:p-6">
            <div className="grid items-stretch gap-8 lg:grid-cols-2 lg:gap-12">
              {/* Left */}
              <div className="flex h-full flex-col justify-between gap-5">
                <div className="relative">
                  <h1 className="relative z-10 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
                    Invest with the
                    <br />
                    Bionic Advantage
                  </h1>
                  {/* Decorative gradient orb to the right of heading */}
                  <div
                    aria-hidden
                    className="pointer-events-none absolute -top-6 right-0 h-48 w-[55%] opacity-90 blur-2xl sm:h-56"
                    style={{
                      background:
                        "radial-gradient(60% 70% at 70% 40%, #c8b6ff 0%, transparent 70%), radial-gradient(55% 65% at 30% 60%, #9fd6c1 0%, transparent 70%), radial-gradient(70% 80% at 80% 80%, #9ec1ff 0%, transparent 75%)",
                    }}
                  />
                </div>

                <TestimonialCarousel items={TESTIMONIALS} />

                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">
                    Already have an account?{" "}
                    <Link to="/login" className="font-semibold text-foreground hover:underline">
                      Log in
                    </Link>
                  </p>
                </div>
              </div>

              {/* Right form card */}
              <div className="rounded-2xl border border-white/50 bg-white/25 p-6 shadow-sm backdrop-blur-xl sm:p-6">
                <SignupForm />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="h-8" />
      <SiteFooter compact />
    </div>
  );
}

function TestimonialCarousel({ items }: { items: Testimonial[] }) {
  const [active, setActive] = useState(0);
  const [prev, setPrev] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActive((i) => {
        setPrev(i);
        return (i + 1) % items.length;
      });
    }, 5000);
    return () => clearInterval(id);
  }, [items.length]);

  return (
    <div className="relative">
      <div className="relative overflow-hidden rounded-2xl border border-white/50 bg-white/40 p-6 backdrop-blur-xl sm:p-6">
        {/* Quote mark pulled to the card's left edge so it aligns with the heading's leading character */}
        <Quote className="-ml-1 h-7 w-7 text-foreground/30" aria-hidden />
        <div className="relative mt-3 h-[220px] overflow-hidden sm:h-[190px]">
          {items.map((t, i) => {
            const isActive = i === active;
            const wasPrev = i === prev && !isActive;
            let translate = "100%"; // incoming from right by default
            let opacity = 0;
            if (isActive) {
              translate = "0%";
              opacity = 1;
            } else if (wasPrev) {
              translate = "-100%"; // outgoing to the left
              opacity = 0;
            }
            return (
              <div
                key={i}
                aria-hidden={!isActive}
                className="absolute inset-0 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  transform: `translateX(${translate})`,
                  opacity,
                  pointerEvents: isActive ? "auto" : "none",
                }}
              >
                <p className="text-base font-medium leading-relaxed text-foreground sm:text-lg">
                  {t.quote}
                </p>
                <div className="mt-5 flex items-center gap-3">
                  <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full bg-foreground/10 ring-1 ring-white/60">
                    {t.avatar ? (
                      <img src={t.avatar} alt={t.name} className="h-full w-full object-cover" />
                    ) : null}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold leading-snug text-foreground">{t.name}</p>
                    <p className="text-xs leading-snug text-muted-foreground">{t.role}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>


      {/* progress bars */}
      <div className="mt-2 flex items-center gap-2">
        {items.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Show testimonial ${i + 1}`}
            onClick={() => setActive(i)}
            className="h-1 flex-1 overflow-hidden rounded-full bg-foreground/10"
          >
            <span
              className="block h-full rounded-full bg-foreground/70 transition-all duration-500"
              style={{ width: i === active ? "100%" : i < active ? "100%" : "0%", opacity: i === active ? 1 : 0.4 }}
            />
          </button>
        ))}
      </div>
    </div>
  );
}


function Field({
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  rightSlot,
  inputMode,
  maxLength,
}: {
  label: string;
  type?: string;
  placeholder?: string;
  value?: string;
  onChange?: (v: string) => void;
  rightSlot?: React.ReactNode;
  inputMode?: "text" | "numeric" | "tel" | "email";
  maxLength?: number;
}) {
  return (
    <label className="block">
      <span className="block text-sm font-semibold text-foreground">{label}</span>
      <div className="relative mt-1.5">
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          inputMode={inputMode}
          maxLength={maxLength}
          className="w-full rounded-xl border-2 border-white/80 bg-white px-4 py-2.5 pr-40 text-sm text-foreground placeholder:text-muted-foreground/70 outline-none transition-colors focus:border-foreground/50 shadow-sm"
        />
        {rightSlot ? (
          <div className="absolute inset-y-0 right-2 flex items-center gap-2">{rightSlot}</div>
        ) : null}
      </div>
    </label>
  );
}

export function SignupForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [otpError, setOtpError] = useState<string | null>(null);
  const [cooldown, setCooldown] = useState(0);
  const [consent, setConsent] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  // Mock OTP for client-side validation only (no backend wired up yet)
  const [generatedOtp, setGeneratedOtp] = useState<string | null>(null);


  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const digitsOnly = phone.replace(/\D/g, "");
  const phoneValid = isPhoneValid(countryCode, digitsOnly);
  const fullPhone = `${countryCode} ${phone}`;
  const canSubmit = name.trim().length > 1 && emailValid && phoneValid && otpVerified && consent;

  const handleGenerateOtp = async  () => {
  if (!phoneValid || cooldown > 0) return;

  try {
  const result = await sendSignupOtp(phone, email);
  // console.log("API RESPONSE:", result);

  if (result.status !== "success") {
    setOtpError(result.message || "Failed to send OTP");
    return;
  }


  setGeneratedOtp(String(result.otp));
  setOtpSent(true);
  setOtpVerified(false);
  setOtpError(null);
  setCooldown(30);
  // console.log("Signup OTP API Response:", result);
  // console.log("OTP sent successfully:", result.otp);
} catch (err) {
  setOtpError("Failed to send OTP. Please try again later.");
}
    // Dev hint — surface the mocked OTP so it's testable without a backend
    // if (typeof window !== "undefined") {
    //   console.info("[FinEdge] Demo OTP:", result.otp);
    // }
};

  const handleVerifyOtp =  () => {
    if (!otpSent) return;
    if (otp === generatedOtp) {
      setOtpVerified(true);
      setOtpError(null);
    } else {
      setOtpError("Incorrect OTP. Please try again.");
    }
  };

  if (submitted) {
    return <ThankYou />;
  }


  return (
    
    <form
      className="space-y-3"
      onSubmit={async (e) => {
        e.preventDefault();
        if (!canSubmit) return;
        try{
          const [firstName, ...rest] = name.trim().split(" ");

          const payload = {
            firstName,
            lastName: rest.join(" "),
            email,
            mobile: phone,
            prospectSource: "FIN_EXP",
          };

          // console.log("Creating prospect:", payload);

          const response = await createProspect(payload);
          if(response.error){
            setOtpError(response.error);
            return;
          }

          console.log("Prospect response:", response);
          setSubmitted(true);
        } catch (error) {
          
          console.error("Create Prospect Error:", error);
          setOtpError("Failed to create prospect. Please try again.");
        }
        

      }}
    >
      <Field label="Full Name" placeholder="Your full name" value={name} onChange={setName} />
      <Field
        label="Email"
        type="email"
        placeholder="your@email.com"
        value={email}
        onChange={setEmail}
        inputMode="email"
      />
      <label className="block">
        <span className="block text-sm font-semibold text-foreground">Phone Number</span>
        <div className="relative mt-1.5 flex overflow-hidden rounded-xl border-2 border-white/80 bg-white shadow-sm transition-colors focus-within:border-foreground/50">
          <div className="flex shrink-0 items-center border-r border-foreground/10 bg-white/60 py-1.5">
            <CountryCodeSelect
              value={countryCode}
              onChange={(dial) => {
                setCountryCode(dial);
                setPhone("");
                setOtpSent(false);
                setOtpVerified(false);
                setOtp("");
                setGeneratedOtp(null);
              }}
            />
          </div>
          <input
            type="tel"
            placeholder={countryCode === "+91" ? "10-digit mobile" : "Mobile number"}
            value={phone}
            onChange={(e) => {
              const maxLen = maxDigitsFor(countryCode);
              setPhone(e.target.value.replace(/\D/g, "").slice(0, maxLen));
              setOtpSent(false);
              setOtpVerified(false);
              setOtp("");
              setGeneratedOtp(null);
            }}
            inputMode="tel"
            className="flex-1 bg-transparent px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 outline-none"
          />
        </div>
      </label>


      <Field
        label="OTP"
        placeholder={otpSent ? "Enter 6-digit OTP" : "Click Generate OTP"}
        value={otp}
        onChange={(v) => {
          setOtp(v.replace(/\D/g, "").slice(0, 6));
          setOtpError(null);
        }}
        inputMode="numeric"
        maxLength={6}
        rightSlot={
          <>
            {otpVerified ? (
              <span
                aria-label="OTP verified"
                className="grid h-7 w-7 place-items-center rounded-full bg-emerald-500 text-white"
              >
                <Check className="h-4 w-4" />
              </span>
            ) : otpSent ? (
              <button
                type="button"
                onClick={handleVerifyOtp}
                disabled={otp.length !== 6}
                className="rounded-full bg-foreground px-3 py-1 text-xs font-semibold text-background disabled:cursor-not-allowed disabled:opacity-50"
              >
                Verify
              </button>
            ) : null}
            <button
              type="button"
              onClick={handleGenerateOtp}
              disabled={!phoneValid || cooldown > 0 || otpVerified}
              className="rounded-full border border-foreground/20 bg-white/80 px-3 py-1 text-xs font-semibold text-foreground transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-50"
            >
              {cooldown > 0
                ? `Resend in ${cooldown}s`
                : otpSent
                ? "Resend OTP"
                : "Generate OTP"}
            </button>
          </>
        }
      />
      {otpError ? <p className="-mt-2 text-xs text-red-600">{otpError}</p> : null}
      {otpSent && !otpVerified && !otpError ? (
        <p className="-mt-2 text-xs text-muted-foreground">
          OTP sent to your phone. Enter the 6-digit code and click Verify.
        </p>
      ) : null}

      <label className="flex items-start gap-2 pt-1">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-foreground/30 accent-emerald-600"
        />
        <span className="text-sm text-foreground/80">
          I confirm that I have asked FinEdge to contact me
        </span>
      </label>
      
      <button
        type="submit"
        disabled={!canSubmit}
        className={[
          "mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all",
          canSubmit
            ? "bg-emerald-600 text-white hover:bg-emerald-700"
            : "cursor-not-allowed bg-foreground/20 text-foreground/50",
        ].join(" ")}
      >
        Book a meeting with your Investment Manager
        <span
          className={[
            "grid h-6 w-6 place-items-center rounded-full",
            canSubmit ? "bg-white/20" : "bg-foreground/10",
          ].join(" ")}
        >
          <ArrowRight className="h-3.5 w-3.5" />
        </span>
      </button>
    </form>
  );
}

function ThankYou() {
  const phoneShort = useGlobalText("contact_phone_display_short", "0124-6619500");
  const phoneTel = useGlobalText("contact_phone_tel", "+911246619500");
  const email = useGlobalText("contact_email", "info@finedge.in");
  return (
    <div className="flex h-full min-h-[420px] flex-col items-center justify-center text-center">
      <div className="mb-5 grid h-14 w-14 place-items-center rounded-full bg-emerald-500 text-white shadow-lg">
        <Check className="h-7 w-7" />
      </div>
      <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
        Thank you for reaching out!
      </h2>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-foreground/80 sm:text-base">
        An expert Investment Manager will reach out to you shortly to set up an appointment for a
        structured virtual meeting to get started on your investment plan.
      </p>
      <p className="mt-4 text-sm text-foreground/70">
        Our working hours are <span className="font-medium text-foreground">9:30 AM to 6:30 PM, Monday to Friday</span>.
      </p>
      <p className="mt-2 text-sm text-foreground/70">
        Contact us at{" "}
        <a href={`tel:${phoneTel}`} className="font-medium text-foreground hover:underline">
          {phoneShort}
        </a>{" "}
        or{" "}
        <a href={`mailto:${email}`} className="font-medium text-foreground hover:underline">
          {email}
        </a>
        .
      </p>
    </div>
  );
}
