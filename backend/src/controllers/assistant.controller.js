import { ChatMessage } from "../models/chatMessage.model.js";
import { AiCache } from "../models/aiCache.model.js";
import { buildContext } from "../services/assistant/context.js";
import { complete } from "../services/assistant/llm.service.js";
import { SYSTEM_PROMPT, insightPrompt, planPrompt, parsePlan } from "../services/assistant/prompts.js";
import { fallbackInsight, fallbackPlan } from "../services/assistant/fallback.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { today } from "../utils/dates.js";

const URGENT = /suicid|kill myself|self.?harm|chest pain|can'?t breathe/i;
const HELP = "Please contact a doctor or someone you trust now. In an emergency in India, call 112.";

export const reply = asyncHandler(async (req, res) => {
  const user = req.user._id;
  const { text } = req.validated.body;
  let answer = HELP;

  if (!URGENT.test(text)) {
    const [context, history] = await Promise.all([
      buildContext(user),
      ChatMessage.find({ user }).sort({ createdAt: -1 }).limit(10),
    ]);
    answer = await complete({
      system: `${SYSTEM_PROMPT}\nContext: ${JSON.stringify(context)}`,
      messages: [
        ...history.reverse().map((m) => ({ role: m.role, content: m.text })),
        { role: "user", content: text },
      ],
    });
  }

  await ChatMessage.create({ user, role: "user", text });
  await ChatMessage.create({ user, role: "assistant", text: answer.slice(0, 4000) });
  res.json(new ApiResponse(200, { text: answer }));
});

// shared by insight and plan: use today's cache, else ask the model, else fall back
const cached = (kind, prompt, parse, fallback) => asyncHandler(async (req, res) => {
  const key = { user: req.user._id, kind, date: today() };
  if (req.query.refresh !== "1") {
    const hit = await AiCache.findOne(key);
    if (hit) return res.json(new ApiResponse(200, hit.payload));
  }

  const context = await buildContext(req.user._id);
  let payload;
  try {
    const out = await complete({
      system: SYSTEM_PROMPT,
      messages: [{ role: "user", content: prompt(context) }],
    });
    payload = parse(out);
  } catch {
    return res.json(new ApiResponse(200, fallback(context)));
  }

  await AiCache.findOneAndUpdate(key, { $set: { payload } }, { upsert: true });
  res.json(new ApiResponse(200, payload));
});

export const getInsight = cached("insight", insightPrompt,
  (text) => ({ text }), (ctx) => ({ text: fallbackInsight(ctx) }));
export const getPlan = cached("plan", planPrompt,
  (text) => ({ items: parsePlan(text) }), (ctx) => ({ items: fallbackPlan(ctx) }));

export const getHistory = asyncHandler(async (req, res) => {
  const items = await ChatMessage.find({ user: req.user._id }).sort({ createdAt: -1 }).limit(50);
  res.json(new ApiResponse(200, items.reverse()));
});

export const clearHistory = asyncHandler(async (req, res) => {
  await ChatMessage.deleteMany({ user: req.user._id });
  res.json(new ApiResponse(200, null, "History cleared"));
});