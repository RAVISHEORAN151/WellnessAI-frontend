
import mongoose, { Schema } from "mongoose";

import { userRef } from "./fields.js";
import { toJSONOptions } from "../utils/toJSON.js";

const goalSchema = new Schema(
  {
    user: userRef,

    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 60,
    },

    metric: {
      type: String,
      required: true,
      enum: ["steps", "sleepHours", "waterGlasses", "exerciseMin"],
    },

    target: {
      type: Number,
      required: true,
      min: 0.5,
      max: 100000,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

goalSchema.index({ user: 1 });

goalSchema.set("toJSON", toJSONOptions);

export const Goal = mongoose.model("Goal", goalSchema);
