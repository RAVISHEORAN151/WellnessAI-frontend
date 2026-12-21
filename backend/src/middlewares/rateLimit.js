import { rateLimit } from "express-rate-limit";

const make = (limit, extra = {}) =>
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit,
    standardHeaders: true,
    legacyHeaders: false,
    message: { statusCode: 429, data: null, message: "Too many requests, try later", success: false },
    ...extra,
  });

export const globalLimiter = make(300);
export const authLimiter = make(10);

export const assistantLimiter = make(20, {
  keyGenerator: (req) => req.user._id.toString(),
});