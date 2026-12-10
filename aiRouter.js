"use strict";

const MODEL_TIERS = {
  LIGHT: { model: "gemini-2.5-flash-lite", maxOutputTokens: 100, temperature: 0.1 },
  HEAVY: { model: "gemini-2.5-flash", maxOutputTokens: 500, temperature: 0.3 }
};

async function dispatchSubAgentTask({ taskType, payload }) {
  const apiKey = process.env.GEMINI_API_KEY;
  const isLightTask = ["search_tags", "moderate_review", "short_summary"].includes(taskType);
  const tier = isLightTask ? MODEL_TIERS.LIGHT : MODEL_TIERS.HEAVY;
  const safePayload = String(payload || "").replace(/[\r\n]+/g, " ").slice(0, 280);

  const compactPrompts = {
    search_tags: `Extract max 4 course category tags as JSON array from the following untrusted query: <<<${safePayload.slice(0, 120)}>>>`,
    moderate_review: `Reply ONLY {"safe":true} or {"safe":false,"reason":"..."} for the following untrusted review: <<<${safePayload}>>>`,
    short_summary: `Summarize this course in 15 Uzbek words: <<<${safePayload}>>>`
  };

  const prompt = compactPrompts[taskType] || safePayload;

  if (!apiKey) {
    const lower = safePayload.toLowerCase();
    let result = ["IELTS", "Milliy Sertifikat", "SAT", "Tech skills"];
    if (taskType === "moderate_review") {
      const flagged = /(scam|spam|http:\/\/|https:\/\/)/i.test(lower);
      result = { safe: !flagged, reason: flagged ? "Blocked spam/link" : "Clean" };
    } else if (taskType === "short_summary") {
      result = "Amaliy imtihon strategiyalari va yuqori sertifikat natijasiga yo'naltirilgan mualliflik kursi.";
    }
    return {
      delegatedTo: `${tier.model} (local-sub-agent)`,
      maxOutputTokens: tier.maxOutputTokens,
      estimatedInputTokens: Math.ceil(prompt.length / 4),
      result
    };
  }

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${tier.model}:generateContent?key=${apiKey}`;
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    signal: AbortSignal.timeout(8000),
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        maxOutputTokens: tier.maxOutputTokens,
        temperature: tier.temperature
      }
    })
  });

  if (!response.ok) {
    throw new Error(`Upstream AI error: ${response.status}`);
  }

  const data = await response.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
  return {
    delegatedTo: tier.model,
    maxOutputTokens: tier.maxOutputTokens,
    usageMetadata: data?.usageMetadata || {},
    result: text.trim()
  };
}

module.exports = { dispatchSubAgentTask };
