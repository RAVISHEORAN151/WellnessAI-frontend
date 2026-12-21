import "dotenv/config";
import { z } from "zod";

export const env = z.object({
  PORT: z.coerce.number().default(8001),
  NODE_ENV: z.string().default("development"),
  CORS_ORIGIN: z.string().min(1),
  MONGODB_URI: z.string().min(1),

  // Tokens 
  ACCESS_TOKEN_SECRET: z.string().min(32),
  ACCESS_TOKEN_EXPIRY: z.string().default("15m"),
  REFRESH_TOKEN_SECRET: z.string().min(32),
  REFRESH_TOKEN_EXPIRY: z.string().default("7d"),

  // Cloudinary 
  CLOUDINARY_CLOUD_NAME: z.string().optional(),
  CLOUDINARY_API_KEY: z.string().optional(),
  CLOUDINARY_API_SECRET: z.string().optional(),

  // AI assistant 
  LLM_PROVIDER: z.string().optional(),
  LLM_MODEL: z.string().optional(),
  LLM_API_KEY: z.string().optional(),
  LLM_URL: z.string().optional(),
}).parse(process.env);