import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const crud = (Model) => ({
  list: asyncHandler(async (req, res) => {
    const { date, from, to, type } = req.validated.query;
    const filter = { user: req.user._id, ...(type && { type }) };
    if (date) filter.date = date;
    else if (from || to) filter.date = { ...(from && { $gte: from }), ...(to && { $lte: to }) };
    const items = await Model.find(filter).sort({ date: -1, createdAt: -1 });
    res.json(new ApiResponse(200, items));
  }),

  update: asyncHandler(async (req, res) => {
    const item = await Model.findOneAndUpdate(
      { _id: req.validated.params.id, user: req.user._id },
      { $set: req.validated.body },
      { returnDocument: "after", runValidators: true });
    if (!item) throw new ApiError(404, "Not found");
    res.json(new ApiResponse(200, item, "Updated"));
  }),

  remove: asyncHandler(async (req, res) => {
    const item = await Model.findOneAndDelete({ _id: req.validated.params.id, user: req.user._id });
    if (!item) throw new ApiError(404, "Not found");
    res.json(new ApiResponse(200, null, "Deleted"));
  }),
});