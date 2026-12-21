import { DailyLog } from "../models/dailyLog.model.js";
import { Workout } from "../models/workout.model.js";
import { Meal } from "../models/meal.model.js";
import { Goal } from "../models/goal.model.js";
import { ChatMessage } from "../models/chatMessage.model.js";
import { AiCache } from "../models/aiCache.model.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const importData = asyncHandler(async (req, res) => {
  const user = req.user._id;
  const { logs = [], workouts = [], meals = [], goals = [] } = req.validated.body;
  const own = (items) => items.map((i) => ({ ...i, user }));

  if (logs.length) {
    await DailyLog.bulkWrite(own(logs).map((l) => ({
      updateOne: { filter: { user, date: l.date }, update: { $set: l }, upsert: true },
    })));
  }
  await Promise.all([
    Workout.insertMany(own(workouts)), Meal.insertMany(own(meals)), Goal.insertMany(own(goals))]);

  res.json(new ApiResponse(200, {
    logs: logs.length, workouts: workouts.length, meals: meals.length, goals: goals.length,
  }, "Imported"));
});

export const addDemo = asyncHandler(async (req, res) => {
  res.json(new ApiResponse(200, await seedDemo(req.user._id), "Demo data added"));
});

export const resetData = asyncHandler(async (req, res) => {
  await Promise.all([DailyLog, Workout, Meal, Goal, ChatMessage, AiCache]
    .map((Model) => Model.deleteMany({ user: req.user._id })));
  res.json(new ApiResponse(200, null, "Data reset"));
});