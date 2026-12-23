# Monkey LoveStack design system v1

Round 3 mockups, 2026-12-23. Live reference page: `/design-system` (pre-launch only).
Code: `src/styles/tokens.css` (all colors), `src/styles/system.css` (components, `ds-` classes),
`src/components/system/` (Logo, Icon, sections), mockups in `src/app/directions/`.

## How it works

Two layers of tokens:

1. **Core brand** (`--b-*`), sampled from Steven's original logo (Stack hugging the circuit cloud). Never changes between themes.
2. **Themes** (`[data-theme="sky" | "poster" | "card" | "porch"]`). Each sets the same semantic names:
   `--t-canvas`, `--t-surface`, `--t-sand`, `--t-ink`, `--t-muted`, `--t-line`, `--t-outline`, `--t-accent`,
   `--t-accent-strong`, `--t-on-accent`, `--t-hero-bg/ink/muted`, `--t-footer-bg/ink/muted`, `--t-font-display`.

Components only read semantic names, so moving a page to another look is one attribute. Picking a direction means
putting its theme on `/`.

## Brand colors

| Token | Hex | Use |
|---|---|---|
| `--b-navy` | #002d53 | Stack's fur, text, outlines |
| `--b-cloud` | #1474bd | The cloud, links (newsletter card) |
| `--b-cloud-deep` | #0b62b8 | Wordmark "LoveStack", hover |
| `--b-sky` | #bfe4ff | Hello Stack hero |
| `--b-peach` | #f7c59f | Stack's face, warm fills |
| `--b-orange` | #ff8a4c | Tiny highlights |
| `--b-sun` | #ffcf4a | Poster hero |
| `--b-heart-red` | #e5484d | The heart, sparingly |
| `--b-forest` | #12291c | Front porch hero |
| `--b-gold` | #e8b04a | Front porch accent |
| `--b-cream` | #fbf3df | Warm canvas |

All text pairs pass WCAG AA (axe, in the browser tests).

## Themes

| Theme | From newsletter banner | Headings | Feel |
|---|---|---|---|
| `sky`, Hello Stack | D | Fredoka | Friendliest; small waving Stack |
| `poster`, Poster | C | Fredoka | Loud, shop-window, sticker shadows |
| `card`, Calling card | E (Steven's newsletter pick) | Plus Jakarta Sans | Clean, professional, crisp navy outline |
| `porch`, Front porch | A | Fraunces (serif) | Warm, local, storybook |

Body text is Nunito (Plus Jakarta Sans in `card`). The wordmark is always Fredoka.

## Logo and Stack

- The logo is Steven's original art file (`public/brand/stack-original*.webp`, from `lovestack-trans.png`), never a redraw.
- The name stacks: "Monkey" in navy over "LoveStack" in cloud blue (Steven asked for stacked words).
- On dark backgrounds Stack sits on a light tile, because his navy fur disappears on navy.
- Stack is a guest, not the headline: at most one Stack per screen, never wider than a third of it.
- Poses in use: hugging the cloud (logo) and the bent-elbow wave (`stack-wave.webp`, from the newsletter cutout).
  Never a straight outstretched arm (Steven, 2026-11-29).

## Shape, space, motion

- Cards: 14px corners (`--t-radius-card`), 2px border. Buttons are pills, 48px tall (44px small).
- 4px spacing grid; sections 80 to 112px vertical padding; content max 1152px.
- Motion: hero items rise 18px on load (transform only, so contrast never dips); sections fade up on scroll
  (`animation-timeline: view()`); hovers 220ms. Everything stops under `prefers-reduced-motion`.

## Components

`ds-btn` (`-primary`, `-secondary`, `-sm`), `ds-link`, `ds-card` (`-lift`), `ds-chip`, `ds-icon-tile`, `ds-num`,
`ds-header`, `ds-nav-link`, `ds-footer`, `ds-wordmark`, `ds-hero`, `ds-speech`, `ds-cloud`, `ds-browser`,
type `ds-display`, `ds-h2`, `ds-h3`, `ds-lead`, `ds-body`, `ds-eyebrow`; motion `ds-rise`, `ds-reveal`, `ds-float`.
Sections (`src/components/system/Sections.tsx`): Header, Promises, Services (grid or rows), Process, Work, About, Contact, Footer.
