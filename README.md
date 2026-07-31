# Vaijayanthi Raya — Portfolio

Built with: Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS ·
Framer Motion · Lenis (smooth scroll) · React Three Fiber + Three.js
(only for the hero avatar) · Lucide Icons.

## ⚠️ Important — read before running

This was written in an environment with no internet access, so I could not
run `npm install`, `npm run dev`, or `npm run build` to verify it compiles.
The code follows standard, well-documented patterns for this exact stack to
minimize the chance of errors, but **you are the first person to actually
build this project.** If `npm run dev` throws an error, copy the exact
error message back to me and I'll fix it — don't assume it's unfixable.

## Setup

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Editing content

Everything text-based (experience, projects, tech stack, skills, education,
contact links) lives in one place: `lib/data.ts`. Edit that file rather than
hunting through components — the components just render whatever's there.

## The 3D avatar

`components/Avatar3D.tsx` is the only file using React Three Fiber / Three.js
— per your "only where needed" instruction, nothing else in the site uses 3D.
It's built from primitive geometries (sphere head, cylinder body, etc.) with
real lighting, not an imported 3D model. It uses `@react-three/drei`'s
`<Center>` component to auto-center everything, which avoids the manual
camera-offset math that broke in an earlier hand-rolled version of this.

If you later want a genuinely modeled (not primitive-built) 3D character,
swap this component to load a `.glb` file (e.g. from Ready Player Me) using
`useGLTF` from `@react-three/drei` instead.

## Deploying to Vercel

1. Push this folder to a GitHub repo
2. Go to vercel.com → **Add New Project** → import the repo
3. Vercel auto-detects Next.js — no config needed. Deploy.

Or via CLI: `npx vercel`


## Section spacing
The shared `.section` class uses `padding-inline` so Tailwind `pt-*` and `pb-*` utilities control vertical spacing correctly.

## Spacing and experience layout update

This version uses a tighter, reference-video-inspired vertical rhythm. Each major section now has moderate top and bottom spacing instead of the oversized gaps from the previous build.

The Experience section follows the reference layout on desktop:

- Role and company on the left
- Year in the center
- Teal animated vertical timeline
- Experience description on the right

On mobile, it automatically switches to a compact single-column timeline.

## July 2026 design update

- Hero content widened and reorganized around data-engineering outcomes.
- Added capability highlights for experience, real-time pipelines, and AI-assisted engineering.
- Replaced the generic orb in `What I Do` with an interactive Three.js data-pipeline scene.
- The scene visualizes Sources → Transform → Warehouse → Insights and reacts to cursor movement.

## Local launch

```bash
npm install --legacy-peer-deps
npm run dev
```

Open http://localhost:3000
