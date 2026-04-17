# StrategyForge — AI War Room

5 AI agents with opposing priorities debate your business problem across 3 rounds. A 6th strategist synthesises what survived challenge into a battle-tested strategy.

## Stack

- React 19 + Vite
- Tailwind CSS v4
- Framer Motion (2D animations)
- Three.js via @react-three/fiber + @react-three/drei (3D war room)
- Groq API (Llama 3.3 70B) with native JSON mode
- Lucide icons

## Architecture

~15 API calls across 4 phases:

1. **Opening Statements** — 5 parallel calls (one per agent)
2. **Cross-Examination** — 5 sequential calls (attacker → target pairings)
3. **Rebuttals** — 5 sequential calls (defend or concede)
4. **Synthesis** — 1 call (Strategist integrates surviving arguments)

## Setup

```bash
npm install
cp .env.example .env.local
# edit .env.local and add your Groq API key
npm run dev
```

Without an API key the app runs in DEMO MODE with a pre-computed SaaS debate so the full flow still plays.

## Env

- `VITE_GROQ_API_KEY` — get a free key at console.groq.com

Built by Harshit Baldota · Day 21 of #30DaysChallenge
