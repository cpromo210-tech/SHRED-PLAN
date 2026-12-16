// The single source for every visual value. Screens and components import from here only.
// Graphite palette from AGENTS.md. `dim` fails text contrast (2.4:1), so secondary text is always `mid`.
export const color = {
  bg: '#000000',
  card: '#131313',
  card2: '#1C1C1C',
  line: '#1F1F1F',
  line2: '#2E2E2E',
  text: '#F4F2EE',
  mid: '#8F8B84', // 5.5:1 on card, for secondary text
  dim: '#55524D', // decoration only (tracks, dividers), never text
  sand: '#DCC7A3',
  ink: '#16130E',
  warn: '#E0A458',
  bad: '#E5675B',
  glass: 'rgba(28,28,28,0.72)',
} as const;

export const font = {
  regular: 'HankenGrotesk_400Regular',
  medium: 'HankenGrotesk_500Medium',
  semibold: 'HankenGrotesk_600SemiBold',
  bold: 'HankenGrotesk_700Bold',
} as const;

// Type scale: size / line height / weight. Minimum 12 (AGENTS.md rule).
export const type = {
  hero: { fontSize: 44, lineHeight: 46, fontFamily: font.bold, letterSpacing: -1 },
  title: { fontSize: 28, lineHeight: 32, fontFamily: font.semibold, letterSpacing: -0.5 },
  heading: { fontSize: 20, lineHeight: 24, fontFamily: font.semibold },
  body: { fontSize: 16, lineHeight: 22, fontFamily: font.regular },
  label: { fontSize: 14, lineHeight: 18, fontFamily: font.medium },
  caption: { fontSize: 12, lineHeight: 16, fontFamily: font.regular },
} as const;
export type TypeVariant = keyof typeof type;

export const space = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 } as const;
export const radius = { sm: 12, md: 16, card: 22, pill: 999 } as const;
export const hit = 44; // minimum tap target, Apple HIG

// Springs, not timed tweens: they can be interrupted mid-way and still land naturally.
export const motion = {
  press: { speed: 40, bounciness: 0 }, // instant squeeze on touch
  release: { speed: 20, bounciness: 6 }, // soft settle
  pressScale: 0.97,
} as const;
