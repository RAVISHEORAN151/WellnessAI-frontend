import { Router } from "express";
import { register, login, refresh, logout, me } from "../controllers/auth.controller.js";
import { validate } from "../middlewares/validate.js";
import { verifyJWT } from "../middlewares/verifyJWT.js";
import { authLimiter } from "../middlewares/rateLimit.js";
import { registerSchema, loginSchema } from "../validators/auth.js";

const router = Router();

router.post("/register", authLimiter, validate(registerSchema), register);
router.post("/login", authLimiter, validate(loginSchema), login);
router.post("/refresh", refresh);
router.post("/logout", verifyJWT, logout);
router.get("/me", verifyJWT, me);

export default router;