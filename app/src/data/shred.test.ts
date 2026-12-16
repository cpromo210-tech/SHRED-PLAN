import { test } from 'node:test';
import assert from 'node:assert/strict';
import { localDate, today, KEYS } from './shred.ts';

// Thursday Dec 10 2026, 9:30 pm local: late enough that a UTC date would already be Dec 11.
const NOW = new Date(2026, 11, 10, 21, 30);

test('local date stays on the local day at night', () => {
  assert.equal(localDate(NOW), '2026-12-10');
});

test('reads v5 saved data unchanged', () => {
  const t = today({
    [KEYS.tracker]: JSON.stringify({ p: 64, c: 37, f: 10, log: [{ name: 'Cutting Shake', p: 64, c: 37, f: 10 }], date: NOW.toDateString() }),
    [KEYS.weights]: JSON.stringify([{ d: '2026-12-01', w: 201.4 }, { d: '2026-12-09', w: 199.8 }]),
    [KEYS.workouts]: JSON.stringify({ push_ups: [{ d: '2026-12-10', s: [20] }] }),
  }, NOW);
  assert.equal(t.dayName, 'Thursday');
  assert.equal(t.isRest, false);
  assert.equal(t.proteinLeft, 165 - 64);
  assert.equal(t.kcal, 64 * 4 + 37 * 4 + 10 * 9);
  assert.equal(t.meals.length, 1);
  assert.equal(t.lastWeight?.w, 199.8);
  assert.equal(t.workout.n, 'Push volume');
  assert.equal(t.workout.trained, true);
  assert.deepEqual(t.problems, []);
});

test("yesterday's macros reset, like v5", () => {
  const t = today({ [KEYS.tracker]: JSON.stringify({ p: 100, c: 0, f: 0, log: [], date: 'Wed Dec 09 2026' }) }, NOW);
  assert.equal(t.proteinLeft, 165);
});

test('empty storage gives a clean first day', () => {
  const t = today({}, NOW);
  assert.equal(t.kcalLeft, 2050);
  assert.equal(t.lastWeight, null);
  assert.equal(t.workout.trained, false);
});

test('a damaged key is reported and the rest still loads', () => {
  const t = today({ [KEYS.weights]: '{broken', [KEYS.workouts]: JSON.stringify({ dips: [{ d: '2026-12-10' }] }) }, NOW);
  assert.deepEqual(t.problems, [KEYS.weights]);
  assert.equal(t.workout.trained, true);
});

test('weekend uses rest targets', () => {
  assert.equal(today({}, new Date(2026, 11, 12, 9)).target.kcal, 1890);
});
