import { Goal } from "../models/goal.model.js";
import { withProgress } from "../services/goals.service.js";
import { todayStats } from "../services/stats.service.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { crud } from "./crud.js";

export const { update: updateGoal, remove: deleteGoal } = crud(Goal);

export const listGoals = asyncHandler(async (req, res) => {
  const [goals, stats] = await Promise.all([
    Goal.find({ user: req.user._id }), todayStats(req.user._id)]);
  res.json(new ApiResponse(200, goals.map((g) => withProgress(g.toJSON(), stats))));
});

export const addGoal = asyncHandler(async (req, res) => {
  const goal = await Goal.create({ ...req.validated.body, user: req.user._id });
  res.status(201).json(new ApiResponse(201, goal, "Goal added"));
});