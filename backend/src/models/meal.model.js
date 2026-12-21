
import mongoose, { Schema } from "mongoose";

import { userRef, dateStr } from "./fields.js";
import { toJSONOptions } from "../utils/toJSON.js";

const macro = {
  type: Number,
  default: 0,
  min: 0,
  max: 1000,
};

const mealSchema = new Schema(
  {
    user: userRef,

    date: dateStr,

    type: {
      type: String,
      required: true,
      enum: ["Breakfast", "Lunch", "Dinner", "Snacks"],
    },

    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 80,
    },

    calories: {
      type: Number,
      required: true,
      min: 0,
      max: 5000,
    },

    protein: macro,

    carbs: macro,

    fat: macro,
  },
  {
    timestamps: true,
    versionKey: false,
  }
);


mealSchema.index({ user: 1, date: -1 });

mealSchema.set("toJSON", toJSONOptions);

export const Meal = mongoose.model("Meal", mealSchema);
