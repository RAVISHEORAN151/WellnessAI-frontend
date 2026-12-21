import { DailyLog } from "../models/dailyLog.model.js";
import { Workout } from "../models/workout.model.js";
import { Meal } from "../models/meal.model.js";
import { Goal } from "../models/goal.model.js";
import { lastDates } from "./stats.service.js";

const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const pick = (list) => list[rand(0, list.length - 1)];
const KCAL_PER_MIN = { Walk: 4.5, Run: 10, Gym: 7, Yoga: 3.5, Cycling: 7.5 };

const MEALS = [
  { type: "Breakfast", name: "Poha with peanuts", calories: 320, protein: 9, carbs: 50, fat: 10 },
  { type: "Lunch", name: "Dal, roti and sabzi", calories: 620, protein: 22, carbs: 90, fat: 18 },
  { type: "Snacks", name: "Fruit and curd", calories: 210, protein: 8, carbs: 32, fat: 5 },
  { type: "Dinner", name: "Paneer with rice", calories: 650, protein: 26, carbs: 75, fat: 24 },
];

// adds only the days of the last 30 that have no log yet
export const seedDemo = async (userId) => {
  const dates = lastDates(30);
  const have = new Set(await DailyLog.find({ user: userId, date: { $in: dates } }).distinct("date"));
  const missing = dates.filter((d) => !have.has(d));

  const logs = missing.map((date) => ({
    user: userId,
    date,
    steps: rand(4000, 12000),
    waterGlasses: rand(4, 10),
    sleepHours: rand(11, 17) / 2,
    sleepQuality: rand(2, 5),
    bedtime: pick(["22:30", "23:00", "23:30", "00:15"]),
  }));

  const workouts = missing.filter(() => Math.random() < 0.6).map((date) => {
    const type = pick(Object.keys(KCAL_PER_MIN));
    const minutes = rand(4, 12) * 5;
    return { user: userId, date, type, minutes, calories: Math.round(minutes * KCAL_PER_MIN[type]) };
  });

  const meals = missing.flatMap((date) => MEALS.map((m) => ({ ...m, user: userId, date })));

  await Promise.all([DailyLog.insertMany(logs), Workout.insertMany(workouts), Meal.insertMany(meals)]);

  if (!(await Goal.exists({ user: userId }))) {
    await Goal.insertMany([
      { user: userId, title: "Walk 10,000 steps", metric: "steps", target: 10000 },
      { user: userId, title: "Sleep 8 hours", metric: "sleepHours", target: 8 },
    ]);
  }

  return { days: missing.length, workouts: workouts.length, meals: meals.length };
};