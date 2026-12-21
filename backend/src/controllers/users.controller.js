import fs from "node:fs/promises";
import { v2 as cloudinary } from "cloudinary";
import { env } from "../config/env.js";
import { User } from "../models/user.model.js";
import { DailyLog } from "../models/dailyLog.model.js";
import { Workout } from "../models/workout.model.js";
import { Meal } from "../models/meal.model.js";
import { Goal } from "../models/goal.model.js";
import { ChatMessage } from "../models/chatMessage.model.js";
import { AiCache } from "../models/aiCache.model.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

cloudinary.config({
  cloud_name: env.CLOUDINARY_CLOUD_NAME,
  api_key: env.CLOUDINARY_API_KEY,
  api_secret: env.CLOUDINARY_API_SECRET,
});

const update = (id, changes) =>
  User.findByIdAndUpdate(id, { $set: changes }, { returnDocument: "after", runValidators: true });

// remove the login cookies, so the browser is signed out
const clearSession = (res) => {
  const prod = env.NODE_ENV === "production";
  const options = { httpOnly: true, secure: prod, sameSite: prod ? "none" : "lax" };
  return res.clearCookie("accessToken", options).clearCookie("refreshToken", options);
};

export const getProfile = (req, res) => res.json(new ApiResponse(200, req.user));

export const updateProfile = asyncHandler(async (req, res) => {
  const user = await update(req.user._id, req.validated.body);
  res.json(new ApiResponse(200, user, "Profile updated"));
});

export const updateTargets = asyncHandler(async (req, res) => {
  const changes = Object.fromEntries(
    Object.entries(req.validated.body).map(([k, v]) => [`targets.${k}`, v]));
  const user = await update(req.user._id, changes);
  res.json(new ApiResponse(200, user, "Targets updated"));
});

export const uploadAvatar = asyncHandler(async (req, res) => {
  if (!req.file) throw new ApiError(400, "Avatar image is required");
  try {
    const result = await cloudinary.uploader.upload(req.file.path, { folder: "wellnessai/avatars" });
    const user = await update(req.user._id, { avatar: result.secure_url });
    res.json(new ApiResponse(200, user, "Avatar updated"));
  } finally {
    await fs.rm(req.file.path, { force: true });
  }
});

export const changePassword = asyncHandler(async (req, res) => {
  const { oldPassword, newPassword } = req.validated.body;
  const user = await User.findById(req.user._id).select("+password");
  if (!(await user.isPasswordCorrect(oldPassword))) throw new ApiError(400, "Old password is wrong");

  user.password = newPassword;
  user.refreshToken = null;
  await user.save();
  clearSession(res).json(new ApiResponse(200, null, "Password changed"));
});

export const deleteAccount = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).select("+password");
  if (!(await user.isPasswordCorrect(req.validated.body.password))) {
    throw new ApiError(400, "Password is wrong");
  }

  // delete everything that belongs to this user, then the account itself
  await Promise.all([DailyLog, Workout, Meal, Goal, ChatMessage, AiCache]
    .map((Model) => Model.deleteMany({ user: user._id })));
  await user.deleteOne();

  clearSession(res).json(new ApiResponse(200, null, "Account deleted"));
});