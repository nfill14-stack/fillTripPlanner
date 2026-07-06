const { json } = require("./supabase-rest");

exports.handler = async () => {
  const hasUrl = Boolean(process.env.SUPABASE_URL);
  const hasAnonKey = Boolean(process.env.SUPABASE_ANON_KEY);

  return json(200, {
    ok: true,
    supabaseConfigured: hasUrl && hasAnonKey,
    hasSupabaseUrl: hasUrl,
    hasSupabaseAnonKey: hasAnonKey
  });
};
