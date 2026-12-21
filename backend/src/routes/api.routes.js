import { Router } from "express";
import * as users from "../controllers/users.controller.js";
import * as logs from "../controllers/logs.controller.js";
import * as workouts from "../controllers/workouts.controller.js";
import * as meals from "../controllers/meals.controller.js";
import * as goals from "../controllers/goals.controller.js";
import * as stats from "../controllers/stats.controller.js";
import * as ai from "../controllers/assistant.controller.js";
import * as data from "../controllers/data.controller.js";
import { verifyJWT } from "../middlewares/verifyJWT.js";
import { validate } from "../middlewares/validate.js";
import { upload } from "../middlewares/upload.js";
import { assistantLimiter } from "../middlewares/rateLimit.js";
import * as v from "../validators/index.js";

const r = Router();
r.use(verifyJWT);

const body = (s) => validate(s, "body");
const id = validate(v.idParam, "params");
const day = validate(v.dateParam, "params");
const query = validate(v.listQuery, "query");

r.get("/users/me", users.getProfile);
r.delete("/users/me", body(v.accountDelete), users.deleteAccount);
r.patch("/users/me", body(v.profile), users.updateProfile);
r.patch("/users/me/targets", body(v.targets), users.updateTargets);
r.post("/users/me/avatar", upload.single("avatar"), users.uploadAvatar);
r.patch("/auth/password", body(v.password), users.changePassword);

r.get("/logs", query, logs.listLogs);
r.get("/logs/:date", day, logs.getLog);
r.put("/logs/:date", day, body(v.log), logs.upsertLog);
r.put("/logs/:date/steps", day, body(v.stepsBody), logs.setSteps);
r.put("/logs/:date/water", day, body(v.waterBody), logs.setWater);
r.put("/logs/:date/sleep", day, body(v.sleepBody), logs.logSleep);
r.delete("/logs/:date/sleep", day, logs.clearSleep);

r.get("/workouts", query, workouts.listWorkouts);
r.post("/workouts", body(v.workoutBody), workouts.addWorkout);
r.patch("/workouts/:id", id, body(v.workoutUpdate), workouts.updateWorkout);
r.delete("/workouts/:id", id, workouts.deleteWorkout);

r.get("/meals", query, meals.listMeals);
r.post("/meals", body(v.mealList), meals.addMeals);
r.patch("/meals/:id", id, body(v.mealUpdate), meals.updateMeal);
r.delete("/meals/:id", id, meals.deleteMeal);

r.get("/goals", goals.listGoals);
r.post("/goals", body(v.goalBody), goals.addGoal);
r.patch("/goals/:id", id, body(v.goalUpdate), goals.updateGoal);
r.delete("/goals/:id", id, goals.deleteGoal);

r.get("/stats/today", stats.getToday);
r.get("/stats/last7", stats.getLast7);
r.get("/stats/weekly-summary", stats.getWeeklySummary);
r.get("/stats/streaks", stats.getStreaks);

r.post("/assistant/reply", assistantLimiter, body(v.replyBody), ai.reply);
r.get("/assistant/insight", assistantLimiter, ai.getInsight);
r.get("/assistant/plan", assistantLimiter, ai.getPlan);
r.get("/assistant/history", ai.getHistory);
r.delete("/assistant/history", ai.clearHistory);

r.post("/data/import", body(v.importBody), data.importData);
r.post("/data/demo", data.addDemo);
r.delete("/data/reset", data.resetData);

export default r;