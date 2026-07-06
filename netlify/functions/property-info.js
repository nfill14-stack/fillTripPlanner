const ALLOWED_HOSTS = new Set(["reservations.elliottrealty.com"]);

exports.handler = async (event) => {
  try {
    const target = new URL(event.queryStringParameters?.url || "");
    if (!ALLOWED_HOSTS.has(target.hostname)) {
      return json(400, { error: "This importer only allows the Elliott Realty reservation site." });
    }

    const response = await fetch(target.toString(), {
      headers: {
        "user-agent": "Fill Family Beach Week Planner/1.0",
        accept: "text/html,application/xhtml+xml"
      }
    });

    if (!response.ok) {
      return json(response.status, { error: `Listing request failed with ${response.status}.` });
    }

    const html = await response.text();
    const text = cleanText(html);
    const facts = extractFacts(text, html, target.toString());
    return json(200, facts);
  } catch (error) {
    return json(500, { error: error.message || "Property import failed." });
  }
};

function json(statusCode, body) {
  return {
    statusCode,
    headers: {
      "content-type": "application/json",
      "cache-control": "public, max-age=3600"
    },
    body: JSON.stringify(body)
  };
}

function cleanText(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, " ")
    .trim();
}

function extractFacts(text, html, sourceUrl) {
  const title = matchText(html, /<title[^>]*>([\s\S]*?)<\/title>/i) || "Carolina Sunrise";
  const address = matchText(text, /(\d{2,6}\s+[A-Za-z0-9 .'-]+,\s*North Myrtle Beach,\s*SC\s*\d{5})/i);
  const bedrooms = labelMatch(text, ["Bedrooms", "Bedroom", "Beds", "BR"]);
  const bathrooms = labelMatch(text, ["Bathrooms", "Bathroom", "Baths", "BA"]);
  const sleeps = labelMatch(text, ["Sleeps", "Occupancy", "Guests"]);
  const amenities = extractAmenities(text);

  const snippets = [
    address ? `Address: ${address}.` : "",
    bedrooms ? `${bedrooms}.` : "",
    bathrooms ? `${bathrooms}.` : "",
    sleeps ? `${sleeps}.` : "",
    amenities.length ? `Amenities found: ${amenities.slice(0, 8).join(", ")}.` : ""
  ].filter(Boolean);

  return {
    title: stripEntities(title),
    sourceUrl,
    address,
    bedrooms,
    bathrooms,
    sleeps,
    amenities,
    summary: snippets.length
      ? snippets.join(" ")
      : "The importer reached the listing, but the page did not expose address or room details in an easy-to-parse format. Open the listing and paste the key details into General Info."
  };
}

function labelMatch(text, labels) {
  for (const label of labels) {
    const direct = matchText(text, new RegExp(`(?:${label})\\s*:?\\s*(\\d+(?:\\.\\d+)?)`, "i"));
    if (direct) return `${label}: ${direct}`;

    const reversed = matchText(text, new RegExp(`(\\d+(?:\\.\\d+)?)\\s*(?:${label})`, "i"));
    if (reversed) return `${label}: ${reversed}`;
  }
  return "";
}

function extractAmenities(text) {
  const candidates = [
    "Pool",
    "Private Pool",
    "Elevator",
    "Hot Tub",
    "Oceanfront",
    "Ocean View",
    "Wi-Fi",
    "Washer",
    "Dryer",
    "Grill",
    "Game Room",
    "Pet Friendly",
    "Parking",
    "Balcony"
  ];
  const normalized = text.toLowerCase();
  return candidates.filter((candidate) => normalized.includes(candidate.toLowerCase()));
}

function matchText(text, regex) {
  const match = text.match(regex);
  return match ? stripEntities(match[1]).trim() : "";
}

function stripEntities(value) {
  return String(value)
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, " ")
    .trim();
}
