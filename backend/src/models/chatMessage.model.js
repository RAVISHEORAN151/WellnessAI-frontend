
import mongoose, { Schema } from "mongoose";

import { userRef } from "./fields.js";
import { toJSONOptions } from "../utils/toJSON.js";

const chatMessageSchema = new Schema(
  {
    user: userRef,

    role: {
      type: String,
      required: true,
      enum: ["user", "assistant"],
    },

    text: {
      type: String,
      required: true,
      maxlength: 4000,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

chatMessageSchema.index({ user: 1, createdAt: -1 });

chatMessageSchema.index(
  { createdAt: 1 },
  { expireAfterSeconds: 60 * 60 * 24 * 90 }
);

chatMessageSchema.set("toJSON", toJSONOptions);

export const ChatMessage = mongoose.model(
  "ChatMessage",
  chatMessageSchema
);
