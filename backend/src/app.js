import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import mongoSanitize from "express-mongo-sanitize";
import { env } from "./config/env.js";
import healthRouter from "./routes/health.routes.js";
import authRouter from "./routes/auth.routes.js";
import apiRouter from "./routes/api.routes.js";
import { globalLimiter } from "./middlewares/rateLimit.js";
import { notFound, errorHandler } from "./middlewares/errorHandler.js";

export const app = express();

app.use(helmet());
app.use(
  cors({
    origin: (origin, callback) => {
      const allowedOrigins = [
        "https://wellness-ai-frontend.vercel.app",
      ];

      const isVercelPreview =
        /^https:\/\/wellness-ai-frontend-[a-z0-9-]+-hemant-sheoran\.vercel\.app$/.test(
          origin || ""
        );

      if (!origin || allowedOrigins.includes(origin) || isVercelPreview) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
  })
);
app.use("/api/v1/data/import", express.json({ limit: "2mb" }));
app.use(express.json({ limit: "10kb" }));
app.use(cookieParser());
app.use((req, res, next) => {
  if (req.body) mongoSanitize.sanitize(req.body);
  next();
});
app.use(globalLimiter);

// order matters: apiRouter requires login, so it comes last
app.use("/api/v1/health", healthRouter);
app.use("/api/v1/auth", authRouter);
app.use("/api/v1", apiRouter);

app.use(notFound);
app.use(errorHandler);