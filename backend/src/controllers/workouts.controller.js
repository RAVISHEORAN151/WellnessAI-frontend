import { Workout } from "../models/workout.model.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { crud } from "./crud.js";

export const { list: listWorkouts, update: updateWorkout, remove: deleteWorkout } = crud(Workout);

export const addWorkout = asyncHandler(async (req, res) => {
  const workout = await Workout.create({ ...req.validated.body, user: req.user._id });
  res.status(201).json(new ApiResponse(201, workout, "Workout added"));
});