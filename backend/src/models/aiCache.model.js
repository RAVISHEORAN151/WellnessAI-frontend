
import mongoose, { Schema } from "mongoose";

import { userRef, dateStr } from "./fields.js";
import { toJSONOptions } from "../utils/toJSON.js";

const aiCacheSchema = new Schema(
  {
    user: userRef,

    kind: {
      type: String,
      required: true,
      enum: ["insight", "plan"],
    },

    date: dateStr,

    payload: {
      type: Schema.Types.Mixed,
      required: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

aiCacheSchema.index(
  { user: 1, kind: 1, date: 1 },
  { unique: true }
);

aiCacheSchema.set("toJSON", toJSONOptions);

export const AiCache = mongoose.model("AiCache", aiCacheSchema);
