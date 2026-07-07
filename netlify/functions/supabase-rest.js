function envConfig() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_ANON_KEY;
  if (!url || !key) {
    throw new Error("Missing SUPABASE_URL or SUPABASE_ANON_KEY.");
  }
  return { url: url.replace(/\/$/, ""), key };
}

async function supabase(path, options = {}) {
  const { url, key } = envConfig();
  const response = await fetch(`${url}/rest/v1/${path}`, {
    ...options,
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      Prefer: "return=representation",
      ...(options.headers || {})
    }
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(readableSupabaseError(text, response.status, response.headers.get("content-type") || ""));
  }

  if (response.status === 204) return null;
  return response.json();
}

function readableSupabaseError(text, status, contentType = "") {
  const trimmed = String(text || "").trim();
  const looksHtml = contentType.toLowerCase().includes("text/html") || /^<!doctype/i.test(trimmed) || /^<html/i.test(trimmed);
  if (looksHtml) return `Supabase returned HTML instead of JSON (${status}).`;

  try {
    const parsed = JSON.parse(trimmed);
    return parsed.message || parsed.error_description || parsed.error || `Supabase request failed with ${status}.`;
  } catch {
    return trimmed ? trimmed.slice(0, 240) : `Supabase request failed with ${status}.`;
  }
}

function json(statusCode, body) {
  return {
    statusCode,
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body)
  };
}

module.exports = { json, supabase };
