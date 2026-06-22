import { ChevronDown } from "lucide-react";

export type Country = {
  name: string;
  code: string; // ISO
  dial: string; // e.g. +91
  flag: string; // emoji
};

export const COUNTRIES: Country[] = [
  { name: "India", code: "IN", dial: "+91", flag: "🇮🇳" },
  { name: "United States", code: "US", dial: "+1", flag: "🇺🇸" },
  { name: "United Kingdom", code: "GB", dial: "+44", flag: "🇬🇧" },
  { name: "Canada", code: "CA", dial: "+1", flag: "🇨🇦" },
  { name: "Australia", code: "AU", dial: "+61", flag: "🇦🇺" },
  { name: "United Arab Emirates", code: "AE", dial: "+971", flag: "🇦🇪" },
  { name: "Singapore", code: "SG", dial: "+65", flag: "🇸🇬" },
  { name: "Germany", code: "DE", dial: "+49", flag: "🇩🇪" },
  { name: "France", code: "FR", dial: "+33", flag: "🇫🇷" },
  { name: "Japan", code: "JP", dial: "+81", flag: "🇯🇵" },
  { name: "China", code: "CN", dial: "+86", flag: "🇨🇳" },
  { name: "South Korea", code: "KR", dial: "+82", flag: "🇰🇷" },
  { name: "Saudi Arabia", code: "SA", dial: "+966", flag: "🇸🇦" },
  { name: "Qatar", code: "QA", dial: "+974", flag: "🇶🇦" },
  { name: "Kuwait", code: "KW", dial: "+965", flag: "🇰🇼" },
  { name: "Oman", code: "OM", dial: "+968", flag: "🇴🇲" },
  { name: "Bahrain", code: "BH", dial: "+973", flag: "🇧🇭" },
  { name: "Pakistan", code: "PK", dial: "+92", flag: "🇵🇰" },
  { name: "Bangladesh", code: "BD", dial: "+880", flag: "🇧🇩" },
  { name: "Sri Lanka", code: "LK", dial: "+94", flag: "🇱🇰" },
  { name: "Nepal", code: "NP", dial: "+977", flag: "🇳🇵" },
];

/** Max digits allowed for a given dial code. +91 = strict 10, others up to 15. */
export function maxDigitsFor(dial: string) {
  return dial === "+91" ? 10 : 15;
}

/** Validate a national number for the given dial code. */
export function isPhoneValid(dial: string, digits: string) {
  if (dial === "+91") return /^\d{10}$/.test(digits);
  return digits.length >= 7 && digits.length <= 15;
}

type Props = {
  value: string; // selected dial code, e.g. "+91"
  onChange: (dial: string) => void;
  className?: string;
  id?: string;
  ariaLabel?: string;
};

/**
 * Compact country/dial selector. Shows flag + dial of the current selection;
 * dropdown lists flag + country + dial for clear identification.
 * Uses native <select> so it renders correctly on all devices.
 */
export function CountryCodeSelect({ value, onChange, className, id, ariaLabel = "Country code" }: Props) {
  const current = COUNTRIES.find((c) => c.dial === value) ?? COUNTRIES[0];
  return (
    <div className={`relative inline-flex items-center ${className ?? ""}`}>
      <span
        aria-hidden
        className="pointer-events-none flex items-center gap-1.5 pl-3 pr-1 text-sm font-medium text-foreground"
      >
        <span className="text-base leading-none">{current.flag}</span>
        <span>{current.dial}</span>
        <ChevronDown className="h-3.5 w-3.5 text-foreground/50" />
      </span>
      <select
        id={id}
        aria-label={ariaLabel}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="absolute inset-0 cursor-pointer opacity-0"
      >
        {COUNTRIES.map((c) => (
          <option key={`${c.code}-${c.dial}`} value={c.dial}>
            {c.flag}  {c.name} ({c.dial})
          </option>
        ))}
      </select>
    </div>
  );
}
