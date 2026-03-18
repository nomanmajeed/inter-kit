# Interview Kit

Interview Kit is a Next.js App Router starter for turning technical interview question banks into a structured preparation platform.

## What is included

- Role-based interview tracks
- Seed interview questions derived from the attached PDF material
- Practice hub and individual question drill pages
- A roadmap page for evolving the product into a full platform

## Current stack

- Next.js 16
- React 19
- TypeScript
- App Router

## App structure

- `app/`: routes and page shells
- `components/`: reusable UI pieces
- `lib/interview-bank.ts`: seeded interview content and lookup helpers
- `lib/types.ts`: shared app types

## Suggested next steps

1. Install dependencies with `npm install`
2. Start the dev server with `npm run dev`
3. Import the full PDF bank into structured JSON or database records
4. Add persistence for progress, notes, and practice attempts
5. Add AI scoring only after the core practice loop feels right

## Product recommendations

- Keep `shortAnswer` and `idealAnswer` separate
- Model follow-up prompts explicitly
- Track user confidence and missed concepts after each attempt
- Add search, filters, and spaced repetition before adding flashy AI features
