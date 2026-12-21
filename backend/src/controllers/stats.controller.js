import * as stats from "../services/stats.service.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const send = (fn) => asyncHandler(async (req, res) =>
  res.json(new ApiResponse(200, await fn(req.user._id))));

export const getToday = send(stats.todayStats);
export const getLast7 = send(stats.last7);
export const getWeeklySummary = send(stats.weeklySummary);
export const getStreaks = send(stats.streaks);