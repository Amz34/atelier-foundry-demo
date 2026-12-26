"use client";

import { useState } from "react";
import {
  ArrowRight,
  Check,
  Code2,
  Globe,
  Layers,
  ShieldCheck,
  SlidersHorizontal,
  Sun,
  Moon,
} from "lucide-react";
import { cn } from "@/lib/utils";

type TabId = "pricing" | "lead" | "metrics";

const TAB_ITEMS: { id: TabId; label: string; labelAr: string }[] = [
  { id: "pricing", label: "Pricing Card", labelAr: "بطاقة التسعير" },
  { id: "lead", label: "Brief Capture", labelAr: "نموذج الطلب" },
  { id: "metrics", label: "QA Telemetry", labelAr: "مؤشرات الجودة" },
];

export function StudioWorkshop() {
  const [activeTab, setActiveTab] = useState<TabId>("pricing");
  const [surface, setSurface] = useState<"light" | "ink">("light");
  const [dir, setDir] = useState<"ltr" | "rtl">("ltr");
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState("");
  const [scope, setScope] = useState("Launch Sprint");

  const isInk = surface === "ink";
  const isRtl = dir === "rtl";

  return (
    <section
      id="workshop"
      aria-labelledby="workshop-heading"
      className="mx-auto max-w-6xl px-6 py-20"
    >
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="font-mono text-xs text-[#B8502A]">
            02 / LIVE COMPONENT WORKSHOP
          </p>
          <h2
            id="workshop-heading"
            className="mt-2 font-serif text-4xl tracking-tight text-foreground sm:text-5xl"
          >
            Inspect every component before you ship.
          </h2>
          <p className="mt-3 text-base text-muted-foreground">
            Interactive Storybook-style preview baked directly into the build.
            Switch surface contrast, RTL Arabic layout, and live states with
            full keyboard navigation.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSurface(isInk ? "light" : "ink")}
            className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-3 py-2 text-xs font-medium text-foreground transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8502A]"
          >
            {isInk ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            {isInk ? "Alabaster" : "Charcoal Ink"}
          </button>
          <button
            type="button"
            onClick={() => setDir(isRtl ? "ltr" : "rtl")}
            className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-3 py-2 text-xs font-medium text-foreground transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8502A]"
          >
            <Globe className="h-4 w-4" />
            {isRtl ? "Direction: RTL" : "Direction: LTR"}
          </button>
        </div>
      </div>

      <div className="mt-8 overflow-hidden rounded-xl border border-border bg-card">
        <div
          role="tablist"
          aria-label="Component preview tabs"
          className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-secondary/60 px-4 py-3"
        >
          <div className="flex flex-wrap items-center gap-2">
            {TAB_ITEMS.map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "rounded-md px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8502A]",
                    selected
                      ? "bg-foreground text-background"
                      : "text-muted-foreground hover:bg-card hover:text-foreground"
                  )}
                >
                  {isRtl ? tab.labelAr : tab.label}
                </button>
              );
            })}
          </div>
          <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span>
              {surface} · {dir.toUpperCase()} · 4px grid
            </span>
          </div>
        </div>

        <div
          dir={dir}
          className={cn(
            "grid gap-8 p-6 transition-colors sm:p-10 lg:grid-cols-12",
            isInk ? "bg-[#18181B] text-[#F8F7F4]" : "bg-[#F8F7F4] text-[#18181B]"
          )}
        >
          <div className="lg:col-span-7">
            {activeTab === "pricing" && (
              <div
                className={cn(
                  "rounded-lg border p-6 text-start",
                  isInk
                    ? "border-[#2E2E33] bg-[#222226]"
                    : "border-[#E4E0D8] bg-white"
                )}
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-xs text-[#B8502A]">
                    {isRtl ? "باقة الإطلاق السريع" : "FIXED-SCOPE SPRINT"}
                  </span>
                  <span
                    className={cn(
                      "rounded-full border px-2.5 py-0.5 text-xs font-medium",
                      isInk
                        ? "border-[#3F3F46] text-[#D4D4D8]"
                        : "border-[#E4E0D8] text-[#57534E]"
                    )}
                  >
                    {isRtl ? "تسليم خلال 5 أيام" : "5-day delivery"}
                  </span>
                </div>
                <div className="mt-4 flex items-baseline gap-2">
                  <span className="font-serif text-4xl">$1,900</span>
                  <span
                    className={cn(
                      "text-xs",
                      isInk ? "text-[#A1A1AA]" : "text-[#57534E]"
                    )}
                  >
                    {isRtl ? "دفعة واحدة بدون اشتراك" : "one-time, full code ownership"}
                  </span>
                </div>
                <ul className="mt-6 space-y-3 text-sm">
                  {(isRtl
                    ? [
                        "تصميم تحريري متجاوب يدعم العربية والإنجليزية",
                        "اختبار آلي للسرعة والوصول وبناء الإنتاج",
                        "نشر مباشر على Cloudflare Pages أو GitHub",
                      ]
                    : [
                        "Bespoke editorial layout with LTR + RTL support",
                        "Automated lint, typecheck, a11y, and HTTP 200 QA",
                        "Zero-daemon deploy to Cloudflare Pages or GitHub",
                      ]
                  ).map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#B8502A]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#pricing"
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#B8502A] px-4 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8502A]"
                >
                  {isRtl ? "احجز نطاق المشروع" : "Reserve Sprint Slot"}
                  <ArrowRight className={cn("h-4 w-4", isRtl && "rotate-180")} />
                </a>
              </div>
            )}

            {activeTab === "lead" && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className={cn(
                  "rounded-lg border p-6 text-start",
                  isInk
                    ? "border-[#2E2E33] bg-[#222226]"
                    : "border-[#E4E0D8] bg-white"
                )}
              >
                <p className="font-mono text-xs text-[#B8502A]">
                  {isRtl ? "نموذج عرض سعر فوري" : "INSTANT BRIEF CAPTURE"}
                </p>
                <div className="mt-4 space-y-4">
                  <div>
                    <label
                      htmlFor="workshop-email"
                      className="block text-xs font-medium"
                    >
                      {isRtl ? "البريد الإلكتروني للعمل" : "Work email"}
                    </label>
                    <input
                      id="workshop-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setSubmitted(false);
                      }}
                      placeholder="founder@company.com"
                      className={cn(
                        "mt-1.5 w-full rounded-md border px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#B8502A]",
                        isInk
                          ? "border-[#3F3F46] bg-[#18181B] text-white"
                          : "border-[#D6D1C7] bg-[#F8F7F4] text-[#18181B]"
                      )}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="workshop-scope"
                      className="block text-xs font-medium"
                    >
                      {isRtl ? "نوع الباقة" : "Package"}
                    </label>
                    <select
                      id="workshop-scope"
                      value={scope}
                      onChange={(e) => setScope(e.target.value)}
                      className={cn(
                        "mt-1.5 w-full rounded-md border px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#B8502A]",
                        isInk
                          ? "border-[#3F3F46] bg-[#18181B] text-white"
                          : "border-[#D6D1C7] bg-[#F8F7F4] text-[#18181B]"
                      )}
                    >
                      <option value="Component Kit ($149)">
                        Component Kit ($149)
                      </option>
                      <option value="Launch Sprint ($1,900)">
                        Launch Sprint ($1,900)
                      </option>
                      <option value="Studio Retainer ($3,500/mo)">
                        Studio Retainer ($3,500/mo)
                      </option>
                    </select>
                  </div>
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#B8502A] px-4 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
                  >
                    {isRtl ? "معاينة إرسال الطلب" : "Simulate Brief Submission"}
                  </button>
                  {submitted && (
                    <p
                      role="status"
                      className="rounded-md border border-[#B8502A]/40 bg-[#B8502A]/10 px-3 py-2 text-xs"
                    >
                      {isRtl
                        ? `تم استلام معاينة الطلب (${scope}) للبريد ${email}.`
                        : `Captured ${scope} brief for ${email}. Ready to route to Stripe or CRM webhook.`}
                    </p>
                  )}
                </div>
              </form>
            )}

            {activeTab === "metrics" && (
              <div className="grid gap-4 sm:grid-cols-2 text-start">
                {[
                  {
                    label: isRtl ? "بوابة التصميم" : "Design Contract Score",
                    value: "100%",
                    note: "Zero slop patterns, 4px grid",
                  },
                  {
                    label: isRtl ? "فحص البناء والأنواع" : "Build & Typecheck",
                    value: "0 errors",
                    note: "Next 16 + strict TypeScript",
                  },
                  {
                    label: isRtl ? "دعم اللغات" : "Logical RTL/LTR",
                    value: "Native",
                    note: "ms-*, me-*, text-start",
                  },
                  {
                    label: isRtl ? "استهلاك الخادم" : "Runtime Footprint",
                    value: "0 daemons",
                    note: "Static / edge-ready export",
                  },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className={cn(
                      "rounded-lg border p-5",
                      isInk
                        ? "border-[#2E2E33] bg-[#222226]"
                        : "border-[#E4E0D8] bg-white"
                    )}
                  >
                    <p
                      className={cn(
                        "text-xs",
                        isInk ? "text-[#A1A1AA]" : "text-[#57534E]"
                      )}
                    >
                      {stat.label}
                    </p>
                    <p className="mt-2 font-serif text-3xl">{stat.value}</p>
                    <p className="mt-1 font-mono text-xs text-[#B8502A]">
                      {stat.note}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div
            className={cn(
              "flex flex-col justify-between rounded-lg border p-5 text-start lg:col-span-5",
              isInk
                ? "border-[#2E2E33] bg-[#141417]"
                : "border-[#E4E0D8] bg-[#EFECE6]/70"
            )}
          >
            <div>
              <div className="flex items-center gap-2 font-mono text-xs text-[#B8502A]">
                <Code2 className="h-4 w-4" />
                <span>DESIGN CONTRACT TOKENS</span>
              </div>
              <pre
                dir="ltr"
                className={cn(
                  "mt-4 overflow-x-auto rounded-md p-4 font-mono text-xs leading-relaxed",
                  isInk
                    ? "bg-[#1E1E22] text-[#E4E4E7]"
                    : "bg-[#18181B] text-[#F8F7F4]"
                )}
              >{`{
  "surface": "${isInk ? "#18181B" : "#F8F7F4"}",
  "ink": "${isInk ? "#F8F7F4" : "#18181B"}",
  "accent": "#B8502A",
  "type": ["Instrument Serif", "Inter"],
  "direction": "${dir}",
  "icons": "lucide-react (16px/18px)"
}`}</pre>
            </div>
            <div className="mt-5 flex items-center gap-4 text-xs">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[#B8502A]" />
                WCAG AA contrast
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Layers className="h-4 w-4 text-[#B8502A]" />
                Zero runtime bloat
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
