export const RATINGS = ["again", "hard", "good", "easy"];

export function createProgress(wordId, now = new Date()) {
  return {
    wordId,
    status: "new",
    dueAt: now.toISOString(),
    intervalDays: 0,
    ease: 2.5,
    repetitions: 0,
    lapses: 0,
    correct: 0,
    lastRating: null,
    lastReviewedAt: null,
  };
}

export function scheduleReview(progress, rating, now = new Date()) {
  if (!RATINGS.includes(rating)) throw new Error(`Unknown rating: ${rating}`);

  let intervalDays = progress.intervalDays || 0;
  let ease = Math.max(1.3, progress.ease || 2.5);
  let repetitions = progress.repetitions || 0;
  let lapses = progress.lapses || 0;
  let correct = progress.correct || 0;
  const due = new Date(now);

  if (rating === "again") {
    due.setMinutes(due.getMinutes() + 10);
    intervalDays = 0;
    repetitions = 0;
    lapses += 1;
    ease = Math.max(1.3, ease - 0.2);
  } else if (rating === "hard") {
    intervalDays = Math.max(1, Math.round((intervalDays || 1) * 1.2));
    due.setDate(due.getDate() + intervalDays);
    repetitions += 1;
    correct += 1;
    ease = Math.max(1.3, ease - 0.15);
  } else if (rating === "good") {
    intervalDays = repetitions === 0 ? 1 : repetitions === 1 ? 3 : Math.max(1, Math.round(intervalDays * ease));
    due.setDate(due.getDate() + intervalDays);
    repetitions += 1;
    correct += 1;
  } else {
    intervalDays = repetitions === 0 ? 4 : Math.max(4, Math.round((intervalDays || 1) * (ease + 0.15) * 1.3));
    due.setDate(due.getDate() + intervalDays);
    repetitions += 1;
    correct += 1;
    ease = Math.max(1.3, ease + 0.15);
  }

  return {
    ...progress,
    status: repetitions >= 5 && intervalDays >= 21 ? "mastered" : "learning",
    dueAt: due.toISOString(),
    intervalDays,
    ease: Number(ease.toFixed(2)),
    repetitions,
    lapses,
    correct,
    lastRating: rating,
    lastReviewedAt: now.toISOString(),
  };
}

export function localDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function calculateStreak(history, now = new Date()) {
  let streak = 0;
  const cursor = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  if (!history[localDateKey(cursor)]) cursor.setDate(cursor.getDate() - 1);
  while (history[localDateKey(cursor)]) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

export function buildSession(vocabulary, progressMap, dailyGoal, history, now = new Date(), size = 10) {
  const due = vocabulary
    .filter((word) => {
      const progress = progressMap[word.id];
      return progress && progress.status !== "new" && new Date(progress.dueAt).getTime() <= now.getTime();
    })
    .sort((a, b) => new Date(progressMap[a.id].dueAt).getTime() - new Date(progressMap[b.id].dueAt).getTime());

  const learnedToday = history[localDateKey(now)]?.newWords || 0;
  const remainingNew = Math.max(0, dailyGoal - learnedToday);
  const fresh = vocabulary
    .filter((word) => !progressMap[word.id] || progressMap[word.id].status === "new")
    .slice(0, Math.min(remainingNew, Math.max(0, size - due.length)));

  return [...due, ...fresh].slice(0, size);
}

