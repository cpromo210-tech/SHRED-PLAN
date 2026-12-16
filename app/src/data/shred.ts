// Reads the v5 app's saved data. Pure functions with no React Native imports, so plain Node can test them.
// Key names must never change: they hold the owner's real data (AGENTS.md, "Saved data").

export const KEYS = {
  tracker: 'tracker_today',
  weights: 'shred5_wt',
  workouts: 'shred5_wo',
  bodyFat: 'bf_log',
} as const;
export const ALL_KEYS = Object.values(KEYS);

export type Raw = Record<string, string | null>;
export type Meal = { name: string; p: number; c: number; f: number; time?: string };
export type Tracker = { p: number; c: number; f: number; log: Meal[]; date: string };
export type Weight = { d: string; w: number };
export type Session = { d: string };

// Same numbers and day plan as v5 (index.html: TARGETS and DP).
export const TARGETS = {
  train: { p: 165, c: 220, f: 50, kcal: 2050 },
  rest: { p: 165, c: 150, f: 70, kcal: 1890 },
} as const;
export const DAY_PLAN = [
  { n: 'Rest', s: 'MPS is still running from the week. Do nothing.' },
  { n: 'Push', s: 'Chest, Shoulders, Triceps' },
  { n: 'Pull', s: 'Back, Biceps, Rear Delts' },
  { n: 'Legs + abs', s: 'Quads, Glutes, Hanging leg raises' },
  { n: 'Push volume', s: 'Harder variations, L-sit' },
  { n: 'Pull + abs', s: 'Max effort, Windshield wipers' },
  { n: 'Active', s: '30-45 min walk, stretch, dead hang' },
] as const;

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// Local date, never toISOString (that gives tomorrow's date at night in Texas).
export function localDate(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

// A damaged saved value is reported, not thrown: one bad key must not blank the whole app.
export function parse<T>(raw: Raw, key: string, fallback: T, problems: string[]): T {
  const s = raw[key];
  if (s == null) return fallback;
  try {
    return JSON.parse(s) as T;
  } catch {
    problems.push(key);
    return fallback;
  }
}

const num = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) ? v : 0);

export function today(raw: Raw, now: Date) {
  const problems: string[] = [];
  const day = now.getDay();
  const isRest = day === 0 || day === 6;
  const target = isRest ? TARGETS.rest : TARGETS.train;

  let tracker = parse<Partial<Tracker>>(raw, KEYS.tracker, {}, problems);
  if (tracker.date !== now.toDateString()) tracker = {}; // v5 resets macros at midnight the same way
  const eaten = { p: num(tracker.p), c: num(tracker.c), f: num(tracker.f) };
  const kcal = eaten.p * 4 + eaten.c * 4 + eaten.f * 9;
  const meals = Array.isArray(tracker.log) ? tracker.log : [];

  const weights = parse<Weight[]>(raw, KEYS.weights, [], problems);
  const lastWeight = Array.isArray(weights) && weights.length ? weights[weights.length - 1] : null;

  const workouts = parse<Record<string, Session[]>>(raw, KEYS.workouts, {}, problems);
  const d = localDate(now);
  const trained = Object.values(workouts ?? {}).some((list) => Array.isArray(list) && list.some((s) => s?.d === d));

  return {
    dayName: DAYS[day],
    dateLabel: `${MONTHS[now.getMonth()]} ${now.getDate()}`,
    isRest,
    target,
    eaten,
    kcal,
    proteinLeft: Math.max(0, target.p - eaten.p),
    kcalLeft: Math.max(0, target.kcal - kcal),
    meals,
    workout: { ...DAY_PLAN[day], trained, isRestDay: day === 0 },
    lastWeight,
    problems,
  };
}
export type Today = ReturnType<typeof today>;
