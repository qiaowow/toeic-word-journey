import assert from "node:assert/strict";
import test from "node:test";
import { buildSession, calculateStreak, createProgress, localDateKey, scheduleReview } from "../app/scheduler.js";

const now = new Date("2026-07-18T08:00:00.000Z");

test("again schedules ten minutes and resets repetitions", () => {
  const progress = { ...createProgress("w1", now), repetitions: 4, intervalDays: 12 };
  const next = scheduleReview(progress, "again", now);
  assert.equal(new Date(next.dueAt).getTime() - now.getTime(), 10 * 60 * 1000);
  assert.equal(next.repetitions, 0);
  assert.equal(next.intervalDays, 0);
  assert.equal(next.lapses, 1);
});

test("hard, good and easy use the planned intervals", () => {
  const fresh = createProgress("w1", now);
  assert.equal(scheduleReview(fresh, "hard", now).intervalDays, 1);
  assert.equal(scheduleReview(fresh, "good", now).intervalDays, 1);
  assert.equal(scheduleReview(fresh, "easy", now).intervalDays, 4);
  const second = { ...fresh, repetitions: 1, intervalDays: 1 };
  assert.equal(scheduleReview(second, "good", now).intervalDays, 3);
});

test("session prioritizes due reviews and respects the daily new-word goal", () => {
  const words = Array.from({ length: 12 }, (_, index) => ({ id: `w${index + 1}` }));
  const overdue = { ...createProgress("w12", now), status: "learning", dueAt: new Date(now.getTime() - 1000).toISOString() };
  const session = buildSession(words, { w12: overdue }, 10, { [localDateKey(now)]: { studied: 5, newWords: 7 } }, now, 10);
  assert.equal(session[0].id, "w12");
  assert.equal(session.length, 4);
});

test("streak handles today, yesterday and a broken sequence", () => {
  const history = {
    "2026-07-18": { studied: 2, newWords: 2 },
    "2026-07-17": { studied: 4, newWords: 4 },
    "2026-07-16": { studied: 1, newWords: 1 },
    "2026-07-14": { studied: 8, newWords: 8 },
  };
  const localNow = new Date(2026, 6, 18, 10);
  assert.equal(calculateStreak(history, localNow), 3);
});

