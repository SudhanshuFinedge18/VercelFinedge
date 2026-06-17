import peopleIcon from "@/assets/os-pillars/people.png.asset.json";
import personalisationIcon from "@/assets/os-pillars/personalisation.png.asset.json";
import purposeIcon from "@/assets/os-pillars/purpose.png.asset.json";
import processIcon from "@/assets/os-pillars/process.png.asset.json";
import platformIcon from "@/assets/os-pillars/platform.png.asset.json";

/* ---------------- Operating System Visual — Fold Six ----------------
   Redesigned: central anchor with 5 pillars laid out on a strict
   CSS grid so headings/descriptions never overlap the core circle. */

const GREEN = "#2BA84A";

type Pillar = {
  key: string;
  title: string;
  body: string;
  icon: string;
};

const PEOPLE: Pillar = {
  key: "people",
  title: "People",
  body: "Better decisions need human judgement. Dedicated Investment Managers provide guidance, perspective, and support throughout your investing journey.",
  icon: peopleIcon.url,
};
const PLATFORM: Pillar = {
  key: "platform",
  title: "Platform",
  body: "Technology that keeps your investing journey connected, transparent, and collaborative. Giving you greater visibility, continuity, and support over time.",
  icon: platformIcon.url,
};
const PERSONALISATION: Pillar = {
  key: "personalisation",
  title: "Personalisation",
  body: "Because no two investors are the same. Your goals, timelines, priorities, cash flows, and investing journey shape your portfolio.",
  icon: personalisationIcon.url,
};
const PROCESS: Pillar = {
  key: "process",
  title: "Process",
  body: "Discipline matters more than prediction. A disciplined review and decision framework helps reduce noise, emotional reactions, and impulsive action.",
  icon: processIcon.url,
};
const PURPOSE: Pillar = {
  key: "purpose",
  title: "Purpose",
  body: "Goal-based investing brings clarity, commitment, and better decisions. When every investment is connected to a goal, it's easier to stay focused on what truly matters.",
  icon: purposeIcon.url,
};

const ALL_PILLARS = [PEOPLE, PLATFORM, PERSONALISATION, PROCESS, PURPOSE];

export function OperatingSystemVisual() {
  return (
    <section id="operating-system" className="relative scroll-mt-24 bg-white">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:py-20">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-2xl font-bold tracking-tight text-black sm:text-3xl lg:text-[2rem]">
            <span style={{ color: GREEN }}>OPERATING SYSTEM VISUAL</span>
          </h2>
          <p className="mt-3 text-sm text-black/75 sm:text-base">
            Five pillars working together as one integrated system.
          </p>
        </div>

        {/* Desktop / large tablet: 3-column constellation grid */}
        <div className="mt-14 hidden lg:block">
          <div
            className="mx-auto grid items-center"
            style={{
              maxWidth: 1180,
              gridTemplateColumns: "minmax(240px,1fr) minmax(360px,440px) minmax(240px,1fr)",
              columnGap: "96px",
              rowGap: "72px",
            }}
          >
            {/* Row 1: Platform · People · Personalisation */}
            <PillarCard p={PLATFORM} align="right" />
            <PillarCard p={PEOPLE} align="center" />
            <PillarCard p={PERSONALISATION} align="left" />

            {/* Row 2: empty · CORE · empty */}
            <div aria-hidden />
            <div className="flex justify-center">
              <CoreOrb size={320} />
            </div>
            <div aria-hidden />

            {/* Row 3: Process · (empty) · Purpose */}
            <PillarCard p={PROCESS} align="right" />
            <div aria-hidden />
            <PillarCard p={PURPOSE} align="left" />
          </div>
        </div>

        {/* Tablet: 2-column with core on top */}
        <div className="mt-12 hidden sm:block lg:hidden">
          <div className="flex justify-center">
            <CoreOrb size={260} />
          </div>
          <div className="mt-12 grid grid-cols-2 gap-x-10 gap-y-10">
            {ALL_PILLARS.map((p) => (
              <PillarCard key={p.key} p={p} align="center" />
            ))}
          </div>
        </div>

        {/* Mobile: stacked */}
        <div className="mt-10 sm:hidden">
          <div className="flex justify-center">
            <CoreOrb size={220} />
          </div>
          <div className="mt-10 flex flex-col gap-8">
            {ALL_PILLARS.map((p) => (
              <PillarCard key={p.key} p={p} align="center" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CoreOrb({ size }: { size: number }) {
  return (
    <div
      className="relative grid place-items-center"
      style={{ width: size, height: size }}
    >
      {/* Outer aura */}
      <div
        aria-hidden
        className="absolute inset-0 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(43,168,74,0.10) 0%, rgba(43,168,74,0.04) 55%, transparent 78%)",
        }}
      />
      <div
        aria-hidden
        className="absolute rounded-full border"
        style={{
          inset: "6%",
          borderColor: "rgba(43,168,74,0.18)",
        }}
      />
      <div
        aria-hidden
        className="absolute rounded-full border"
        style={{
          inset: "14%",
          borderColor: "rgba(43,168,74,0.12)",
        }}
      />
      {/* Inner solid disc */}
      <div
        className="relative flex flex-col items-center justify-center rounded-full bg-white text-center"
        style={{
          width: "76%",
          height: "76%",
          boxShadow:
            "0 18px 50px -18px rgba(43,168,74,0.30), inset 0 0 0 1px rgba(43,168,74,0.12)",
        }}
      >
        <div
          className="font-display font-bold leading-none"
          style={{ color: GREEN, fontSize: "clamp(20px, 2.2vw, 30px)" }}
        >
          FinEdge<sup className="text-[0.45em] align-super">™</sup>
        </div>
        <div
          className="mt-3 font-bold tracking-wide text-black"
          style={{ fontSize: "clamp(11px, 1.05vw, 14px)" }}
        >
          OPERATING SYSTEM
        </div>
        <div
          className="mx-auto mt-2 h-[2px] rounded-full"
          style={{ width: 28, background: GREEN }}
        />
        <div
          className="mt-2 leading-snug text-black/75"
          style={{ fontSize: "clamp(10px, 0.85vw, 12px)", maxWidth: "78%" }}
        >
          Built to Put Investor Outcomes First
        </div>
      </div>
    </div>
  );
}

function PillarCard({
  p,
  align,
}: {
  p: Pillar;
  align: "left" | "right" | "center";
}) {
  const alignClass =
    align === "left"
      ? "items-start text-left"
      : align === "right"
      ? "items-end text-right"
      : "items-center text-center";

  return (
    <div className={`flex flex-col ${alignClass}`}>
      <div
        className="grid h-14 w-14 shrink-0 place-items-center rounded-full border-2 bg-white"
        style={{
          borderColor: GREEN,
          boxShadow: "0 6px 18px -8px rgba(43,168,74,0.30)",
        }}
      >
        <img src={p.icon} alt="" className="h-7 w-7 object-contain" />
      </div>
      <h3 className="mt-4 whitespace-nowrap text-lg font-bold text-black">
        {p.title}
      </h3>
      <p
        className="mt-2 text-[13.5px] leading-[1.6] text-black/75"
        style={{ maxWidth: 260 }}
      >
        {p.body}
      </p>
    </div>
  );
}
