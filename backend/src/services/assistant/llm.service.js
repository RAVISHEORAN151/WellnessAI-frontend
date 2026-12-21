import { env } from "../../config/env.js";
import { ApiError } from "../../utils/ApiError.js";

const call = async (messages, maxTokens) => {
  const res = await fetch(env.LLM_URL, {
    method: "POST",
    signal: AbortSignal.timeout(60000), // changed: wait up to 60 seconds
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${env.LLM_API_KEY}`,
    },
    body: JSON.stringify({ model: env.LLM_MODEL, messages, max_tokens: maxTokens }),
  });
  // changed: also print the reason Google sends
  if (!res.ok) throw new Error(`LLM status ${res.status}: ${await res.text()}`);

  const data = await res.json();
  const text = data.choices?.[0]?.message?.content?.trim();
  if (!text) throw new Error("LLM returned no text");
  return text;
};

export const complete = async ({ system, messages, maxTokens = 2000 }) => {
  const all = [{ role: "system", content: system }, ...messages];

  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      return await call(all, maxTokens);
    } catch (err) {
      console.error(`LLM attempt ${attempt} failed: ${err.message}`);
    }
  }
  throw new ApiError(502, "The assistant could not be reached");
};