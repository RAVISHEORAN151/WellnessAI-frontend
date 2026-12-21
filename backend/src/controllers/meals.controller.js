import { Meal } from "../models/meal.model.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { crud } from "./crud.js";

export const { list: listMeals, update: updateMeal, remove: deleteMeal } = crud(Meal);

export const addMeals = asyncHandler(async (req, res) => {
  const meals = await Meal.insertMany(
    req.validated.body.map((m) => ({ ...m, user: req.user._id })));
  res.status(201).json(new ApiResponse(201, meals, "Meals added"));
});