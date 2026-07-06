const FAMILIES = [
  "Nana and Dziadzia",
  "Nick and Lauren",
  "Danny and Jordi",
  "Cassie and Andy",
  "Kenny and Kelly"
];

const DAYS = [
  "Sunday, July 19",
  "Monday, July 20",
  "Tuesday, July 21",
  "Wednesday, July 22",
  "Thursday, July 23",
  "Friday, July 24"
];

const MEALS = ["Breakfast", "Lunch", "Dinner", "Snack"];

const STORE_KEY = "fill-family-beach-week-state-v1";
const USER_KEY = "fill-family-beach-week-user";
const PROPERTY_KEY = "fill-family-beach-week-property";
const PROPERTY_URL = "https://reservations.elliottrealty.com/house/carolina-sunrise/";

const seedItems = [
  {
    id: "meal-sun-dinner",
    type: "meal",
    day: "Sunday, July 19",
    meal: "Dinner",
    title: "Arrival night easy dinner",
    details: "Keep it simple while everyone settles in. Pizza, sandwiches, or a grocery pickup meal.",
    owner: "",
    status: "Needs family signup",
    created_by: "Planner"
  },
  {
    id: "meal-mon-dinner",
    type: "meal",
    day: "Monday, July 20",
    meal: "Dinner",
    title: "Beach house dinner",
    details: "Open slot for a family to claim.",
    owner: "",
    status: "Needs family signup",
    created_by: "Planner"
  },
  {
    id: "grocery-paper",
    type: "grocery",
    title: "Paper plates, napkins, cups",
    category: "House basics",
    bring_or_buy: "Buy there",
    owner: "",
    status: "Unclaimed",
    details: "Good first grocery run item."
  },
  {
    id: "grocery-coffee",
    type: "grocery",
    title: "Coffee, filters, creamer",
    category: "Breakfast",
    bring_or_buy: "Buy there",
    owner: "",
    status: "Unclaimed",
    details: "Add favorite creamer notes here."
  },
  {
    id: "supply-chairs",
    type: "supply",
    title: "Beach chairs",
    category: "Beach",
    bring_or_buy: "Bring",
    owner: "",
    status: "Unclaimed",
    details: "Tag who can bring extras."
  },
  {
    id: "supply-games",
    type: "supply",
    title: "Cards and rainy-day games",
    category: "House",
    bring_or_buy: "Bring",
    owner: "",
    status: "Unclaimed",
    details: "Good shared supply for evenings."
  },
  {
    id: "event-church",
    type: "schedule_note",
    day: "Sunday, July 19",
    title: "Church at Our Lady Star of the Sea",
    details: "North Myrtle Beach Catholic church stop. Verify Mass time before the trip.",
    category: "Pinned activity",
    owner: "Everyone",
    status: "Pinned",
    created_by: "Planner"
  },
  {
    id: "event-checkin",
    type: "schedule_note",
    day: "Monday, July 20",
    title: "Beach week begins",
    details: "Arrive, unpack, make the first grocery run, and get settled at Carolina Sunrise.",
    category: "Pinned activity",
    owner: "Everyone",
    status: "Pinned",
    created_by: "Planner"
  }
];

const knowledgeBase = [
  {
    title: "Trip dates",
    keywords: ["date", "when", "week", "july", "arrive", "leave"],
    answer: "Beach Week is planned for the week of July 20-24, 2026 in North Myrtle Beach. The planner also includes Sunday, July 19 as an arrival/church prep day."
  },
  {
    title: "Families",
    keywords: ["who", "family", "families", "people", "users"],
    answer: `The family groups are ${FAMILIES.join("; ")}. Use the selector at the top to switch families any time.`
  },
  {
    title: "Beach property",
    keywords: ["house", "property", "carolina", "sunrise", "elliott", "rental", "address"],
    answer: "The beach property is Carolina Sunrise through Elliott Realty. The info page stores the Elliott Realty link you shared and can be expanded with address, access, parking, and check-in details."
  },
  {
    title: "Church",
    keywords: ["church", "mass", "lady", "star", "sea", "sunday"],
    answer: "Sunday is preloaded with church at Our Lady Star of the Sea in North Myrtle Beach. Use the directions link on the Info page, and verify the exact Mass time closer to the trip."
  },
  {
    title: "Meals",
    keywords: ["meal", "dinner", "breakfast", "lunch", "food", "cook"],
    answer: "The Meal Plan page has day-by-day meals. Families can sign up for open meals, add new meals, and edit details."
  },
  {
    title: "Groceries",
    keywords: ["grocery", "groceries", "shopping", "buy", "bring", "store"],
    answer: "The Grocery List page separates what to buy there from what to bring. Claim an item to tag it with your family."
  },
  {
    title: "Packing",
    keywords: ["packing", "supplies", "chairs", "umbrella", "towels"],
    answer: "The Supplies Packing page tracks general beach and house supplies. Each item can be marked Bring or Buy there and claimed by a family."
  },
  {
    title: "Schedule",
    keywords: ["schedule", "events", "activity", "activities", "recommend", "suggest"],
    answer: "The Weekly Schedule page is for pinned activities and family suggestions. Suggested edits are tagged with whoever added them."
  }
];

const state = {
  view: "home",
  user: localStorage.getItem(USER_KEY) || "",
  items: [],
  filters: {
    meals: "all",
    grocery: "all",
    supply: "all"
  },
  property: safeJson(localStorage.getItem(PROPERTY_KEY), null),
  chat: [
    {
      role: "assistant",
      text: "Ask me about dates, families, the house, meals, groceries, packing, church, or the weekly schedule."
    }
  ],
  backendStatus: "checking",
  backendError: "",
  syncing: false
};

const app = document.getElementById("app");

function safeJson(value, fallback) {
  try {
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function uid(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

async function backendRequest(path, options = {}) {
  const response = await fetch(`/.netlify/functions/${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {})
    }
  });
  if (!response.ok) {
    const text = await response.text();
    throw new Error(readableBackendError(text, response.status));
  }

  if (response.status === 204) return null;
  return response.json();
}

function readableBackendError(text, status) {
  try {
    const parsed = JSON.parse(text);
    return parsed.error || parsed.message || `Backend request failed with ${status}`;
  } catch {
    return text?.startsWith("<!doctype") || text?.startsWith("<html")
      ? `Netlify Function route was not found or returned HTML instead of JSON (${status}).`
      : text || `Backend request failed with ${status}`;
  }
}

function shouldAttemptBackend() {
  const host = window.location.hostname;
  return state.backendStatus === "connected" || !["", "localhost", "127.0.0.1"].includes(host);
}

async function loadItems() {
  try {
    state.syncing = true;
    state.backendError = "";
    render();
    const rows = await backendRequest("planner-items");
    state.items = rows.length ? rows : seedItems;
    state.backendStatus = "connected";
    saveLocal();
    return;
  } catch (error) {
    state.backendStatus = "local";
    state.backendError = error.message;
  } finally {
    state.syncing = false;
  }

  const local = safeJson(localStorage.getItem(STORE_KEY), null);
  state.items = Array.isArray(local?.items) && local.items.length ? local.items : [...seedItems];
}

function saveLocal() {
  localStorage.setItem(STORE_KEY, JSON.stringify({ items: state.items }));
}

function saveProperty(property) {
  state.property = property;
  localStorage.setItem(PROPERTY_KEY, JSON.stringify(property));
}

async function saveItem(item) {
  item.updated_by = state.user || "Unknown family";
  item.updated_at = new Date().toISOString();

  const index = state.items.findIndex((candidate) => candidate.id === item.id);
  if (index >= 0) state.items[index] = item;
  else state.items.unshift(item);
  saveLocal();
  render();

  if (shouldAttemptBackend()) {
    try {
      await backendRequest("planner-items", {
        method: "POST",
        body: JSON.stringify(item)
      });
      state.backendStatus = "connected";
      state.backendError = "";
    } catch (error) {
      state.backendStatus = "local";
      state.backendError = error.message;
      alert(`Saved locally, but Supabase did not accept the change yet.\n\n${error.message}`);
    }
  }
}

async function deleteItem(id) {
  state.items = state.items.filter((item) => item.id !== id);
  saveLocal();
  render();

  if (shouldAttemptBackend()) {
    try {
      await backendRequest(`planner-items?id=${encodeURIComponent(id)}`, { method: "DELETE" });
      state.backendStatus = "connected";
      state.backendError = "";
    } catch (error) {
      state.backendStatus = "local";
      state.backendError = error.message;
      alert(`Deleted locally, but Supabase did not sync the delete yet.\n\n${error.message}`);
    }
  }
}

function setUser(user) {
  state.user = user;
  localStorage.setItem(USER_KEY, user);
  if (shouldAttemptBackend() && user) {
    backendRequest("family-profile", {
      method: "POST",
      body: JSON.stringify({ name: user, last_seen_at: new Date().toISOString() })
    }).catch(() => {});
  }
  render();
}

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function render() {
  app.innerHTML = `
    <div class="shell">
      ${renderTopbar()}
      ${renderNav()}
      <main class="main">${renderView()}</main>
    </div>
  `;
  bindEvents();
}

function renderTopbar() {
  return `
    <header class="topbar">
      <div class="brand">
        <div class="brand-mark">FF</div>
        <div>
          <h1>2026 Fill Family Beach Week</h1>
          <span>North Myrtle Beach · July 20-24, 2026</span>
        </div>
      </div>
      <label class="user-switcher">
        <span class="muted">Family</span>
        <select id="userSelect">
          <option value="">Select family</option>
          ${FAMILIES.map((family) => `<option ${family === state.user ? "selected" : ""}>${family}</option>`).join("")}
        </select>
      </label>
    </header>
  `;
}

function renderNav() {
  const views = [
    ["home", "Home"],
    ["info", "General Info"],
    ["meals", "Meal Plan"],
    ["groceries", "Groceries"],
    ["supplies", "Supplies Packing"],
    ["schedule", "Weekly Schedule"],
    ["settings", "Settings"]
  ];
  return `
    <nav class="nav">
      ${views.map(([id, label]) => `<button class="${state.view === id ? "active" : ""}" data-view="${id}">${label}</button>`).join("")}
    </nav>
  `;
}

function renderView() {
  if (!state.user) return renderUserGate();
  if (state.view === "meals") return renderMeals();
  if (state.view === "groceries") return renderClaimPage("grocery", "Grocery List", "General grocery list for bringing from home or buying once everyone is down there.");
  if (state.view === "supplies") return renderClaimPage("supply", "General Supplies Packing", "Beach, house, and packing supplies families can claim to bring or buy.");
  if (state.view === "info") return renderInfo();
  if (state.view === "schedule") return renderSchedule();
  if (state.view === "settings") return renderSettings();
  return renderHome();
}

function renderUserGate() {
  return `
    <section class="section settings">
      <h2>Who are you planning as?</h2>
      <p class="muted">Pick your family once. The app remembers it, and you can switch at the top any time.</p>
      <div class="quick-list">
        ${FAMILIES.map((family) => `<button data-pick-user="${family}">${family}</button>`).join("")}
      </div>
    </section>
  `;
}

function renderHome() {
  return `
    <section class="hero">
      <div>
        <h2>Fill Family Beach Week</h2>
        <p>Meals, groceries, supplies, schedule ideas, and all the details for North Myrtle Beach in one place.</p>
      </div>
    </section>
    <div class="content-grid">
      <section class="section">
        <h2>Ask About The Trip</h2>
        <div class="chat-log" id="chatLog">
          ${state.chat.map((message) => `<div class="message ${message.role === "user" ? "user" : ""}">${escapeHtml(message.text)}</div>`).join("")}
        </div>
        <form class="chat-form" id="chatForm">
          <input class="field" name="question" autocomplete="off" placeholder="Ask about meals, church, schedule, supplies..." />
          <button class="primary" type="submit">Ask</button>
        </form>
      </section>
      <aside class="section">
        <h3>Fast Questions</h3>
        <div class="quick-list">
          <button data-question="Who is coming?">Who is coming?</button>
          <button data-question="What are the dates?">What are the dates?</button>
          <button data-question="What meals still need families?">What meals still need families?</button>
          <button data-question="What groceries are unclaimed?">What groceries are unclaimed?</button>
          <button data-question="What is on the weekly schedule?">What is on the weekly schedule?</button>
        </div>
      </aside>
    </div>
  `;
}

function renderMeals() {
  const meals = filterByFamily(state.items.filter((item) => item.type === "meal"), state.filters.meals);
  const scheduledMeals = new Set(DAYS);
  const unscheduledMeals = meals.filter((item) => !scheduledMeals.has(item.day));
  return `
    <div class="page-title">
      <div>
        <h2>Weekly Meal Plan</h2>
        <p class="muted">Families can claim meals, add ideas, and edit planning notes.</p>
      </div>
      <button class="primary" data-open-form="meal">Add meal</button>
    </div>
    ${renderItemForm("meal")}
    ${renderFamilyFilter("meals", "Filter meal plan by family")}
    <section class="meal-grid">
      ${DAYS.map((day) => `
        <div class="day-column">
          <h3>${day}</h3>
          ${meals.filter((item) => item.day === day).map(renderItem).join("") || `<p class="muted">No meals yet.</p>`}
        </div>
      `).join("")}
      ${unscheduledMeals.length ? `
        <div class="day-column">
          <h3>Unscheduled</h3>
          ${unscheduledMeals.map(renderItem).join("")}
        </div>
      ` : ""}
    </section>
  `;
}

function renderClaimPage(type, title, intro) {
  const items = filterByFamily(state.items.filter((item) => item.type === type), state.filters[type]);
  return `
    <div class="page-title">
      <div>
        <h2>${title}</h2>
        <p class="muted">${intro}</p>
      </div>
      <button class="primary" data-open-form="${type}">Add item</button>
    </div>
    ${renderItemForm(type)}
    ${renderFamilyFilter(type, `Filter ${title.toLowerCase()} by family`)}
    <section class="item-list">
      ${items.map(renderItem).join("") || `<p class="muted">Nothing here yet.</p>`}
    </section>
  `;
}

function filterByFamily(items, filter) {
  if (!filter || filter === "all") return items;
  if (filter === "unclaimed") return items.filter((item) => !item.owner);
  return items.filter((item) => item.owner === filter);
}

function renderFamilyFilter(key, label) {
  return `
    <section class="filter-bar" aria-label="${escapeHtml(label)}">
      <span>${escapeHtml(label)}</span>
      <button class="${state.filters[key] === "all" ? "active" : ""}" data-filter-key="${key}" data-filter-value="all">All</button>
      <button class="${state.filters[key] === "unclaimed" ? "active" : ""}" data-filter-key="${key}" data-filter-value="unclaimed">Unclaimed</button>
      <button class="${state.filters[key] === state.user ? "active" : ""}" data-filter-key="${key}" data-filter-value="${escapeHtml(state.user)}">Mine</button>
      ${FAMILIES.filter((family) => family !== state.user).map((family) => `<button class="${state.filters[key] === family ? "active" : ""}" data-filter-key="${key}" data-filter-value="${escapeHtml(family)}">${escapeHtml(family)}</button>`).join("")}
    </section>
  `;
}

function renderSchedule() {
  const items = state.items.filter((item) => item.type === "schedule_note");
  return `
    <div class="page-title">
      <div>
        <h2>Weekly Schedule</h2>
        <p class="muted">Pinned events and family suggestions, tagged by whoever adds them.</p>
      </div>
      <button class="primary" data-open-form="schedule_note">Suggest event</button>
    </div>
    ${renderItemForm("schedule_note")}
    <section class="schedule-list">
      ${DAYS.map((day) => {
        const dayItems = items.filter((item) => item.day === day);
        return `
          <div class="section">
            <h3>${day}</h3>
            <div class="item-list">${dayItems.map(renderItem).join("") || `<p class="muted">Open for ideas.</p>`}</div>
          </div>
        `;
      }).join("")}
    </section>
  `;
}

function renderInfo() {
  const property = state.property;
  return `
    <div class="page-title">
      <div>
        <h2>General Info</h2>
        <p class="muted">Core trip details that feed the chat answers.</p>
      </div>
    </div>
    <section class="hero info-hero">
      <div>
        <h2>Carolina Sunrise</h2>
        <p>North Myrtle Beach home base for the 2026 Fill Family Beach Week.</p>
      </div>
    </section>
    <div class="info-layout">
      <section class="section">
        <h3>Beach Property</h3>
        <p><strong>Rental:</strong> Carolina Sunrise via Elliott Realty</p>
        <p><a href="${PROPERTY_URL}" target="_blank" rel="noreferrer">Open Carolina Sunrise listing</a></p>
        <div class="toolbar">
          <button class="primary" id="importProperty" type="button">Import property details</button>
        </div>
        ${property ? `
          <div class="property-facts">
            <h4>Imported details</h4>
            <p>${escapeHtml(property.summary)}</p>
            ${property.address ? `<p><strong>Address:</strong> ${escapeHtml(property.address)}</p>` : ""}
            ${property.bedrooms || property.bathrooms || property.sleeps ? `
              <p><strong>Rooms:</strong> ${[property.bedrooms, property.bathrooms, property.sleeps].filter(Boolean).map(escapeHtml).join(" · ")}</p>
            ` : ""}
            ${property.amenities?.length ? `<p><strong>Amenities:</strong> ${property.amenities.slice(0, 12).map(escapeHtml).join(", ")}</p>` : ""}
          </div>
        ` : `<p class="muted">Use Import property details after deploying to Netlify, or run locally with Netlify Dev. A plain browser preview cannot reliably fetch Elliott Realty because cross-site page requests are usually blocked.</p>`}
      </section>
      <section class="section">
        <h3>Sunday Church</h3>
        <p><strong>Our Lady Star of the Sea</strong></p>
        <p>1100 8th Ave N, North Myrtle Beach, SC 29582</p>
        <p><a href="https://www.google.com/maps/dir/?api=1&destination=Our%20Lady%20Star%20of%20the%20Sea%201100%208th%20Ave%20N%20North%20Myrtle%20Beach%20SC" target="_blank" rel="noreferrer">Get directions</a></p>
        <p class="muted">Mass times can change, so verify the exact Sunday time closer to July 19, 2026.</p>
      </section>
    </div>
  `;
}

function renderSettings() {
  return `
    <section class="section settings">
      <h2>Settings</h2>
      <p>
        <span class="status-dot ${state.backendStatus === "connected" ? "connected" : ""}"></span>
        ${state.backendStatus === "connected" ? "Netlify Supabase backend connected" : "Using browser local storage"}
        ${state.syncing ? " · syncing..." : ""}
      </p>
      <div class="toolbar">
        <button class="secondary" type="button" id="reloadData">Reload data</button>
        <button class="secondary" type="button" id="checkBackend">Check backend</button>
      </div>
      ${state.backendError ? `<div class="backend-error"><strong>Backend error:</strong> ${escapeHtml(state.backendError)}</div>` : ""}
      <p class="muted">Supabase credentials are read only by Netlify Functions from environment variables. Set <code>SUPABASE_URL</code> and <code>SUPABASE_ANON_KEY</code> in Netlify, then redeploy.</p>
    </section>
  `;
}

function renderItemForm(type) {
  const formId = `${type}Form`;
  const titleLabel = type === "schedule_note" ? "Event or suggestion" : type === "meal" ? "Meal idea" : "Item";
  return `
    <section class="section" id="${formId}" hidden>
      <h3>${type === "schedule_note" ? "Add schedule suggestion" : `Add ${type}`}</h3>
      <form class="form-grid" data-form-type="${type}">
        <input type="hidden" name="id" />
        <label>
          ${titleLabel}
          <input class="field" name="title" required />
        </label>
        <label>
          Day
          <select class="field" name="day">
            <option value="">No specific day</option>
            ${DAYS.map((day) => `<option>${day}</option>`).join("")}
          </select>
        </label>
        ${type === "meal" ? `
          <label>
            Meal
            <select class="field" name="meal">${MEALS.map((meal) => `<option>${meal}</option>`).join("")}</select>
          </label>
        ` : ""}
        ${type !== "schedule_note" ? `
          <label>
            Bring or buy
            <select class="field" name="bring_or_buy">
              <option>Bring</option>
              <option>Buy there</option>
              <option>Decide later</option>
            </select>
          </label>
        ` : ""}
        <label>
          Category
          <input class="field" name="category" placeholder="${type === "meal" ? "Dinner, easy, kid-friendly..." : "Beach, house, breakfast..."}" />
        </label>
        <label>
          Assigned family
          <select class="field" name="owner">
            <option value="">Unclaimed</option>
            ${FAMILIES.map((family) => `<option>${family}</option>`).join("")}
          </select>
        </label>
        <label class="wide">
          Notes
          <textarea class="textarea" name="details"></textarea>
        </label>
        <div class="wide toolbar">
          <button class="primary" type="submit">Save</button>
          <button class="secondary" type="button" data-close-form="${type}">Cancel</button>
        </div>
      </form>
    </section>
  `;
}

function renderItem(item) {
  const owner = item.owner || "Unclaimed";
  const canClaim = !item.owner || item.owner !== state.user;
  return `
    <article class="item" data-item-id="${item.id}">
      <div>
        <h3>${escapeHtml(item.title)}</h3>
        <p class="muted">${escapeHtml(item.details || "")}</p>
      </div>
      <div class="tag-row">
        ${item.day ? `<span class="tag sun">${escapeHtml(item.day)}</span>` : ""}
        ${item.meal ? `<span class="tag">${escapeHtml(item.meal)}</span>` : ""}
        ${item.category ? `<span class="tag">${escapeHtml(item.category)}</span>` : ""}
        ${item.bring_or_buy ? `<span class="tag coral">${escapeHtml(item.bring_or_buy)}</span>` : ""}
        <span class="tag">${escapeHtml(owner)}</span>
        ${item.created_by ? `<span class="tag">Added by ${escapeHtml(item.created_by)}</span>` : ""}
      </div>
      <div class="item-actions">
        <button class="secondary" data-edit="${item.id}">Edit</button>
        <button class="secondary" data-claim="${item.id}">${canClaim ? "Claim" : "Release"}</button>
        ${item.status !== "Pinned" ? `<button class="danger" data-delete="${item.id}">Delete</button>` : ""}
      </div>
    </article>
  `;
}

function bindEvents() {
  document.querySelectorAll("[data-view]").forEach((button) => {
    button.addEventListener("click", () => {
      state.view = button.dataset.view;
      render();
    });
  });

  document.getElementById("userSelect")?.addEventListener("change", (event) => setUser(event.target.value));

  document.querySelectorAll("[data-pick-user]").forEach((button) => {
    button.addEventListener("click", () => setUser(button.dataset.pickUser));
  });

  document.querySelectorAll("[data-question]").forEach((button) => {
    button.addEventListener("click", () => askQuestion(button.dataset.question));
  });

  document.querySelectorAll("[data-filter-key]").forEach((button) => {
    button.addEventListener("click", () => {
      state.filters[button.dataset.filterKey] = button.dataset.filterValue;
      render();
    });
  });

  document.getElementById("importProperty")?.addEventListener("click", importPropertyDetails);

  document.getElementById("chatForm")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const question = new FormData(event.currentTarget).get("question").trim();
    if (question) {
      askQuestion(question);
      event.currentTarget.reset();
    }
  });

  document.querySelectorAll("[data-open-form]").forEach((button) => {
    button.addEventListener("click", () => {
      const form = document.getElementById(`${button.dataset.openForm}Form`);
      form.hidden = false;
      form.querySelector("form").reset();
      form.querySelector("[name=id]").value = "";
      form.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  document.querySelectorAll("[data-close-form]").forEach((button) => {
    button.addEventListener("click", () => {
      document.getElementById(`${button.dataset.closeForm}Form`).hidden = true;
    });
  });

  document.querySelectorAll("[data-form-type]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const type = form.dataset.formType;
      const data = Object.fromEntries(new FormData(form).entries());
      const existing = state.items.find((item) => item.id === data.id);
      const item = {
        ...(existing || {}),
        id: data.id || uid(type),
        type,
        title: data.title.trim(),
        details: data.details.trim(),
        day: data.day || "",
        meal: data.meal || "",
        category: data.category || "",
        owner: data.owner || "",
        status: data.owner ? "Claimed" : type === "schedule_note" ? "Suggestion" : "Unclaimed",
        bring_or_buy: data.bring_or_buy || "",
        created_by: existing?.created_by || state.user || "Unknown family",
        updated_by: state.user || "Unknown family"
      };
      saveItem(item);
    });
  });

  document.querySelectorAll("[data-edit]").forEach((button) => {
    button.addEventListener("click", () => fillEditForm(button.dataset.edit));
  });

  document.querySelectorAll("[data-claim]").forEach((button) => {
    button.addEventListener("click", () => {
      const item = state.items.find((candidate) => candidate.id === button.dataset.claim);
      if (!item) return;
      const isMine = item.owner === state.user;
      saveItem({
        ...item,
        owner: isMine ? "" : state.user,
        status: isMine ? "Unclaimed" : "Claimed"
      });
    });
  });

  document.querySelectorAll("[data-delete]").forEach((button) => {
    button.addEventListener("click", () => {
      if (confirm("Delete this item?")) deleteItem(button.dataset.delete);
    });
  });

  document.getElementById("reloadData")?.addEventListener("click", async () => {
    await loadItems();
    render();
  });

  document.getElementById("checkBackend")?.addEventListener("click", checkBackendHealth);

  const chatLog = document.getElementById("chatLog");
  if (chatLog) chatLog.scrollTop = chatLog.scrollHeight;
}

async function checkBackendHealth() {
  try {
    state.syncing = true;
    state.backendError = "";
    render();
    const health = await backendRequest("backend-health");
    state.backendStatus = health.supabaseConfigured ? "connected" : "local";
    state.backendError = health.supabaseConfigured ? "" : "Netlify function is reachable, but SUPABASE_URL or SUPABASE_ANON_KEY is missing.";
  } catch (error) {
    state.backendStatus = "local";
    state.backendError = error.message;
  } finally {
    state.syncing = false;
    render();
  }
}

async function importPropertyDetails() {
  const button = document.getElementById("importProperty");
  if (button) {
    button.disabled = true;
    button.textContent = "Importing...";
  }

  try {
    const response = await fetch(`/.netlify/functions/property-info?url=${encodeURIComponent(PROPERTY_URL)}`);
    if (!response.ok) throw new Error(await response.text());
    const property = await response.json();
    saveProperty(property);
    state.chat.push({
      role: "assistant",
      text: "I imported the public Carolina Sunrise listing details I could read. Ask me about the address, bedrooms, bathrooms, sleeps count, amenities, or property notes."
    });
    render();
  } catch (error) {
    alert(`I could not import the property page from this preview.\n\nOn Netlify, the serverless function can fetch the listing. Locally, run with Netlify Dev or paste the property details manually into General Info.\n\n${error.message}`);
    render();
  }
}

function fillEditForm(id) {
  const item = state.items.find((candidate) => candidate.id === id);
  if (!item) return;
  const formShell = document.getElementById(`${item.type}Form`);
  formShell.hidden = false;
  const form = formShell.querySelector("form");
  ["id", "title", "details", "day", "meal", "category", "owner", "bring_or_buy"].forEach((name) => {
    if (form.elements[name]) form.elements[name].value = item[name] || "";
  });
  formShell.scrollIntoView({ behavior: "smooth", block: "start" });
}

function askQuestion(question) {
  state.chat.push({ role: "user", text: question });
  state.chat.push({ role: "assistant", text: answerQuestion(question) });
  render();
}

function answerQuestion(question) {
  const normalized = question.toLowerCase();
  const property = state.property;

  if (property && ["property", "house", "address", "room", "bedroom", "bathroom", "sleep", "amenity", "pool", "parking"].some((word) => normalized.includes(word))) {
    const facts = [
      property.address ? `Address: ${property.address}` : "",
      property.bedrooms || property.bathrooms || property.sleeps ? `Rooms: ${[property.bedrooms, property.bathrooms, property.sleeps].filter(Boolean).join(", ")}` : "",
      property.amenities?.length ? `Amenities found: ${property.amenities.slice(0, 12).join(", ")}` : "",
      property.summary
    ].filter(Boolean);
    return facts.join(" ");
  }

  if (normalized.includes("unclaimed") || normalized.includes("need")) {
    if (normalized.includes("meal")) {
      const openMeals = state.items.filter((item) => item.type === "meal" && !item.owner);
      return openMeals.length
        ? `Meals still needing families: ${openMeals.map((item) => `${item.day} ${item.meal}: ${item.title}`).join("; ")}.`
        : "All meals currently have a family assigned.";
    }
    if (normalized.includes("grocery") || normalized.includes("groceries")) {
      const openGroceries = state.items.filter((item) => item.type === "grocery" && !item.owner);
      return openGroceries.length
        ? `Unclaimed grocery items: ${openGroceries.map((item) => item.title).join(", ")}.`
        : "All grocery items are currently claimed.";
    }
    if (normalized.includes("suppl") || normalized.includes("pack")) {
      const openSupplies = state.items.filter((item) => item.type === "supply" && !item.owner);
      return openSupplies.length
        ? `Unclaimed supplies: ${openSupplies.map((item) => item.title).join(", ")}.`
        : "All supplies are currently claimed.";
    }
  }

  if (normalized.includes("schedule") || normalized.includes("event") || normalized.includes("activity")) {
    const events = state.items.filter((item) => item.type === "schedule_note");
    return events.length
      ? `Current schedule notes: ${events.map((item) => `${item.day || "Any day"}: ${item.title} (${item.created_by || "Planner"})`).join("; ")}.`
      : "No schedule events have been added yet.";
  }

  const scored = knowledgeBase
    .map((entry) => ({
      ...entry,
      score: entry.keywords.reduce((count, keyword) => count + (normalized.includes(keyword) ? 1 : 0), 0)
    }))
    .sort((a, b) => b.score - a.score);

  if (scored[0]?.score > 0) return scored[0].answer;
  return "I do not have that detail yet. Add it to General Info, the Meal Plan, Groceries, Supplies, or Weekly Schedule, and I can use it in future answers.";
}

loadItems().then(render);
