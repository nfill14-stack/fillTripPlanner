const { json } = require("./supabase-rest");

const DEFAULT_MODEL = process.env.OPENAI_MODEL || "gpt-5.5";

exports.handler = async (event) => {
  try {
    if (event.httpMethod !== "POST") {
      return json(405, { error: "Method not allowed." });
    }

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return json(501, { error: "Missing OPENAI_API_KEY in Netlify environment variables." });
    }

    const { question, context, recentMessages = [] } = JSON.parse(event.body || "{}");
    if (!question?.trim()) return json(400, { error: "Missing question." });

    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: DEFAULT_MODEL,
        input: [
          {
            role: "system",
            content: [
              {
                type: "input_text",
                text: [
                  "You are the friendly planning assistant for the 2026 Fill Family Beach Week app.",
                  "Answer naturally and conversationally, like a helpful family trip coordinator.",
                  "Use only the provided trip context. If something is not in the context, say it has not been added yet.",
                  "For schedule, groceries, meals, and supplies, summarize the live app data and mention families/owners when useful.",
                  "For house questions, answer the exact question first, then add one short helpful detail if relevant.",
                  "Keep answers concise unless the user asks for a list or details."
                ].join(" ")
              }
            ]
          },
          {
            role: "user",
            content: [
              {
                type: "input_text",
                text: JSON.stringify({
                  question,
                  recentMessages,
                  context
                })
              }
            ]
          }
        ]
      })
    });

    const body = await response.json().catch(() => null);
    if (!response.ok) {
      const openaiError = body?.error || {};
      return json(response.status, {
        error: [
          openaiError.message || "OpenAI request failed.",
          openaiError.type ? `type=${openaiError.type}` : "",
          openaiError.code ? `code=${openaiError.code}` : "",
          `status=${response.status}`,
          `model=${DEFAULT_MODEL}`
        ].filter(Boolean).join(" ")
      });
    }

    return json(200, { answer: extractText(body) });
  } catch (error) {
    return json(500, { error: error.message || "Trip chat request failed." });
  }
};

function extractText(body) {
  if (body?.output_text) return body.output_text.trim();
  const parts = body?.output
    ?.flatMap((item) => item.content || [])
    ?.map((content) => content.text || "")
    ?.filter(Boolean);
  return parts?.join("\n").trim() || "I could not generate an answer right now.";
}
