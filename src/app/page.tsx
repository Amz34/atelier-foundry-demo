import Image from "next/image";
import {
  ArrowUpRight,
  Check,
  Gauge,
  GitBranch,
  Layers,
  Lock,
  Palette,
  Terminal,
} from "lucide-react";
import { StudioWorkshop } from "@/components/studio-workshop";

const STACK_AUDIT = [
  {
    name: "Next.js 16 + Tailwind v4",
    role: "Core runtime & utility tokens",
    status: "Verified",
    detail: "Zero-CLS font self-hosting, strict TypeScript, static & edge export.",
  },
  {
    name: "shadcn/ui + Base UI",
    role: "Accessible unstyled primitives",
    status: "Verified",
    detail: "Keyboard focus management and ARIA roles owned directly in your repo.",
  },
  {
    name: "Inter + Instrument Serif",
    role: "Editorial typography system",
    status: "Verified",
    detail: "Self-hosted via next/font/google with clean display/body hierarchy.",
  },
  {
    name: "Lucide + Design QA Gate",
    role: "Iconography & anti-slop linting",
    status: "Verified",
    detail: "Enforces 4px grid, single accent discipline, and zero emoji UI clutter.",
  },
];

const PRICING_TIERS = [
  {
    id: "kit",
    name: "Component Kit",
    price: "$149",
    cadence: "one-time",
    summary: "Self-contained Next.js + Tailwind v4 starter with RTL, SEO, and CI QA.",
    features: [
      "Full source repository & DESIGN.md contract",
      "LTR + Arabic RTL logical layout primitives",
      "GitHub Actions lint, typecheck & build workflow",
      "Cloudflare Pages & GitHub Pages deploy scripts",
    ],
    cta: "Purchase Kit License",
    href: "mailto:hello@atelierfoundry.dev?subject=Component%20Kit%20License%20(%24149)",
    featured: false,
  },
  {
    id: "sprint",
    name: "Launch Sprint",
    price: "$1,900",
    cadence: "5-day fixed scope",
    summary: "One high-converting editorial landing or SaaS site, built and deployed live.",
    features: [
      "Custom editorial art direction & hero photography",
      "Interactive product showcase + lead/checkout wiring",
      "Automated desktop + mobile QA & Core Web Vitals",
      "Live custom domain deployment + handoff docs",
    ],
    cta: "Book 5-Day Sprint",
    href: "mailto:hello@atelierfoundry.dev?subject=Launch%20Sprint%20Inquiry%20(%241900)",
    featured: true,
  },
  {
    id: "retainer",
    name: "Product Studio Retainer",
    price: "$3,500",
    cadence: "per month",
    summary: "Continuous design-system engineering, new pages, and conversion experiments.",
    features: [
      "Weekly shipped PRs with automated CI verification",
      "Static Storybook component catalog for your team",
      "Dedicated analytics, SEO & llms.txt optimization",
      "Pause or cancel anytime with zero lock-in",
    ],
    cta: "Start Retainer",
    href: "mailto:hello@atelierfoundry.dev?subject=Studio%20Retainer%20Inquiry%20(%243500)",
    featured: false,
  },
];

export default function Home() {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-30 border-b border-border/80 bg-background/90 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <a
            href="#top"
            className="flex items-center gap-2.5 text-sm font-semibold tracking-tight focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8502A]"
          >
            <span className="inline-flex h-6 w-6 items-center justify-center rounded bg-foreground font-mono text-xs text-background">
              AF
            </span>
            <span>Atelier Foundry</span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-7 text-sm text-muted-foreground md:flex">
            <a href="#stack" className="transition-colors hover:text-foreground">
              Stack Audit
            </a>
            <a href="#workshop" className="transition-colors hover:text-foreground">
              Workshop
            </a>
            <a href="#pricing" className="transition-colors hover:text-foreground">
              Pricing
            </a>
            <a href="#qa" className="transition-colors hover:text-foreground">
              CI &amp; QA
            </a>
          </nav>

          <a
            href="#pricing"
            className="inline-flex items-center gap-1.5 rounded-md bg-foreground px-3.5 py-2 text-xs font-medium text-background transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8502A]"
          >
            Start a Build
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </header>

      <main id="top">
        <section className="mx-auto max-w-6xl px-6 pb-16 pt-14 sm:pt-20">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="font-mono text-xs text-[#B8502A]">
                EDITORIAL WEB SYSTEMS · VERIFIED CI DELIVERY
              </p>
              <h1 className="mt-4 font-serif text-5xl leading-[1.05] tracking-tight text-foreground sm:text-6xl">
                Websites built like software, finished like print.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
                No bloated repo soup. We ship fast, accessible Next.js and
                Tailwind v4 storefronts, SaaS interfaces, and bilingual
                component kits backed by automated GitHub QA gates.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#pricing"
                  className="inline-flex items-center gap-2 rounded-md bg-[#B8502A] px-5 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8502A]"
                >
                  View Packages
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href="#workshop"
                  className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-5 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8502A]"
                >
                  Open Live Workshop
                </a>
              </div>

              <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-border pt-6">
                <div>
                  <dt className="text-xs text-muted-foreground">Delivery</dt>
                  <dd className="mt-1 font-serif text-2xl">5 Days</dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground">Design QA</dt>
                  <dd className="mt-1 font-serif text-2xl">100%</dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground">Ownership</dt>
                  <dd className="mt-1 font-serif text-2xl">MIT Repo</dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-6">
              <figure className="overflow-hidden rounded-xl border border-border bg-card">
                <Image
                  src={`${basePath}/hero-studio.jpg`}
                  alt="Minimalist architectural studio desk with an anodized aluminum laptop showing an editorial UI grid on warm limestone"
                  width={1280}
                  height={720}
                  priority
                  className="aspect-video w-full object-cover"
                />
                <figcaption className="flex items-center justify-between border-t border-border px-4 py-3 font-mono text-xs text-muted-foreground">
                  <span>PALETTE: #F8F7F4 · #18181B · #B8502A</span>
                  <span>STATIC + EDGE READY</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section
          id="stack"
          aria-labelledby="stack-heading"
          className="border-y border-border bg-card/70 py-20"
        >
          <div className="mx-auto max-w-6xl px-6">
            <div className="max-w-2xl">
              <p className="font-mono text-xs text-[#B8502A]">
                01 / VETTED ARCHITECTURE
              </p>
              <h2
                id="stack-heading"
                className="mt-2 font-serif text-4xl tracking-tight sm:text-5xl"
              >
                Four load-bearing layers. Zero conflicting bloat.
              </h2>
              <p className="mt-3 text-base text-muted-foreground">
                Every dependency earns its bundle weight. We drop redundant
                theme frameworks and keep only primitives that survive real
                mobile traffic.
              </p>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {STACK_AUDIT.map((item) => (
                <article
                  key={item.name}
                  className="rounded-xl border border-border bg-background p-6"
                >
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="text-base font-semibold text-foreground">
                      {item.name}
                    </h3>
                    <span className="rounded-full border border-border bg-card px-2.5 py-0.5 font-mono text-xs text-[#B8502A]">
                      {item.status}
                    </span>
                  </div>
                  <p className="mt-1 font-mono text-xs text-muted-foreground">
                    {item.role}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {item.detail}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <StudioWorkshop />

        <section
          id="pricing"
          aria-labelledby="pricing-heading"
          className="border-t border-border bg-card/70 py-20"
        >
          <div className="mx-auto max-w-6xl px-6">
            <div className="max-w-2xl">
              <p className="font-mono text-xs text-[#B8502A]">
                03 / MONETIZATION PACKAGES
              </p>
              <h2
                id="pricing-heading"
                className="mt-2 font-serif text-4xl tracking-tight sm:text-5xl"
              >
                Transparent pricing built for fast sign-off.
              </h2>
              <p className="mt-3 text-base text-muted-foreground">
                Three clear commercial tiers: self-serve digital product,
                fixed-scope client sprint, or recurring studio retainer.
              </p>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {PRICING_TIERS.map((tier) => (
                <div
                  key={tier.id}
                  className={`flex flex-col justify-between rounded-xl border p-6 ${
                    tier.featured
                      ? "border-[#B8502A] bg-background"
                      : "border-border bg-card"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <h3 className="text-base font-semibold">{tier.name}</h3>
                      {tier.featured && (
                        <span className="rounded-full bg-[#B8502A] px-2.5 py-0.5 font-mono text-[11px] text-white">
                          Recommended
                        </span>
                      )}
                    </div>
                    <div className="mt-4 flex items-baseline gap-2">
                      <span className="font-serif text-4xl">{tier.price}</span>
                      <span className="text-xs text-muted-foreground">
                        {tier.cadence}
                      </span>
                    </div>
                    <p className="mt-3 text-sm text-muted-foreground">
                      {tier.summary}
                    </p>
                    <ul className="mt-6 space-y-2.5 text-sm">
                      {tier.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#B8502A]" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={tier.href}
                    className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-md px-4 py-2.5 text-sm font-medium transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8502A] ${
                      tier.featured
                        ? "bg-[#B8502A] text-white"
                        : "border border-border bg-secondary text-foreground"
                    }`}
                  >
                    {tier.cta}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="qa"
          aria-labelledby="qa-heading"
          className="mx-auto max-w-6xl px-6 py-20"
        >
          <div className="rounded-xl border border-border bg-card p-8 sm:p-10">
            <p className="font-mono text-xs text-[#B8502A]">
              04 / AUTOMATED GITHUB &amp; RUNTIME QA
            </p>
            <h2
              id="qa-heading"
              className="mt-2 font-serif text-3xl tracking-tight sm:text-4xl"
            >
              Every commit passes four deterministic checks before deploy.
            </h2>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  icon: Terminal,
                  title: "Lint & Typecheck",
                  body: "ESLint 9 + strict TypeScript on Node 24 in GitHub Actions.",
                },
                {
                  icon: Palette,
                  title: "Design Contract",
                  body: "Automated DESIGN.md audit blocks gradients, glows, and off-grid spacing.",
                },
                {
                  icon: Gauge,
                  title: "Ephemeral HTTP 200",
                  body: "Isolated preview boot, live status verification, and zero lingering daemons.",
                },
                {
                  icon: Lock,
                  title: "Hardened CI",
                  body: "Concurrency cancel-in-progress, bounded timeouts, and static edge export.",
                },
              ].map(({ icon: Icon, title, body }) => (
                <div key={title} className="rounded-lg border border-border bg-background p-5">
                  <Icon className="h-5 w-5 text-[#B8502A]" />
                  <h3 className="mt-3 text-sm font-semibold">{title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                    {body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-card">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 py-8 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-[#B8502A]" />
            <span>Atelier Foundry · Built with Next.js 16, Tailwind v4 &amp; shadcn</span>
          </div>
          <div className="flex items-center gap-5">
            <a href={`${basePath}/llms.txt`} className="hover:text-foreground">
              llms.txt
            </a>
            <a href={`${basePath}/robots.txt`} className="hover:text-foreground">
              robots.txt
            </a>
            <span className="inline-flex items-center gap-1 font-mono">
              <GitBranch className="h-3.5 w-3.5" />
              CI Verified
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
