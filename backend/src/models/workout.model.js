
import mongoose, { Schema } from "mongoose";

import { userRef, dateStr } from "./fields.js";
import { toJSONOptions } from "../utils/toJSON.js";

const workoutSchema = new Schema(
  {
    user: userRef,

    date: dateStr,

    type: {
      type: String,
      required: true,
      enum: ["Walk", "Run", "Gym", "Yoga", "Cycling"],
    },

    minutes: {
      type: Number,
      required: true,
      min: 5,
      max: 300,
    },

    notes: {
      type: String,
      default: "",
      trim: true,
      maxlength: 120,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);


workoutSchema.index({ user: 1, date: -1 });

workoutSchema.set("toJSON", toJSONOptions);

export const Workout = mongoose.model("Workout", workoutSchema);
