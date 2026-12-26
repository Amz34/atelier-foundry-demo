# DESIGN.md — Atelier Foundry Design Contract

## Palette
- Background (`--background`): `#F8F7F4` (Warm Alabaster)
- Foreground (`--foreground`): `#18181B` (Charcoal Ink)
- Card (`--card`): `#FFFFFF`
- Secondary (`--secondary`): `#EFECE6`
- Border (`--border`): `#E4E0D8`
- Accent (`--accent`): `#B8502A` (Terracotta)

## Typography
- Display / Headings: `Instrument Serif`
- Body / UI: `Inter`
- Specs / Code: `JetBrains Mono`

## Layout & Spacing
- Strict 4px spacing grid (`p-4`, `p-6`, `py-20`, `gap-5`)
- Logical RTL/LTR classes (`ms-*`, `me-*`, `text-start`)
- Max content width: `1152px` (`max-w-6xl`)

## Surface Mode
- Default Theme: **Light Mode** (`#F8F7F4` alabaster background, `#18181B` ink foreground)
- Workshop Preview: **Dark Mode** (`#18181B` charcoal ink surface, `#F8F7F4` high-contrast ink)

## Components
- Header, Hero, Stack Audit Grid, Live Component Workshop (LTR/RTL + Light/Dark toggle), Pricing Tiers, CI/QA Matrix, Footer

## Anti-Slop Guardrails (Do's & Don'ts)
- Zero purple/pink gradients or gradient text
- Zero neon glow shadows
- Zero decorative emojis in UI (Lucide 16px/18px icons only)
- Zero `animate-pulse` or `animate-bounce`
