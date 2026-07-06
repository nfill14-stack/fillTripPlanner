# Fill Family Beach Week

A Netlify-ready planner for 2026 Fill Family Beach Week in North Myrtle Beach, July 20-24.

## Run locally

Open `index.html` directly, or run a static server:

```powershell
npx serve .
```

The property importer is a Netlify Function, so it works after Netlify deploy or when running with Netlify Dev:

```powershell
netlify dev
```

## Supabase setup on Netlify

The app works immediately with `localStorage` in a plain local preview. On Netlify, Supabase is driven by Functions so the URL and anon key stay out of the browser UI.

1. Create a Supabase project.
2. Run `supabase-schema.sql` in the SQL editor.
3. In Netlify, add environment variables:
   `SUPABASE_URL`
   `SUPABASE_ANON_KEY`
4. Redeploy the site.

The Settings page only shows connection status and a reload button. It never asks users for Supabase credentials.

The schema includes `app_state`, which stores editable shared JSON such as the General Info house details and Memory Lane quote board used by the app.
It also includes `quantity` and `completed` columns on `planner_items` for grocery and supply tracking.

## AI trip chat

The homepage chat uses a Netlify Function for natural-language AI answers when these environment variables are set:

`OPENAI_API_KEY`

Optional:

`OPENAI_MODEL` defaults to `gpt-5.5`.

If `OPENAI_API_KEY` is missing, the app falls back to a local rule-based answer so the chat still works, but it will not be as flexible as the AI version.

If deployed changes still do not sync:

1. Open `Settings`.
2. Click `Check backend`.
3. If it says an env var is missing, confirm both variables are set for the deployed site context and redeploy.
4. If it connects but meals still do not appear, check the database rows have `type = meal`. Meals with a blank or unexpected `day` now appear in the app under `Unscheduled`.

## Property page chat import

The browser cannot reliably fetch the Elliott Realty listing directly because most rental sites block cross-site page reads. The app includes `netlify/functions/property-info.js` so Netlify can fetch the public listing server-side, parse address/room/amenity details, and add them to the chat knowledge.
