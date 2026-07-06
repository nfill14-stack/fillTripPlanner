const { json, supabase } = require("./supabase-rest");

exports.handler = async (event) => {
  try {
    if (event.httpMethod === "GET") {
      const rows = await supabase("planner_items?select=*&order=day.asc,title.asc");
      return json(200, rows);
    }

    if (event.httpMethod === "POST") {
      const item = JSON.parse(event.body || "{}");
      const rows = await supabase("planner_items?on_conflict=id", {
        method: "POST",
        headers: { Prefer: "resolution=merge-duplicates,return=representation" },
        body: JSON.stringify(item)
      });
      return json(200, rows?.[0] || item);
    }

    if (event.httpMethod === "DELETE") {
      const id = event.queryStringParameters?.id;
      if (!id) return json(400, { error: "Missing id." });
      await supabase(`planner_items?id=eq.${encodeURIComponent(id)}`, { method: "DELETE" });
      return { statusCode: 204, body: "" };
    }

    return json(405, { error: "Method not allowed." });
  } catch (error) {
    return json(500, { error: error.message || "Planner items request failed." });
  }
};
