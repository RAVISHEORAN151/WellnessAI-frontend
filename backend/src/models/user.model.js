import mongoose, { Schema } from "mongoose";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { env } from "../config/env.js";

const userSchema = new Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      minlength: [2, "Name must contain at least 2 characters"],
      maxlength: [60, "Name cannot exceed 60 characters"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      maxlength: [254, "Email cannot exceed 254 characters"],
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Please enter a valid email address"],
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [8, "Password must contain at least 8 characters"],
      select: false,
    },
    profileName: { 
        type: String, 
        default: "", 
        trim: true, 
        maxlength: 40 
    },
    role: { type: String, default: "", trim: true, maxlength: 40 },
    avatar: { 
        type: String,
        default: "" 
    },
    targets: {
      steps: { type: Number, default: 10000 },
      sleepHours: { type: Number, default: 8 },
      waterGlasses: { type: Number, default: 8 },
      calories: { type: Number, default: 2200 },
      exerciseMin: { type: Number, default: 45 },
    },
    refreshToken: { 
        type: String, 
        default: null, 
        select: false 
    },
  },
  { timestamps: true, versionKey: false }
);

userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  this.password = await bcrypt.hash(this.password, 10);
});

userSchema.methods.isPasswordCorrect = function (password) {
  return bcrypt.compare(password, this.password);
};

userSchema.methods.generateAccessToken = function () {
  return jwt.sign({ _id: this._id }, env.ACCESS_TOKEN_SECRET, {
    expiresIn: env.ACCESS_TOKEN_EXPIRY,
  });
};

userSchema.methods.generateRefreshToken = function () {
  return jwt.sign({ _id: this._id }, env.REFRESH_TOKEN_SECRET, {
    expiresIn: env.REFRESH_TOKEN_EXPIRY,
  });
};

userSchema.set("toJSON", {
  transform: (_, r) => {
    r.id = r._id;
    delete r._id;
    delete r.password;
    delete r.refreshToken;
  },
});

export const User = mongoose.model("User", userSchema);