import { z } from "zod";

const email = z.string().trim().toLowerCase().pipe(z.email());

export const registerSchema = z.strictObject({
  name: z.string().trim().min(2).max(60),
  email,
  password: z.string().min(8).max(72),
});

export const loginSchema = z.strictObject({
  email,
  password: z.string().min(1),
});