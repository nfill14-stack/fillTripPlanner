const { json, supabase } = require("./supabase-rest");

const STATE_KEY = "memory_board";

exports.handler = async (event) => {
  try {
    if (event.httpMethod === "GET") {
      const rows = await supabase(`app_state?key=eq.${STATE_KEY}&select=data`);
      return json(200, rows?.[0]?.data || { quotes: [] });
    }

    if (event.httpMethod === "POST") {
      const data = JSON.parse(event.body || "{}");
      const rows = await supabase("app_state?on_conflict=key", {
        method: "POST",
        headers: { Prefer: "resolution=merge-duplicates,return=representation" },
        body: JSON.stringify({
          key: STATE_KEY,
          data,
          updated_at: new Date().toISOString()
        })
      });
      return json(200, rows?.[0]?.data || data);
    }

    return json(405, { error: "Method not allowed." });
  } catch (error) {
    return json(500, { error: error.message || "Memory board request failed." });
  }
};
