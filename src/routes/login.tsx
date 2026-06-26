import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { SiteHeader } from "@/components/site-header";
import {verifyOtp,sendOtp} from "./../services/auth"
import { Check } from "lucide-react";
import { CountryCodeSelect, isPhoneValid, maxDigitsFor } from "@/components/country-code-select";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Log in — FinEdge" },
      { name: "description", content: "Log in to your FinEdge account." },
      { property: "og:title", content: "Log in — FinEdge" },
      { property: "og:description", content: "Log in to your FinEdge account." },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      {/* Gradient backdrop: blue, mint, lavender — matches signup */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_85%_15%,#c8b6ff_0%,transparent_55%),radial-gradient(110%_75%_at_15%_85%,#b8e6d2_0%,transparent_55%),radial-gradient(120%_90%_at_50%_50%,#bcd4ff_0%,transparent_60%)]" />
        <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-white/30" />
      </div>

      <SiteHeader />

      <div className="flex min-h-[calc(100vh-80px)] items-center px-4 sm:px-6 lg:px-10">
        <div className="mx-auto grid w-full max-w-5xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Left message with premium gradient glow */}
          <div className="relative hidden lg:block overflow-hidden rounded-3xl border border-white/40 bg-white/15 p-6 shadow-[0_30px_80px_-30px_rgba(70,80,160,0.35)] backdrop-blur-2xl">
            {/* Primary gradient orb behind text */}
            <div
              className="absolute -left-10 -top-14 h-80 w-80 rounded-full opacity-80 blur-3xl"
              style={{
                background:
                  "radial-gradient(circle at 30% 40%, #bcd4ff 0%, transparent 55%), radial-gradient(circle at 70% 60%, #b8e6d2 0%, transparent 50%), radial-gradient(circle at 50% 30%, #c8b6ff 0%, transparent 45%)",
              }}
            />
            {/* Secondary sharper glow closer to text */}
            <div
              aria-hidden
              className="pointer-events-none absolute -top-6 right-0 h-56 w-[70%] opacity-90 blur-2xl"
              style={{
                background:
                  "radial-gradient(60% 70% at 70% 40%, #c8b6ff 0%, transparent 70%), radial-gradient(55% 65% at 30% 60%, #9fd6c1 0%, transparent 70%), radial-gradient(70% 80% at 80% 80%, #9ec1ff 0%, transparent 75%)",
              }}
            />
            <h2 className="relative z-10 max-w-md text-balance text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[2.5rem] lg:leading-[1.15]">
              Human expertise. AI intelligence. Technology infrastructure.
            </h2>
          </div>

          {/* Right glass login card */}
          <div className="mx-auto w-full max-w-md rounded-3xl border border-white/50 bg-white/25 p-7 shadow-[0_30px_80px_-30px_rgba(70,80,160,0.35)] backdrop-blur-2xl sm:p-9">
            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Welcome back</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Log in to continue to your account.
            </p>

            <LoginForm />

            <p className="mt-7 text-center text-sm text-muted-foreground">
              New to FinEdge?{" "}
              <Link to="/signup" className="font-semibold text-foreground hover:underline">
                Create an account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function LoginForm() {
  const [mode, setMode] = useState<"mobile" | "email">("mobile");
  const [countryCode, setCountryCode] = useState("+91");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otpError, setOtpError] = useState<string | null>(null);
  const [cooldown, setCooldown] = useState(0);
  const [generatedOtp, setGeneratedOtp] = useState<string | null>(null);
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  const phoneDigits = phone.replace(/\D/g, "");
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const identifierValid =
  mode === "mobile" ? isPhoneValid(countryCode, phoneDigits) : isEmailValid;

const handleGenerateOtp = async () => {
  if (!identifierValid || cooldown > 0) return;
  try {
    const result = await sendOtp(phoneDigits);

    console.log("Send OTP response:", result);

    if (result.success) {
      setOtpSent(true);
      setOtpError(null);
      setCooldown(30);
    } else {
      setOtpSent(false);
      setOtpError(
        result.message || "Failed to send OTP"
      );
    }
  } catch (err) {
    console.error(err);
    setOtpSent(false);
    setOtpError("Server error");
  }
    
};

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try{
      const result = await verifyOtp(phoneDigits, otp);
      // console.log("OTP verification result:", result);
      if(result.status==="success"){
        setLoggedIn(true);
        // console.log('RESULT', result);
        window.location.href = `https://dia.finedge.in/?refAuthToken=${result.refToken}`;
        // console.log("Opening new tab with URL:", `https://dia.finedge.in/?refAuthToken=${result.authToken}`);
        if (result.accessToken) {
          localStorage.setItem(
            "accessToken",
            result.accessToken
          );
        }
        // console.log("Access token stored in localStorage:", result.accessToken);
        setOtpError(null);
        
      }else{
        setOtpError(result.message || "Invalid OTP. Please try again.");
      }
    }
      catch(err){
        console.error("Error verifying OTP:", err);
        setOtpError("Failed to verify OTP. Please try again.");
    }
  }

  if (loggedIn) {
    return (
      <div className="mt-8 flex flex-col items-center text-center">
        <div className="mb-4 grid h-12 w-12 place-items-center rounded-full bg-emerald-500 text-white shadow-lg">
          <Check className="h-6 w-6" />
        </div>
        <p className="text-base font-semibold">You're logged in</p>
        <p className="mt-1 text-sm text-muted-foreground">Welcome back to FinEdge.</p>
      </div>
    );
  }

  return (
    <form className="mt-7 space-y-4" onSubmit={handleLogin}>
      <div className="flex gap-1 rounded-full border border-white/60 bg-white/40 p-1 text-xs font-semibold">
        {(["mobile", "email"] as const).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => {
              setMode(m);
              setOtpSent(false);
              setOtp("");
              setGeneratedOtp(null);
              setOtpError(null);
            }}
            className={`flex-1 rounded-full px-3 py-1.5 transition-colors ${
              mode === m
                ? "bg-foreground text-background"
                : "text-foreground/70 hover:text-foreground"
            }`}
          >
            {m === "mobile" ? "Mobile" : "Email"}
          </button>
        ))}
      </div>

      {mode === "mobile" ? (
        <label className="block">
          <span className="block text-sm font-semibold text-foreground">Registered mobile number</span>
          <div className="relative mt-1.5 flex overflow-hidden rounded-xl border-2 border-white/80 bg-white shadow-sm transition-colors focus-within:border-foreground/50">
            <div className="flex shrink-0 items-center border-r border-foreground/10 bg-white/60 py-1.5">
              <CountryCodeSelect
                value={countryCode}
                onChange={(dial) => {
                  setCountryCode(dial);
                  setPhone("");
                  setOtpSent(false);
                  setOtp("");
                  setGeneratedOtp(null);
                  setOtpError(null);
                }}
              />
            </div>
            <input
              type="tel"
              inputMode="tel"
              placeholder={countryCode === "+91" ? "10-digit mobile" : "Mobile number"}
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value.replace(/\D/g, "").slice(0, maxDigitsFor(countryCode)));
                setOtpSent(false);
                setOtp("");
                setGeneratedOtp(null);
                setOtpError(null);
              }}
              className="flex-1 bg-transparent px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 outline-none"
            />
          </div>
        </label>
      ) : (
        <label className="block">
          <span className="block text-sm font-semibold text-foreground">Registered email ID</span>
          <input
            type="email"
            inputMode="email"
            placeholder="your@email.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setOtpSent(false);
              setOtp("");
              setGeneratedOtp(null);
              setOtpError(null);
            }}
            className="mt-1.5 w-full rounded-xl border-2 border-white/80 bg-white px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 outline-none transition-colors focus:border-foreground/50 shadow-sm"
          />
        </label>
      )}


      <label className="block">
        <span className="block text-sm font-semibold text-foreground">OTP</span>
        <div className="relative mt-1.5">
          <input
            type="text"
            placeholder={otpSent ? "Enter 6-digit OTP" : "Click Generate OTP"}
            value={otp}
            onChange={(e) => {
              setOtp(e.target.value.replace(/\D/g, "").slice(0, 6));
              setOtpError(null);
            }}
            inputMode="numeric"
            maxLength={6}
            className="w-full rounded-xl border-2 border-white/80 bg-white px-4 py-2.5 pr-32 text-sm text-foreground placeholder:text-muted-foreground/70 outline-none transition-colors focus:border-foreground/50 shadow-sm"
          />
          <div className="absolute inset-y-0 right-2 flex items-center">
            <button
              type="button"
              onClick={handleGenerateOtp}
              disabled={!identifierValid || cooldown > 0}
              className="rounded-full border border-foreground/20 bg-white/80 px-3 py-1 text-xs font-semibold text-foreground transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-50"
            >
              {cooldown > 0 ? `Resend in ${cooldown}s` : otpSent ? "Resend OTP" : "Generate OTP"}
            </button>
          </div>
        </div>
      </label>

      {otpError ? <p className="-mt-2 text-xs text-red-600">{otpError}</p> : null}
      {otpSent && !otpError ? (
        <p className="-mt-2 text-xs text-muted-foreground">
          OTP sent. Enter the 6-digit code to log in.
        </p>
      ) : null}

      <button
        type="submit"
        disabled={!otpSent || otp.length !== 6}
        className={[
          "mt-2 inline-flex w-full items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition-all",
          otpSent && otp.length === 6
            ? "bg-foreground text-background hover:bg-foreground/90"
            : "cursor-not-allowed bg-foreground/20 text-foreground/50",
        ].join(" ")}
      >
        Log in
      </button>
    </form>
  );
}
