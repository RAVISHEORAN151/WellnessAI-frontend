import { DailyLog } from "../models/dailyLog.model.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const upsert = (user, date, update, extra = {}) =>
  DailyLog.findOneAndUpdate({ user, date }, update,
    { returnDocument: "after", upsert: true, runValidators: true, ...extra });

const save = (getFields) => asyncHandler(async (req, res) => {
  const log = await upsert(req.user._id, req.validated.params.date,
    { $set: getFields(req.validated.body) });
  res.json(new ApiResponse(200, log, "Saved"));
});

export const upsertLog = save((body) => body);
export const setSteps = save(({ steps }) => ({ steps }));
export const logSleep = save((body) => body);
export const clearSleep = save(() => ({ sleepHours: 0, sleepQuality: 0, bedtime: "" }));

export const setWater = asyncHandler(async (req, res) => {
  const { date } = req.validated.params;
  const { glasses, delta } = req.validated.body;

  const log = delta === undefined
    ? await upsert(req.user._id, date, { $set: { waterGlasses: glasses } })
    : await upsert(req.user._id, date, [{ $set: { waterGlasses: {
        $min: [20, { $max: [0, { $add: [{ $ifNull: ["$waterGlasses", 0] }, delta] }] }],
      } } }], { updatePipeline: true });

  res.json(new ApiResponse(200, log, "Saved"));
});

export const listLogs = asyncHandler(async (req, res) => {
  const { from, to } = req.validated.query;
  const filter = { user: req.user._id };
  if (from || to) filter.date = { ...(from && { $gte: from }), ...(to && { $lte: to }) };
  res.json(new ApiResponse(200, await DailyLog.find(filter).sort({ date: 1 })));
});

export const getLog = asyncHandler(async (req, res) => {
  const { date } = req.validated.params;
  const log = await DailyLog.findOne({ user: req.user._id, date });
  res.json(new ApiResponse(200, log ??
    { date, steps: 0, waterGlasses: 0, sleepHours: 0, sleepQuality: 0, bedtime: "" }));
});