import { User } from "../../models/user.model.js";
import { Goal } from "../../models/goal.model.js";
import { DailyLog } from "../../models/dailyLog.model.js";
import { Workout } from "../../models/workout.model.js";
import { Meal } from "../../models/meal.model.js";
import { todayStats, weeklySummary, last7, lastDates } from "../stats.service.js";
import { withProgress } from "../goals.service.js";
import { today } from "../../utils/dates.js";

export const buildContext = async (userId) => {
  // details of the last 7 days, so the assistant can see more than totals
  const recent = { user: userId, date: { $gte: lastDates(7)[0], $lte: today() } };
  const [days, sleep, workouts, meals] = await Promise.all([
    last7(userId),
    DailyLog.find(recent).select("-_id date sleepHours sleepQuality bedtime").lean(),
    Workout.find(recent).select("-_id date type minutes calories").sort({ date: -1 }).limit(20).lean(),
    Meal.find(recent).select("-_id date type name calories protein carbs fat").sort({ date: -1 }).limit(30).lean(),
  ]);

  const [user, stats, summary, goals] = await Promise.all([
    User.findById(userId), todayStats(userId), weeklySummary(userId), Goal.find({ user: userId }),
  ]);

  return {
    name: (user.profileName || user.name).split(" ")[0],
    today: today(),
    targets: user.targets,
    stats,
    summary,
    days,
    sleep,
    workouts,
    meals,
    goals: goals.map(({ title, metric, target }) => withProgress({ title, metric, target }, stats)),
  };
};