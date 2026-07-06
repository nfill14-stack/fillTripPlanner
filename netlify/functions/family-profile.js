const { json, supabase } = require("./supabase-rest");

exports.handler = async (event) => {
  try {
    if (event.httpMethod !== "POST") return json(405, { error: "Method not allowed." });

    const profile = JSON.parse(event.body || "{}");
    if (!profile.name) return json(400, { error: "Missing profile name." });

    const rows = await supabase("family_profiles?on_conflict=name", {
      method: "POST",
      headers: { Prefer: "resolution=merge-duplicates,return=representation" },
      body: JSON.stringify(profile)
    });

    return json(200, rows?.[0] || profile);
  } catch (error) {
    return json(500, { error: error.message || "Family profile request failed." });
  }
};
