# CCNA Subnet Calculator

A clean, modern IPv4 subnet calculator built with **Next.js (App Router)**, **React**,
**TypeScript**, **Tailwind CSS**, and **ShadCN-style UI components**. Designed for CCNA
students and IT professionals — everything runs client-side, nothing is sent to a server.

## Features

- IPv4 address + CIDR (`/24`–`/30`) input
- Instant results in modern stat cards: subnet mask, block size, network & broadcast
  address, first/last host, total addresses, usable hosts, network/host bits
- **How We Calculated** — an 8-step, beginner-friendly walkthrough of the classic CCNA
  "magic number" method
- **Binary View** toggle — IP and subnet mask in binary, with network bits highlighted
  blue and host bits highlighted green
- **Practice Question** mode — generates a random IP/CIDR, lets you fill in the network
  address, broadcast address, first host, and last host, then checks your answers with
  the correct values and a short explanation
- Light/dark mode (`next-themes`), fully responsive, subtle animations

## Getting started

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Folder structure

```
app/
  layout.tsx           Root layout, fonts, ThemeProvider
  page.tsx              Page composition (hero, calculator, practice question)
  globals.css           Theme tokens (light/dark) + base styles

components/
  theme-provider.tsx     next-themes wrapper
  theme-toggle.tsx        Dark/light toggle button
  ui/                     Reusable ShadCN-style primitives (Button, Card, Input, Select,
                          Label, Switch, Badge, Separator)
  subnet/
    site-header.tsx        App header
    ip-input-form.tsx       IP + CIDR input card
    results-grid.tsx        Result stat cards
    binary-view.tsx          Binary toggle + bit highlighting
    how-we-calculated.tsx    Step-by-step explanation
    practice-question.tsx     Practice mode
    subnet-calculator.tsx     Orchestrates the calculator state

lib/
  subnet.ts              All subnetting math + explanation builder (pure functions,
                          no side effects — easy to unit test/reuse)
  utils.ts                cn() class-merging helper
```

## Notes

- All subnetting logic lives in `lib/subnet.ts` and is framework-agnostic — the UI
  components only call it and render the result.
- The step-by-step method follows the standard CCNA "magic number" / interesting-octet
  technique taught in Cisco courses.
