# Agentica Studio — sito ufficiale

Primo lavoro pubblico di Agentica Studio.
Costruito ad aprile 2026 dal sistema operativo dello studio.

## Stack

- Next.js 15 (App Router) · React 19
- TypeScript strict
- Tailwind CSS v4 con `@theme static`
- Geist Sans + Geist Mono via `next/font/google`
- Motion 11 + Lenis 1
- Vercel hosting

## Comandi

```bash
npm install
npm run dev          # http://localhost:3000 → /it
npm run build
npm run type-check
npm run lint
```

## Struttura

```
src/
├── app/
│   ├── [locale]/              # /it, /en
│   ├── globals.css            # Tailwind v4 + token @theme
│   ├── layout.tsx             # root html + lang dinamico
│   └── ...
├── components/
│   ├── layout/                # ThemeProvider, Lenis, StatusBar, Header, Footer, ...
│   ├── sections/              # Hero, About, Method, NoPortfolio, Pricing, Contact
│   └── ui/                    # Reveal, Kicker, ButtonPrimary
├── lib/
│   ├── copy.ts                # contenuti tipati (IT + EN)
│   ├── fonts.ts
│   └── locale.ts
└── middleware.ts              # / → /it + propaga pathname
```

## Token colore

| Token            | Dark         | Light        |
|------------------|--------------|--------------|
| `--color-bg`     | `#0a0b0e`    | `#f4f5f2`    |
| `--color-surface`| `#13151a`    | `#eaebe7`    |
| `--color-border` | `#1f232b`    | `#d8d9d4`    |
| `--color-ink`    | `#e9ecef`    | `#0f1115`    |
| `--color-accent` | `#3fe0a6`    | `#0e7a4a`    |

## Da definire prima del go-live

- Email pubblica: sostituire `aleksander@agentica.studio` con quella reale (`src/lib/copy.ts`)
- Logo: integrare `assets/logo.png` reale se esiste, oppure mantenere wordmark
- Dominio: registrazione `agentica.studio` su Vercel
- Telegram/LinkedIn opzionali nel Contact (rimossi per ora)

## Deploy

```
vercel link
vercel --prod
```

Branch `main` → production. Preview automatico su PR.
