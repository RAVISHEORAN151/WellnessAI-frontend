import { Schema } from "mongoose";

export const userRef = { type: Schema.Types.ObjectId, ref: "User", required: true };
export const dateStr = { type: String, required: true, match: /^\d{4}-\d{2}-\d{2}$/ };
