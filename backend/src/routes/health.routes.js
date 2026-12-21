import { Router } from "express";
import { ApiResponse } from "../utils/ApiResponse.js";

const router = Router();

router.get("/", (req, res) =>
  res.json(new ApiResponse(200, { uptime: process.uptime() }, "OK")));

export default router;