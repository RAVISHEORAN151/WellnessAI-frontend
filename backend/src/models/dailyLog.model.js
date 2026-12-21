
import mongoose, { Schema } from "mongoose";

import { userRef, dateStr } from "./fields.js";
import { toJSONOptions } from "../utils/toJSON.js";

const dailyLogSchema = new Schema(
  {
    user: userRef,

    date: dateStr,

    steps: {
      type: Number,
      default: 0,
      min: 0,
      max: 100000,
    },

    waterGlasses: {
      type: Number,
      default: 0,
      min: 0,
      max: 20,
    },

    sleepHours: {
      type: Number,
      default: 0,
      min: 0,
      max: 24,
    },

    sleepQuality: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },

    bedtime: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);


dailyLogSchema.index(
  { 
    user: 1,
    date: 1
  },
  { 
    unique: true
  }
);


dailyLogSchema.set("toJSON", toJSONOptions);


export const DailyLog = mongoose.model("DailyLog", dailyLogSchema);
