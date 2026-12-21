import { User } from "../models/user.model.js";
import { DailyLog } from "../models/dailyLog.model.js";
import { Workout } from "../models/workout.model.js";
import { Meal } from "../models/meal.model.js";
import { Goal } from "../models/goal.model.js";
import { today } from "../utils/dates.js";

// oldest -> newest, ending today
export const lastDates = (n) => {
  const end = Date.parse(today());
  return Array.from({ length: n }, (_, i) =>
    new Date(end - (n - 1 - i) * 86400000).toISOString().slice(0, 10));
};

// one row per date; missing days count as 0
const dailyStats = async (userId, n) => {
  const dates = lastDates(n);
  const match = { user: userId, date: { $gte: dates[0], $lte: dates.at(-1) } };
  const sum = (Model, field) => Model.aggregate([
    { $match: match },
    { $group: { _id: "$date", total: { $sum: `$${field}` } } },
  ]);

  const [logs, workouts, meals] = await Promise.all([
    DailyLog.find(match), sum(Workout, "minutes"), sum(Meal, "calories"),
  ]);

  const logMap = new Map(logs.map((l) => [l.date, l]));
  const exercise = new Map(workouts.map((w) => [w._id, w.total]));
  const calories = new Map(meals.map((m) => [m._id, m.total]));

  return dates.map((date) => ({
    date,
    steps: logMap.get(date)?.steps ?? 0,
    sleepHours: logMap.get(date)?.sleepHours ?? 0,
    waterGlasses: logMap.get(date)?.waterGlasses ?? 0,
    exerciseMin: exercise.get(date) ?? 0,
    calories: calories.get(date) ?? 0,
  }));
};

export const todayStats = async (userId) => (await dailyStats(userId, 1))[0];

export const last7 = (userId) => dailyStats(userId, 7);

const average = (list) =>
  list.length ? list.reduce((a, b) => a + b, 0) / list.length : 0;
const round1 = (n) => Math.round(n * 10) / 10;

export const weeklySummary = async (userId) => {
  const [days, user] = await Promise.all([dailyStats(userId, 14), User.findById(userId)]);
  const before = days.slice(0, 7);
  const now = days.slice(7);
  const values = (list, key) => list.map((d) => d[key]);
  const activeMinutes = values(now, "exerciseMin").reduce((a, b) => a + b, 0);

  const avg = {
    steps: Math.round(average(values(now, "steps"))),
    sleepHours: round1(average(values(now, "sleepHours").filter((v) => v > 0))),
    waterGlasses: round1(average(values(now, "waterGlasses"))),
    exerciseMin: Math.round(activeMinutes / 7),
  };

  const labels = { steps: "Steps", sleepHours: "Sleep", waterGlasses: "Water", exerciseMin: "Exercise" };
  const habits = Object.entries(labels).map(([key, label]) => {
    const target = user.targets[key] ?? 0;
    return { key, label, avg: avg[key], target, pct: target ? Math.round((avg[key] / target) * 100) : 0 };
  });

  const weakest = habits.filter((h) => h.target > 0).sort((a, b) => a.pct - b.pct)[0] ?? null;
  const old = average(values(before, "steps"));
  const stepsChangePct = old ? Math.round(((average(values(now, "steps")) - old) / old) * 100) : null;

  return { avg, habits, weakest, activeMinutes, stepsChangePct };
};

export function streak(days, metric, target) {
  if (!target || !days.length) return { current: 0, best: 0 };
  const met = days.map((d) => (d[metric] ?? 0) >= target);

  let best = 0;
  let run = 0;
  for (const ok of met) {
    run = ok ? run + 1 : 0;
    best = Math.max(best, run);
  }

  let i = met.length - 1;
  if (!met[i]) i--; // today is not finished yet
  let current = 0;
  while (i >= 0 && met[i]) { current++; i--; }

  return { current, best };
}

export const streaks = async (userId) => {
  const [days, goals, user] = await Promise.all([
    dailyStats(userId, 60), Goal.find({ user: userId }), User.findById(userId),
  ]);

  return Object.fromEntries(["steps", "sleepHours", "waterGlasses", "exerciseMin"].map((m) => {
    const target = goals.find((g) => g.metric === m)?.target ?? user.targets[m];
    return [m, { target, ...streak(days, m, target) }];
  }));
};