import { z } from "zod";
import { today } from "../utils/dates.js";

const obj = z.strictObject;
const num = (min, max) => z.number().min(min).max(max);
const date = z.iso.date().refine((d) => d <= today(), "Date cannot be in the future");
const halfHours = num(0.5, 24).multipleOf(0.5);

export const idParam = obj({ id: z.string().regex(/^[a-f\d]{24}$/i, "Invalid id") });
export const dateParam = obj({ date });
export const listQuery = obj({
  date: date.optional(), from: date.optional(), to: date.optional(), type: z.string().optional(),
});

export const profile = obj({
  profileName: z.string().trim().min(1).max(40),
  role: z.string().trim().max(40).optional(),
});
export const targets = obj({
  steps: num(0, 100000), sleepHours: halfHours, waterGlasses: num(1, 20),
  calories: num(500, 10000), exerciseMin: num(0, 600),
}).partial();
export const accountDelete = obj({ password: z.string().min(1) });
export const password = obj({ oldPassword: z.string().min(1), newPassword: z.string().min(8).max(72) });

const steps = num(0, 100000).int();
const water = num(0, 20).int();
const sleep = {
  sleepHours: halfHours,
  sleepQuality: num(1, 5).int(),
  bedtime: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/),
};
export const log = obj({ steps, waterGlasses: water, ...sleep }).partial();
export const stepsBody = obj({ steps });
export const sleepBody = obj(sleep);
export const waterBody = z.union([obj({ glasses: water }), obj({ delta: z.union([z.literal(1), z.literal(-1)]) })]);

const workout = obj({
  type: z.enum(["Walk", "Run", "Gym", "Yoga", "Cycling"]),
  minutes: num(5, 300).int(),
  date,
  notes: z.string().trim().max(120).optional(),
  calories: num(0, 5000).optional(),
});
const meal = obj({
  type: z.enum(["Breakfast", "Lunch", "Dinner", "Snacks"]),
  name: z.string().trim().min(1).max(80),
  calories: num(0, 5000),
  protein: num(0, 1000).optional(),
  carbs: num(0, 1000).optional(),
  fat: num(0, 1000).optional(),
  date,
});

const limits = { steps: 100000, sleepHours: 24, waterGlasses: 20, exerciseMin: 600 };
const goalFields = obj({
  title: z.string().trim().min(1).max(60),
  metric: z.enum(Object.keys(limits)),
  target: num(0.5, 100000),
});
const withinLimit = (g) => !g.metric || !g.target || g.target <= limits[g.metric];

export const workoutBody = workout;
export const workoutUpdate = workout.partial();
export const mealList = z.array(meal).min(1).max(20);
export const mealUpdate = meal.partial();
export const goalBody = goalFields.refine(withinLimit, "Target is too high");
export const goalUpdate = goalFields.partial().refine(withinLimit, "Target is too high");

export const replyBody = obj({ text: z.string().trim().min(1).max(500) });

// z.object drops extra keys such as the browser's id
const list = (schema) => z.array(z.object(schema.shape)).max(1000).optional();
export const importBody = z.object({
  logs: list(obj({ date, steps: steps.optional(), waterGlasses: water.optional(),
    sleepHours: num(0, 24).optional(), sleepQuality: num(0, 5).optional(), bedtime: z.string().optional() })),
  workouts: list(workout),
  meals: list(meal),
  goals: list(goalFields),
});