const FAMILIES = [
  "Nana and Dziadzia",
  "Nick and Lauren",
  "Danny and Jordi",
  "Cassie and Andy",
  "Kenny and Kelly"
];

const FAMILY_PROFILES = {
  "Nana and Dziadzia": "assets/accounts/nana-and-zia-zia.jpg",
  "Nick and Lauren": "assets/accounts/nick-and-lauren.jpg",
  "Danny and Jordi": "assets/accounts/dann-and-jordi.jpg",
  "Cassie and Andy": "assets/accounts/cassie-and-andy.jpg",
  "Kenny and Kelly": "assets/accounts/kenny-and-kelly.jpg"
};

const ICON_PATHS = {
  home: '<path d="m3 10.5 9-7 9 7"/><path d="M5 9.5V20h14V9.5"/><path d="M9.5 20v-6h5v6"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 10v6"/><path d="M12 7h.01"/>',
  family: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  meals: '<path d="M4 3v18"/><path d="M8 3v18"/><path d="M4 8h4"/><path d="M15 3v8a4 4 0 0 0 4 4h1v6"/>',
  cart: '<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.5 3h2l2.4 12.2a2 2 0 0 0 2 1.6h8.7a2 2 0 0 0 2-1.6L21 7H6"/>',
  bag: '<path d="M6 8h12l-1 13H7L6 8Z"/><path d="M9 8a3 3 0 0 1 6 0"/>',
  calendar: '<path d="M8 2v4"/><path d="M16 2v4"/><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M3 10h18"/>',
  photos: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="10.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06A1.65 1.65 0 0 0 15 19.4a1.65 1.65 0 0 0-1 .6 1.65 1.65 0 0 0-.4 1.08V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 8.6 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.6 15a1.65 1.65 0 0 0-.6-1 1.65 1.65 0 0 0-1.08-.4H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 8.6a1.65 1.65 0 0 0-.33-1.82l-.06-.06A2 2 0 1 1 7.04 3.9l.06.06A1.65 1.65 0 0 0 9 4.6a1.65 1.65 0 0 0 1-.6 1.65 1.65 0 0 0 .4-1.08V3a2 2 0 1 1 4 0v.09A1.65 1.65 0 0 0 15.4 4.6a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9c.18.36.46.66.8.88.31.2.67.31 1.05.32H21a2 2 0 1 1 0 4h-.09A1.65 1.65 0 0 0 19.4 15Z"/>',
  pin: '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
  bolt: '<path d="m13 2-9 13h8l-1 7 9-13h-8l1-7Z"/>',
  waves: '<path d="M2 16c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2"/><path d="M2 20c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2"/>',
  switch: '<path d="M16 3h5v5"/><path d="M21 3 14 10"/><path d="M8 21H3v-5"/><path d="m3 21 7-7"/>',
  chevron: '<path d="m9 18 6-6-6-6"/>'
};

const DAYS = [
  "Saturday, July 18",
  "Sunday, July 19",
  "Monday, July 20",
  "Tuesday, July 21",
  "Wednesday, July 22",
  "Thursday, July 23",
  "Friday, July 24"
];

const MEALS = ["Breakfast", "Lunch", "Dinner", "Snack"];
const GROCERY_CATEGORIES = [
  "Baby Items",
  "Baking",
  "Beverages",
  "Bread and Bakery",
  "Condiments",
  "Condiments & Spices",
  "Deli",
  "Diary",
  "Fruits",
  "Personal Care",
  "Protein",
  "Side",
  "Snacks",
  "Vegetables"
];
const HOUSE_PHOTOS = [
  { src: "assets/house-photos/CAROSUN_EXT2.jpg", title: "Front of Carolina Sunrise", area: "Exterior" },
  { src: "assets/house-photos/1.jpg", title: "Ocean-side pool and house", area: "Pool" },
  { src: "assets/house-photos/CAROSUN_VW.jpg", title: "Ocean view", area: "View" },
  { src: "assets/house-photos/CAROSUN_LR.jpg", title: "Living room", area: "Living Space" },
  { src: "assets/house-photos/CAROSUN_LR2.jpg", title: "Living room seating", area: "Living Space" },
  { src: "assets/house-photos/CAROSUN_2LR.jpg", title: "Second living area", area: "Living Space" },
  { src: "assets/house-photos/CAROSUN_KIT.jpg", title: "Kitchen", area: "Kitchen" },
  { src: "assets/house-photos/CAROSUN_DR.jpg", title: "Dining room", area: "Dining" },
  { src: "assets/house-photos/CAROSUN_SUN.jpg", title: "Oceanfront sunroom", area: "Sunroom" },
  { src: "assets/house-photos/CAROSUN_SUN2.jpg", title: "Sunroom seating", area: "Sunroom" },
  { src: "assets/house-photos/CAROSUN_PORCH.jpg", title: "Porch", area: "Outdoor" },
  { src: "assets/house-photos/CAORSUN_PORCH2.jpg", title: "Upper porch", area: "Outdoor" },
  { src: "assets/house-photos/CAROSUN_GAME.jpg", title: "Game room", area: "Game Room" },
  { src: "assets/house-photos/CAROSUN_GAME2.jpg", title: "Foosball room", area: "Game Room" },
  { src: "assets/house-photos/CAROSUN_1BR.jpg", title: "Bedroom 1", area: "Bedrooms" },
  { src: "assets/house-photos/CAROSUN_2BR.jpg", title: "Bedroom 2", area: "Bedrooms" },
  { src: "assets/house-photos/CAROSUN_3BR.jpg", title: "Bedroom 3", area: "Bedrooms" },
  { src: "assets/house-photos/CAROSUN_4BR.jpg", title: "Bedroom 4", area: "Bedrooms" },
  { src: "assets/house-photos/CAROSUN_5BR.jpg", title: "Bedroom 5", area: "Bedrooms" },
  { src: "assets/house-photos/CAROSUN_6BR.jpg", title: "Bedroom 6", area: "Bedrooms" },
  { src: "assets/house-photos/CAROSUN_7BR.jpg", title: "Bedroom 7", area: "Bedrooms" },
  { src: "assets/house-photos/CAROSUN_1BATH.jpg", title: "Bathroom 1", area: "Bathrooms" },
  { src: "assets/house-photos/CAROSUN_2BATH.jpg", title: "Bathroom 2", area: "Bathrooms" },
  { src: "assets/house-photos/CAROSUN_3BATH.jpg", title: "Bathroom 3", area: "Bathrooms" },
  { src: "assets/house-photos/CAROSUN_5BATH.jpg", title: "Bathroom 5", area: "Bathrooms" },
  { src: "assets/house-photos/CAROSUN_6BATH.jpg", title: "Bathroom 6", area: "Bathrooms" },
  { src: "assets/house-photos/CAROSUN_7BATH.jpg", title: "Bathroom 7", area: "Bathrooms" },
  { src: "assets/house-photos/CAROSUN_WD2.jpg", title: "Washer and dryer", area: "Laundry" },
  { src: "assets/house-photos/jpg.jpg", title: "Additional bathroom", area: "Bathrooms" }
];
const ACTIVITY_IDEA_CATEGORY = "Activity Idea";
const NEW_GROCERY_CATEGORY_VALUE = "__new_category__";
const TIME_OF_DAY_OPTIONS = ["Morning", "Afternoon", "Night"];
const SPECIFIC_TIME_VALUE = "__specific_time__";
const STANDARD_MEALS = ["Breakfast", "Lunch", "Dinner"];
const OPTIONAL_MEALS = ["Snack"];

const STORE_KEY = "fill-family-beach-week-state-v1";
const USER_KEY = "fill-family-beach-week-user";
const TOUR_KEY = "fill-family-beach-week-tour-seen";
const PROPERTY_URL = "https://reservations.elliottrealty.com/house/carolina-sunrise/";
const HOUSE_INFO_KEY = "fill-family-beach-week-house-info";
const HOUSE_ADDRESS = "2021 South Ocean Blvd, North Myrtle Beach, SC";
const MEMORY_KEY = "fill-family-beach-week-memory-board";
const GOOGLE_PHOTOS_ALBUM = "https://photos.app.goo.gl/9NhPQdjT9giKNF2YA";
const GOOGLE_PHOTOS_QR = `https://api.qrserver.com/v1/create-qr-code/?size=140x140&data=${encodeURIComponent(GOOGLE_PHOTOS_ALBUM)}`;
const REACTIONS = ["😂", "❤️", "🤯", "🏖️"];

const seedItems = [];
const TOUR_STEPS = [
  {
    id: "family-picker",
    view: "home",
    selector: "[data-tour='family-picker']",
    mobileFocusSelector: "[data-tour='mobile-family-picker']",
    title: "Pick Your Family",
    text: "Use this to choose who you are planning as. You can switch families any time."
  },
  {
    id: "wifi-info",
    view: "info",
    selector: "[data-tour='practical-info']",
    secondarySelector: "[data-tour='wifi-info']",
    allowTallHighlight: true,
    title: "Practical Info & Wi-Fi",
    text: "Trip Info keeps the practical house details everyone will ask for. The Wi-Fi row is called out inside this box."
  },
  {
    id: "directions-button",
    view: "info",
    selector: "[data-tour='directions-button']",
    title: "Directions to House",
    text: "Tap this button to open Google Maps directions straight to Carolina Sunrise."
  },
  {
    id: "claim-meals",
    view: "meals",
    selector: "[data-tour='claim-meals']",
    title: "Claim Meals",
    text: "Open meal slots have a Claim button so your family can take responsibility for a meal."
  },
  {
    id: "add-grocery-packing",
    view: "groceries",
    selector: "[data-tour='add-grocery-item']",
    title: "Add Groceries & Packing",
    text: "Use Add item on the grocery and packing list pages to add what the family needs."
  },
  {
    id: "suggest-schedule-ideas",
    view: "schedule",
    selector: "[data-tour='suggest-schedule-ideas']",
    title: "Suggest Schedule Ideas",
    text: "Add activity ideas here and vote as a family so the best ideas rise to the top."
  }
];
const DEFAULT_ITEM_IDS = new Set([
  "meal-sun-dinner",
  "meal-mon-dinner",
  "grocery-paper",
  "grocery-coffee",
  "supply-chairs",
  "supply-games",
  "event-church",
  "event-checkin"
]);

const knowledgeBase = [
  {
    title: "Trip dates",
    keywords: ["date", "when", "week", "july", "arrive", "leave"],
    answer: "Beach Week meal planning starts Saturday, July 18, 2026 at lunch and runs through Friday, July 24, 2026 in North Myrtle Beach."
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
    answer: "Church details are not stored on the General Info page right now. Add any church plans to the Weekly Schedule so the family can see them with the rest of the itinerary."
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

const defaultHouseInfo = {
  address: HOUSE_ADDRESS,
  checkInTime: "",
  checkOutTime: "",
  doorCode: "",
  wifi: "",
  parkingNotes: "",
  trashInstructions: "",
  linenTowelNotes: "",
  emergencyContact: "",
  nearestGrocery: "",
  nearestUrgentCare: "",
  houseRules: "",
  propertyFacts: {
    name: "Carolina Sunrise",
    location: "Ocean Front",
    area: "Crescent",
    reservations: "843-273-1223",
    summerCheckIn: "Sat",
    bedrooms: "7",
    sleeps: "24",
    bathrooms: "7 full",
    parkingPasses: "9",
    amenities: [
      "Outdoor Pool",
      "Game Room",
      "Elevator",
      "Wireless Internet Access Available",
      "11 Total TVs 11 Of Which is/are Flatscreen",
      "Washer and Dryer In Unit",
      "Oceanfront Balcony View",
      "Oceanfront Master Bedroom View",
      "No Smoking",
      "No Motorcycles",
      "No Trailers",
      "9 Parking Spaces Available On-Site",
      "Central Heating and Air",
      "Monthly Winter Rentals Available",
      "12 X 28 Rectangular Pool",
      "Foosball Table",
      "65\" TV Upstairs In Living Room",
      "Oceanfront Sunroom",
      "No Pets Allowed",
      "Charcoal Grill",
      "Roku Capability On All TVs"
    ],
    bedding: [
      "Room 1: 1 Queen Bed",
      "Room 2: 1 Queen Bed",
      "Room 3: 1 Queen Bed",
      "Room 4: 2 Single Beds",
      "Room 5: 2 Queen Beds",
      "Room 6: 2 Queen Beds",
      "Room 7: 1 Queen Bed",
      "Sleeper Sofas: 3 Queen Sleeper Sofas"
    ],
    description: "Carolina Sunrise has a private outdoor swimming pool. This North Myrtle Beach, SC rental house has seven bedrooms, seven baths, and an oceanfront view in Crescent Beach. It includes central heating and air conditioning, elevator, Wi-Fi, washer and dryer, a game room with Foosball table, oceanfront sunroom, and a large rectangular swimming pool."
  }
};

const state = {
  view: "home",
  user: localStorage.getItem(USER_KEY) || "",
  items: [],
  filters: {
    meals: "all",
    grocery: "all",
    supply: "all"
  },
  hideCompleted: {
    grocery: false,
    supply: false
  },
  groceryCategory: "all",
  photoIndex: 0,
  mealDay: "all",
  houseInfo: mergeHouseInfo(safeJson(localStorage.getItem(HOUSE_INFO_KEY), null)),
  memoryBoard: safeJson(localStorage.getItem(MEMORY_KEY), { quotes: [] }),
  chat: [
    {
      role: "assistant",
      text: "Ask me anything about the house, meals, groceries, packing, schedule, activity ideas, or who has claimed what."
    }
  ],
  backendStatus: "checking",
  backendError: "",
  syncing: false,
  avatarPreview: "",
  toasts: [],
  mobileAccountMenuOpen: false,
  mobileAccountSwitcherOpen: false,
  tour: {
    active: false,
    index: 0
  }
};

const app = document.getElementById("app");
let mobileHeaderScrollBound = false;
let tourStartQueued = false;
let tourPositionTimer = null;

function safeJson(value, fallback) {
  try {
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function mergeHouseInfo(value) {
  return {
    ...defaultHouseInfo,
    ...(value || {}),
    propertyFacts: {
      ...defaultHouseInfo.propertyFacts,
      ...((value || {}).propertyFacts || {})
    }
  };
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
  const contentType = response.headers.get("content-type") || "";
  if (!response.ok) {
    const text = await response.text();
    throw backendErrorFromResponse({ path, status: response.status, contentType, text });
  }

  if (response.status === 204) return null;
  if (!contentType.toLowerCase().includes("application/json")) {
    const text = await response.text();
    throw backendErrorFromResponse({ path, status: response.status, contentType, text });
  }
  return response.json();
}

function backendErrorFromResponse({ path, status, contentType, text }) {
  const readable = readableBackendError(text, status, contentType);
  const error = new Error(readable.safeMessage);
  error.safeMessage = readable.safeMessage;
  error.technicalDetails = {
    path,
    status,
    contentType,
    body: text
  };
  return error;
}

function readableBackendError(text, status, contentType = "") {
  const trimmed = String(text || "").trim();
  const lowerType = contentType.toLowerCase();
  const looksHtml = lowerType.includes("text/html") || /^<!doctype/i.test(trimmed) || /^<html/i.test(trimmed);
  if (looksHtml) {
    return {
      safeMessage: "Cloud sync failed. Try again later.",
      technicalMessage: `Function route returned HTML instead of JSON (${status}).`
    };
  }

  try {
    const parsed = JSON.parse(trimmed);
    const message = parsed.error || parsed.message || `Request failed with ${status}.`;
    if (/^<!doctype/i.test(String(message).trim()) || /^<html/i.test(String(message).trim())) {
      return {
        safeMessage: "Cloud sync failed. Try again later.",
        technicalMessage: `Function returned an HTML error inside JSON (${status}).`
      };
    }
    return {
      safeMessage: String(message).slice(0, 180),
      technicalMessage: message
    };
  } catch {
    return {
      safeMessage: trimmed ? trimmed.slice(0, 180) : `Request failed with ${status}.`,
      technicalMessage: trimmed || `Request failed with ${status}.`
    };
  }
}

function shouldAttemptBackend() {
  const host = window.location.hostname;
  return state.backendStatus === "connected" || !["", "localhost", "127.0.0.1"].includes(host);
}

function stripDefaultItems(items) {
  return items.filter((item) => !DEFAULT_ITEM_IDS.has(item.id));
}

async function deleteDefaultItemsFromBackend() {
  if (!shouldAttemptBackend()) return;
  await Promise.allSettled(
    [...DEFAULT_ITEM_IDS].map((id) => backendRequest(`planner-items?id=${encodeURIComponent(id)}`, { method: "DELETE" }))
  );
}

async function loadItems() {
  try {
    state.syncing = true;
    state.backendError = "";
    render();
    const rows = await backendRequest("planner-items");
    state.items = stripDefaultItems(rows);
    state.backendStatus = "connected";
    saveLocal();
    deleteDefaultItemsFromBackend();
    return;
  } catch (error) {
    state.backendStatus = "local";
    state.backendError = error.message;
  } finally {
    state.syncing = false;
  }

  const local = safeJson(localStorage.getItem(STORE_KEY), null);
  state.items = Array.isArray(local?.items) ? stripDefaultItems(local.items) : [...seedItems];
  saveLocal();
}

async function loadHouseInfo() {
  try {
    const info = await backendRequest("house-info");
    state.houseInfo = mergeHouseInfo(info);
    localStorage.setItem(HOUSE_INFO_KEY, JSON.stringify(state.houseInfo));
    if (!info && shouldAttemptBackend()) {
      await backendRequest("house-info", {
        method: "POST",
        body: JSON.stringify(state.houseInfo)
      });
    }
  } catch (error) {
    state.houseInfo = mergeHouseInfo(safeJson(localStorage.getItem(HOUSE_INFO_KEY), null));
  }
}

async function loadMemoryBoard() {
  try {
    const memoryBoard = await backendRequest("memory-board");
    state.memoryBoard = memoryBoard || { quotes: [] };
    localStorage.setItem(MEMORY_KEY, JSON.stringify(state.memoryBoard));
  } catch (error) {
    state.memoryBoard = safeJson(localStorage.getItem(MEMORY_KEY), { quotes: [] });
  }
}

function saveLocal() {
  localStorage.setItem(STORE_KEY, JSON.stringify({ items: stripDefaultItems(state.items) }));
}

function showToast(message, tone = "info") {
  const toast = { id: uid("toast"), message, tone };
  state.toasts = [...state.toasts.slice(-2), toast];
  render();
  setTimeout(() => {
    state.toasts = state.toasts.filter((candidate) => candidate.id !== toast.id);
    render();
  }, 5200);
}

function showCloudSyncFailure(scope, error, message = "Saved on this device, but cloud sync failed. Try again later.") {
  console.error(`${scope} cloud sync failed`, error?.technicalDetails || error);
  state.backendStatus = "local";
  state.backendError = error?.safeMessage || "Cloud sync failed. Try again later.";
  showToast(message, "warning");
}

async function saveHouseInfo(info) {
  state.houseInfo = mergeHouseInfo(info);
  localStorage.setItem(HOUSE_INFO_KEY, JSON.stringify(state.houseInfo));
  render();

  if (shouldAttemptBackend()) {
    try {
      await backendRequest("house-info", {
        method: "POST",
        body: JSON.stringify(state.houseInfo)
      });
      state.backendStatus = "connected";
      state.backendError = "";
    } catch (error) {
      showCloudSyncFailure("House info", error);
    }
  }
}

async function saveMemoryBoard(memoryBoard) {
  state.memoryBoard = {
    quotes: memoryBoard.quotes || []
  };
  localStorage.setItem(MEMORY_KEY, JSON.stringify(state.memoryBoard));
  render();

  if (shouldAttemptBackend()) {
    try {
      await backendRequest("memory-board", {
        method: "POST",
        body: JSON.stringify(state.memoryBoard)
      });
      state.backendStatus = "connected";
      state.backendError = "";
    } catch (error) {
      showCloudSyncFailure("Memory board", error);
    }
  }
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
      showCloudSyncFailure("Planner item", error);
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
      showCloudSyncFailure("Planner item delete", error, "Updated on this device, but cloud sync failed. Try again later.");
    }
  }
}

function setUser(user) {
  state.user = user;
  state.mobileAccountMenuOpen = false;
  state.mobileAccountSwitcherOpen = false;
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

function icon(name, className = "") {
  return `<svg class="app-icon ${className}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${ICON_PATHS[name] || ""}</svg>`;
}

function familyInitials(family = "") {
  return family
    .split(" and ")
    .map((part) => part.trim()[0])
    .filter(Boolean)
    .join("")
    .slice(0, 2)
    .toUpperCase() || "F";
}

function renderFamilyAvatar(family, className = "") {
  const photo = FAMILY_PROFILES[family];
  if (!family) return `<span class="family-avatar initials ${className}">F</span>`;
  return `
    <button class="avatar-button ${className}" type="button" data-avatar-family="${escapeHtml(family)}" aria-label="View ${escapeHtml(family)} photo">
      ${photo
        ? `<img class="family-avatar" src="${photo}" alt="${escapeHtml(family)}" />`
        : `<span class="family-avatar initials">${familyInitials(family)}</span>`}
    </button>
  `;
}

function renderAvatarModal() {
  const family = state.avatarPreview;
  if (!family) return "";
  const photo = FAMILY_PROFILES[family];
  return `
    <div class="avatar-modal" data-close-avatar>
      <div class="avatar-modal-card" role="dialog" aria-label="${escapeHtml(family)} profile photo">
        ${photo ? `<img src="${photo}" alt="${escapeHtml(family)}" />` : `<div class="avatar-modal-initials">${familyInitials(family)}</div>`}
        <strong>${escapeHtml(family)}</strong>
        <span>Click anywhere outside to close</span>
      </div>
    </div>
  `;
}

function renderTourOverlay() {
  if (!state.tour.active) return "";
  const step = TOUR_STEPS[state.tour.index];
  if (!step) return "";
  return `
    <div class="tour-layer" role="dialog" aria-live="polite" aria-label="Beach Week app tour">
      <div class="tour-scrim tour-scrim-top"></div>
      <div class="tour-scrim tour-scrim-right"></div>
      <div class="tour-scrim tour-scrim-bottom"></div>
      <div class="tour-scrim tour-scrim-left"></div>
      <div class="tour-focus" aria-hidden="true"></div>
      <div class="tour-secondary-focus" aria-hidden="true"></div>
      <section class="tour-card">
        <div class="tour-progress">Step ${state.tour.index + 1} of ${TOUR_STEPS.length}</div>
        <h2>${escapeHtml(step.title)}</h2>
        <p>${escapeHtml(step.text)}</p>
        <div class="tour-actions">
          <button class="ghost-button" type="button" data-tour-skip>${state.tour.index === TOUR_STEPS.length - 1 ? "Close" : "Skip"}</button>
          ${state.tour.index > 0 ? `<button class="secondary" type="button" data-tour-prev>Back</button>` : ""}
          <button class="primary" type="button" data-tour-next>${state.tour.index === TOUR_STEPS.length - 1 ? "Finish" : "Next"}</button>
        </div>
      </section>
    </div>
  `;
}

function renderToasts() {
  if (!state.toasts.length) return "";
  return `
    <div class="toast-stack" role="status" aria-live="polite">
      ${state.toasts.map((toast) => `
        <div class="toast ${toast.tone || "info"}">
          ${escapeHtml(toast.message)}
        </div>
      `).join("")}
    </div>
  `;
}

function render() {
  app.innerHTML = `
    <div class="shell">
      ${renderNav()}
      <div class="app-content">
        ${renderTopbar()}
        <main class="main">${renderView()}</main>
      </div>
      ${renderMobileNav()}
    </div>
    ${renderAvatarModal()}
    ${renderTourOverlay()}
    ${renderToasts()}
  `;
  bindEvents();
}

function renderTopbar() {
  return `
    <header class="topbar">
      <div class="topbar-title">
        <div class="brand-mark">F</div>
        <div>
          <h1>2026 Fill Family Beach Week</h1>
          <span>${icon("pin")} North Myrtle Beach, SC · July 18-24, 2026</span>
        </div>
      </div>
      <label class="user-switcher family-select-wrap" data-tour="family-picker">
        <span class="muted">Family</span>
        ${renderFamilyAvatar(state.user, "topbar-avatar")}
        <select id="userSelect">
          <option value="">Select family</option>
          ${FAMILIES.map((family) => `<option ${family === state.user ? "selected" : ""}>${family}</option>`).join("")}
        </select>
      </label>
      <div class="mobile-account">
        <button class="mobile-account-trigger" type="button" data-toggle-account-menu data-tour="mobile-family-picker" aria-expanded="${state.mobileAccountMenuOpen ? "true" : "false"}">
          <span>${escapeHtml(state.user || "Family")}</span>
          ${icon("chevron")}
        </button>
        ${state.mobileAccountMenuOpen ? `
          <div class="mobile-account-menu">
            <button type="button" data-view="settings">${icon("settings")}<span>Settings</span></button>
            <button type="button" data-toggle-account-switcher>${icon("switch")}<span>Switch accounts</span></button>
            ${state.mobileAccountSwitcherOpen ? `
              <select id="mobileUserSelect" class="field mobile-account-select" aria-label="Switch family">
                <option value="">Select family</option>
                ${FAMILIES.map((family) => `<option ${family === state.user ? "selected" : ""}>${family}</option>`).join("")}
              </select>
            ` : ""}
          </div>
        ` : ""}
      </div>
    </header>
  `;
}

function renderNav() {
  const views = [
    ["home", "Home", "home"],
    ["info", "General Info", "info"],
    ["mine", "My Family", "family"],
    ["meals", "Meal Plan", "meals"],
    ["groceries", "Groceries", "cart"],
    ["supplies", "Supplies Packing", "bag"],
    ["schedule", "Weekly Schedule", "calendar"],
    ["memories", "Memory Lane", "photos"],
    ["settings", "Settings", "settings"]
  ];
  return `
    <aside class="sidebar">
      <div class="sidebar-brand">
        <div class="brand-mark">F</div>
        <div>
          <h2>Fill Family</h2>
          <span>Beach Week</span>
        </div>
      </div>
      <nav class="sidebar-nav">
        ${views.map(([id, label, iconName]) => `<button class="${state.view === id ? "active" : ""}" data-view="${id}">${icon(iconName)}<span>${label}</span></button>`).join("")}
      </nav>
      <div class="sidebar-bottom">
        ${renderCountdownCard()}
      </div>
    </aside>
  `;
}

function renderMobileNav() {
  const views = [
    ["home", "Home", "home"],
    ["info", "Trip Info", "info"],
    ["meals", "Meals", "meals"],
    ["groceries", "Groceries", "cart"],
    ["supplies", "Packing", "bag"],
    ["schedule", "Schedule", "calendar"],
    ["memories", "Memories", "photos"]
  ];
  return `
    <nav class="mobile-nav" aria-label="Mobile navigation">
      ${views.map(([id, label, iconName]) => `<button class="${state.view === id ? "active" : ""}" data-view="${id}">${icon(iconName)}<span>${label}</span></button>`).join("")}
    </nav>
  `;
}

function renderView() {
  if (!state.user) return renderUserGate();
  if (state.view === "mine") return renderResponsibilities();
  if (state.view === "memories") return renderMemoryLane();
  if (state.view === "meals") return renderMeals();
  if (state.view === "groceries") return renderClaimPage("grocery", "Grocery List", "General grocery list for bringing from home or buying once everyone is down there.");
  if (state.view === "supplies") return renderClaimPage("supply", "General Supplies Packing", "Beach, house, and packing supplies families can claim to bring or buy.");
  if (state.view === "info") return renderInfo();
  if (state.view === "schedule") return renderSchedule();
  if (state.view === "settings") return renderSettings();
  return renderHome();
}

function startTour(index = 0) {
  tourStartQueued = false;
  const step = TOUR_STEPS[index] || TOUR_STEPS[0];
  state.tour = { active: true, index: TOUR_STEPS.indexOf(step) };
  state.view = step.view;
  render();
}

function endTour(markSeen = true) {
  state.tour = { active: false, index: 0 };
  if (markSeen) localStorage.setItem(TOUR_KEY, "1");
  clearTourHighlight();
  render();
}

function maybeStartFirstRunTour() {
  if (!state.user || state.tour.active || tourStartQueued || localStorage.getItem(TOUR_KEY)) return;
  tourStartQueued = true;
  setTimeout(() => startTour(0), 250);
}

function moveTour(delta) {
  const nextIndex = state.tour.index + delta;
  if (nextIndex < 0) return;
  if (nextIndex >= TOUR_STEPS.length) {
    endTour(true);
    return;
  }
  state.tour.index = nextIndex;
  state.view = TOUR_STEPS[nextIndex].view;
  render();
}

function clearTourHighlight() {
  if (tourPositionTimer) {
    clearTimeout(tourPositionTimer);
    tourPositionTimer = null;
  }
  document.documentElement.classList.remove("tour-active");
  document.querySelectorAll(".tour-highlight").forEach((element) => element.classList.remove("tour-highlight"));
  document.querySelectorAll(".tour-highlight-secondary").forEach((element) => element.classList.remove("tour-highlight-secondary"));
  const focus = document.querySelector(".tour-focus");
  if (focus) focus.removeAttribute("style");
  const secondaryFocus = document.querySelector(".tour-secondary-focus");
  if (secondaryFocus) secondaryFocus.removeAttribute("style");
  document.querySelectorAll(".tour-scrim").forEach((scrim) => scrim.removeAttribute("style"));
  const card = document.querySelector(".tour-card");
  if (card) {
    card.classList.remove("tour-card-sheet");
    card.removeAttribute("style");
  }
}

function isMobileTour() {
  return window.matchMedia("(max-width: 767px)").matches;
}

function clampNumber(value, min, max) {
  if (max < min) return min;
  return Math.min(Math.max(value, min), max);
}

function getTourProxyTarget(target) {
  return target;
}

function resolveTourTarget(step) {
  if (!step) return null;
  const preferredSelector = isMobileTour() && step.mobileFocusSelector ? step.mobileFocusSelector : step.selector;
  const candidates = [
    preferredSelector,
    step.selector,
    step.fallbackSelector
  ].filter(Boolean);
  let resolvedSelector = "";
  let element = null;

  for (const selector of [...new Set(candidates)]) {
    element = document.querySelector(selector);
    resolvedSelector = selector;
    if (element) break;
  }

  console.debug("Tour target", step.id, resolvedSelector || step.selector, element);
  return element ? { element, selector: resolvedSelector } : null;
}

function positionTourFocus(target, step = {}) {
  const focus = document.querySelector(".tour-focus");
  const card = document.querySelector(".tour-card");
  if (!focus || !card || !target) return;

  const viewportWidth = window.innerWidth;
  const viewportHeight = window.innerHeight;
  const mobile = isMobileTour();
  const safeBottom = mobile ? 92 : 28;
  const margin = mobile ? 10 : 18;
  const gap = mobile ? 10 : 14;
  const rect = target.getBoundingClientRect();
  const maxHighlightHeight = mobile
    ? step.allowTallHighlight
      ? viewportHeight - safeBottom - margin * 2
      : Math.min(180, viewportHeight * 0.28)
    : viewportHeight * 0.72;
  const highlightHeight = Math.max(38, Math.min(rect.height, maxHighlightHeight));
  const highlightWidth = Math.max(72, Math.min(rect.width, viewportWidth - margin * 2));
  const highlightTop = clampNumber(rect.top, margin, viewportHeight - safeBottom - highlightHeight - margin);
  const highlightLeft = clampNumber(rect.left, margin, viewportWidth - highlightWidth - margin);

  focus.style.top = `${highlightTop}px`;
  focus.style.left = `${highlightLeft}px`;
  focus.style.width = `${highlightWidth}px`;
  focus.style.height = `${highlightHeight}px`;
  focus.style.opacity = "1";
  positionTourScrims(highlightTop, highlightLeft, highlightWidth, highlightHeight);

  card.classList.remove("tour-card-sheet");
  card.removeAttribute("style");

  if (!mobile) return;

  card.style.left = `${margin}px`;
  card.style.right = `${margin}px`;
  card.style.width = "auto";
  card.style.bottom = "auto";
  card.style.top = "auto";

  const cardHeight = card.offsetHeight;
  const belowTop = highlightTop + highlightHeight + gap;
  const belowSpace = viewportHeight - belowTop - safeBottom - margin;
  const aboveTop = highlightTop - cardHeight - gap;
  const aboveSpace = highlightTop - margin;

  if (belowSpace >= cardHeight) {
    card.style.top = `${belowTop}px`;
    return;
  }

  if (aboveSpace >= cardHeight) {
    card.style.top = `${Math.max(margin, aboveTop)}px`;
    return;
  }

  card.classList.add("tour-card-sheet");
  card.style.left = "";
  card.style.right = "";
  card.style.top = "";
  card.style.bottom = "";
}

function positionTourSecondaryFocus(target) {
  const focus = document.querySelector(".tour-secondary-focus");
  if (!focus || !target) return;
  const viewportWidth = window.innerWidth;
  const viewportHeight = window.innerHeight;
  const margin = isMobileTour() ? 10 : 18;
  const rect = target.getBoundingClientRect();
  const width = Math.max(72, Math.min(rect.width, viewportWidth - margin * 2));
  const height = Math.max(34, Math.min(rect.height, viewportHeight - margin * 2));
  const top = clampNumber(rect.top, margin, viewportHeight - height - margin);
  const left = clampNumber(rect.left, margin, viewportWidth - width - margin);

  focus.style.top = `${top}px`;
  focus.style.left = `${left}px`;
  focus.style.width = `${width}px`;
  focus.style.height = `${height}px`;
  focus.style.opacity = "1";
}

function positionTourScrims(top, left, width, height) {
  const viewportWidth = window.innerWidth;
  const viewportHeight = window.innerHeight;
  const right = left + width;
  const bottom = top + height;
  const panels = {
    ".tour-scrim-top": {
      top: 0,
      left: 0,
      width: viewportWidth,
      height: top
    },
    ".tour-scrim-right": {
      top,
      left: right,
      width: Math.max(0, viewportWidth - right),
      height
    },
    ".tour-scrim-bottom": {
      top: bottom,
      left: 0,
      width: viewportWidth,
      height: Math.max(0, viewportHeight - bottom)
    },
    ".tour-scrim-left": {
      top,
      left: 0,
      width: left,
      height
    }
  };

  Object.entries(panels).forEach(([selector, rect]) => {
    const panel = document.querySelector(selector);
    if (!panel) return;
    panel.style.top = `${rect.top}px`;
    panel.style.left = `${rect.left}px`;
    panel.style.width = `${rect.width}px`;
    panel.style.height = `${rect.height}px`;
  });
}

function updateTourHighlight() {
  clearTourHighlight();
  if (!state.tour.active) return;
  const step = TOUR_STEPS[state.tour.index];
  if (!step) return;
  if (step.view && state.view !== step.view) {
    state.view = step.view;
    setTimeout(render, 0);
    return;
  }
  const resolved = resolveTourTarget(step);
  if (!resolved) {
    console.debug("Tour target missing", step.id, step.selector);
    const message = document.querySelector(".tour-card p");
    if (message) message.textContent = "This tour stop is not visible yet. Try the next step, or reopen the tour after the page finishes loading.";
    document.documentElement.classList.add("tour-active");
    document.querySelector(".tour-card")?.classList.add("tour-card-sheet");
    return;
  }
  const focusTarget = getTourProxyTarget(resolved.element);
  const secondaryTarget = step.secondarySelector ? document.querySelector(step.secondarySelector) : null;
  if (secondaryTarget) console.debug("Tour secondary target", step.id, step.secondarySelector, secondaryTarget);
  document.documentElement.classList.remove("tour-active");
  focusTarget.classList.add("tour-highlight");
  secondaryTarget?.classList.add("tour-highlight-secondary");
  focusTarget.scrollIntoView({ behavior: "auto", block: "center", inline: "nearest" });
  tourPositionTimer = setTimeout(() => {
    positionTourFocus(focusTarget, step);
    if (secondaryTarget) positionTourSecondaryFocus(secondaryTarget);
    document.documentElement.classList.add("tour-active");
  }, isMobileTour() ? 120 : 80);
}

function syncMobileHeaderState() {
  const collapsed = window.matchMedia("(max-width: 767px)").matches && window.scrollY > 36;
  document.documentElement.classList.toggle("mobile-header-collapsed", collapsed);
}

function setupMobileHeaderScroll() {
  syncMobileHeaderState();
  if (mobileHeaderScrollBound) return;
  mobileHeaderScrollBound = true;
  window.addEventListener("scroll", syncMobileHeaderState, { passive: true });
  window.addEventListener("resize", () => {
    syncMobileHeaderState();
    if (state.tour.active) updateTourHighlight();
  });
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
  const openMeals = getOpenMealSlots().slice(0, 3);
  const openGroceries = state.items.filter((item) => item.type === "grocery" && !item.owner && !item.completed);
  const groceryCategoryCounts = groceryCategoryOptions()
    .map((category) => ({
      category,
      count: openGroceries.filter((item) => item.category === category).length
    }))
    .filter((entry) => entry.count > 0)
    .slice(0, 4);
  const responsibilities = state.items.filter((item) => item.owner === state.user).slice(0, 4);
  const scheduleItems = state.items
    .filter((item) => item.type === "schedule_note" && item.category !== ACTIVITY_IDEA_CATEGORY)
    .slice(0, 3);
  const progress = tripProgress();
  return `
    <section class="dashboard-hero" data-tour="home-summary">
      <a class="album-pin" href="${GOOGLE_PHOTOS_ALBUM}" target="_blank" rel="noreferrer" aria-label="Upload photos to shared Google Photos album">
        <img src="${GOOGLE_PHOTOS_QR}" alt="QR code for shared Google Photos album" />
        <span>Upload to Cloud</span>
      </a>
      <div class="hero-copy">
        <span class="eyebrow">North Myrtle Beach</span>
        <h2>Fill North Myrtle Beach 2026</h2>
        <p>Meals, groceries, supplies, schedule ideas, and all the details for the Fill family week in one calm place.</p>
      </div>
      <aside class="stay-card" data-tour="home-stay-summary">
        <div class="stay-row">
          ${icon("pin")}
          <div>
            <span>Our Stay</span>
            <strong>2021 South Ocean Blvd<br />North Myrtle Beach, SC</strong>
          </div>
          ${icon("chevron", "stay-chevron")}
        </div>
        <div class="stay-row">
          ${icon("calendar")}
          <div>
            <span>Check-in</span>
            <strong>Saturday, July 18</strong>
          </div>
          ${icon("chevron", "stay-chevron")}
        </div>
        <div class="stay-row">
          ${icon("calendar")}
          <div>
            <span>Check-out</span>
            <strong>Saturday, July 25</strong>
          </div>
          ${icon("chevron", "stay-chevron")}
        </div>
      </aside>
    </section>
    <section class="dashboard-grid">
      <article class="dashboard-card">
        <div class="card-heading">
          <span class="card-icon sun">${icon("sun")}</span>
          <div>
            <h3>Today at a Glance</h3>
            <p>${new Intl.DateTimeFormat(undefined, { weekday: "long", month: "long", day: "numeric" }).format(new Date())}</p>
          </div>
        </div>
        <div class="mini-list">
          ${scheduleItems.length ? scheduleItems.map((item) => `
            <div class="icon-row">
              ${icon("calendar", "mini-icon")}
              <div><strong>${escapeHtml(item.time_slot || item.day || "Any time")}</strong><span>${escapeHtml(item.title)}</span></div>
            </div>
          `).join("") : `<div class="icon-row">${icon("calendar", "mini-icon")}<div><strong>No schedule yet</strong><span>Add plans as the week takes shape.</span></div></div>`}
        </div>
      </article>
      <article class="dashboard-card">
        <div class="card-heading">
          <span class="card-icon meals">${icon("meals")}</span>
          <div>
            <h3>Open Meal Slots</h3>
            <p>${getOpenMealSlots().length} meals still need to be claimed</p>
          </div>
        </div>
        <div class="mini-list">
          ${openMeals.map((item) => `
            <div class="icon-row">
              ${icon("meals", "mini-icon")}
              <div><strong>${escapeHtml(item.day || "Any day")} · ${escapeHtml(item.meal || "Meal")}</strong><span>${escapeHtml(item.title)}</span></div>
            </div>
          `).join("") || `<div class="icon-row">${icon("meals", "mini-icon")}<div><strong>All claimed</strong><span>Nice, the meal plan is covered.</span></div></div>`}
        </div>
        <button class="primary" data-view="meals">Claim a Meal</button>
      </article>
      <article class="dashboard-card">
        <div class="card-heading">
          <span class="card-icon cart">${icon("cart")}</span>
          <div>
            <h3>Groceries Still Needed</h3>
            <p>${openGroceries.length} unclaimed items remaining</p>
          </div>
        </div>
        <div class="mini-list">
          ${groceryCategoryCounts.length
            ? groceryCategoryCounts.map(({ category, count }) => `<div class="icon-row">${icon("cart", "mini-icon")}<div><strong>${escapeHtml(category)}</strong><span>${count} items</span></div></div>`).join("")
            : `<div class="icon-row">${icon("cart", "mini-icon")}<div><strong>Nothing unclaimed</strong><span>Grocery list is covered right now.</span></div></div>`}
        </div>
        <button class="secondary" data-view="groceries">View Groceries</button>
      </article>
      <article class="dashboard-card">
        <div class="card-heading">
          <span class="card-icon family">${icon("family")}</span>
          <div>
            <h3>Family Responsibilities</h3>
            <p>${state.user ? `${state.user}'s claimed items` : "Pick a family to see assignments"}</p>
          </div>
        </div>
        <div class="mini-list">
          ${responsibilities.length ? responsibilities.map((item) => `
            <div class="icon-row">
              ${renderFamilyAvatar(item.owner, "tiny-avatar")}
              <div><strong>${escapeHtml(item.title)}</strong><span>${escapeHtml(item.day || item.category || item.type)}</span></div>
            </div>
          `).join("") : `<div class="icon-row">${icon("family", "mini-icon")}<div><strong>Nothing claimed yet</strong><span>Your family's list will show here.</span></div></div>`}
        </div>
      </article>
      <article class="dashboard-card">
        <div class="card-heading">
          <span class="card-icon bolt">${icon("bolt")}</span>
          <div>
            <h3>Quick Actions</h3>
            <p>Get things done</p>
          </div>
        </div>
        <div class="quick-action-grid" data-tour="add-grocery-packing">
          <button data-open-form="schedule_note">${icon("calendar")}<span>Suggest Event</span></button>
          <button data-open-form="meal">${icon("meals")}<span>Add Meal</span></button>
          <button data-open-form="grocery">${icon("cart")}<span>Add Grocery</span></button>
          <button data-open-form="supply">${icon("bag")}<span>Add Packing</span></button>
        </div>
      </article>
      <article class="dashboard-card">
        <div class="card-heading">
          <span class="card-icon waves">${icon("waves")}</span>
          <div>
            <h3>Trip Progress</h3>
            <p>All set for a perfect week</p>
          </div>
        </div>
        <div class="progress-ring" style="--progress:${progress.percent}%">
          <strong>${progress.percent}%</strong>
          <span>Complete</span>
        </div>
        <div class="progress-lines">
          <span>Meal Plan <strong>${progress.meals.done} / ${progress.meals.total}</strong></span>
          <span>Groceries <strong>${progress.groceries.done} / ${progress.groceries.total}</strong></span>
          <span>Supplies <strong>${progress.supplies.done} / ${progress.supplies.total}</strong></span>
          <span>Schedule <strong>${progress.schedule.done} / ${progress.schedule.total}</strong></span>
        </div>
      </article>
    </section>
    <div class="content-grid chat-panel">
      <section class="section">
        <h2>Ask About The Trip</h2>
        <div class="chat-log" id="chatLog">
          ${state.chat.map((message) => `<div class="message ${message.role === "user" ? "user" : ""}">${escapeHtml(message.text)}</div>`).join("")}
        </div>
        <form class="chat-form" id="chatForm" data-tour="trip-chat">
          <input class="field" name="question" autocomplete="off" placeholder="Ask about meals, church, schedule, supplies..." />
          <button class="primary" type="submit">Ask</button>
        </form>
      </section>
      <aside class="section">
        <h3>Fast Questions</h3>
        <div class="quick-list compact">
          <button data-question="What meals still need families?">What meals still need families?</button>
          <button data-question="What groceries are unclaimed?">What groceries are unclaimed?</button>
          <button data-question="What is on the weekly schedule?">What is on the weekly schedule?</button>
        </div>
      </aside>
    </div>
  `;
}

function renderCountdownCard() {
  const target = new Date("2026-07-18T16:00:00");
  const days = Math.max(0, Math.ceil((target - new Date()) / 86400000));
  return `
    <div class="countdown-card">
      <span>Trip countdown</span>
      <strong>${days}</strong>
      <em>days to go</em>
    </div>
  `;
}

function tripProgress() {
  const mealsTotal = DAYS.reduce((sum, day) => sum + standardSlotsForDay(day).length, 0);
  const mealsDone = Math.min(mealsTotal, state.items.filter((item) => item.type === "meal" && item.owner).length);
  const groceries = state.items.filter((item) => item.type === "grocery");
  const supplies = state.items.filter((item) => item.type === "supply");
  const schedule = state.items.filter((item) => item.type === "schedule_note" && item.category !== ACTIVITY_IDEA_CATEGORY);
  const totals = [
    [mealsDone, mealsTotal],
    [groceries.filter((item) => item.completed || item.owner).length, Math.max(groceries.length, 1)],
    [supplies.filter((item) => item.completed || item.owner).length, Math.max(supplies.length, 1)],
    [schedule.length, DAYS.length]
  ];
  const done = totals.reduce((sum, pair) => sum + pair[0], 0);
  const total = totals.reduce((sum, pair) => sum + pair[1], 0);
  return {
    percent: Math.round((done / total) * 100),
    meals: { done: mealsDone, total: mealsTotal },
    groceries: { done: groceries.filter((item) => item.completed || item.owner).length, total: groceries.length },
    supplies: { done: supplies.filter((item) => item.completed || item.owner).length, total: supplies.length },
    schedule: { done: schedule.length, total: DAYS.length }
  };
}

function renderResponsibilities() {
  const groups = [
    ["meal", "Meals"],
    ["grocery", "Groceries"],
    ["supply", "Supplies"],
    ["schedule_note", "Schedule Items"]
  ];
  const familyItems = state.items.filter((item) => item.owner === state.user);
  const total = familyItems.length;

  return `
    <div class="page-title">
      <div>
        <h2>My Family Responsibilities</h2>
        <p class="muted">${escapeHtml(state.user)} claimed items across meals, groceries, supplies, and the weekly schedule.</p>
      </div>
    </div>
    ${total ? `
      <section class="responsibility-grid">
        ${groups.map(([type, label]) => renderResponsibilityGroup(label, familyItems.filter((item) => item.type === type))).join("")}
      </section>
    ` : `
      <section class="section empty-state">
        <h3>Nothing claimed yet</h3>
        <p class="muted">${escapeHtml(state.user)} does not have any meals, groceries, supplies, or schedule items claimed right now.</p>
      </section>
    `}
  `;
}

function renderMemoryLane() {
  const quotes = [...(state.memoryBoard.quotes || [])].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  return `
    <div class="page-title">
      <div>
        <h2>Memory Lane</h2>
        <p class="muted">Photos, quotes, reactions, and the tiny moments worth keeping.</p>
      </div>
    </div>
    <div class="memory-layout">
      <section class="section album-panel" data-tour="memory-album">
        <div class="memory-section-title">
          <div>
            <h3>Photo Dump</h3>
            <p class="muted">Scan or tap to add photos to the shared Google Photos album.</p>
          </div>
          <a class="secondary" href="${GOOGLE_PHOTOS_ALBUM}" target="_blank" rel="noreferrer">Open album</a>
        </div>
        <div class="album-tools featured">
          <img class="album-qr" src="${GOOGLE_PHOTOS_QR}" alt="QR code for shared Google Photos album" />
          <div>
            <h4>Upload to Cloud</h4>
            <p class="muted">Use this during the week so the photo dump stays in one place.</p>
            <a class="primary album-upload-button" href="${GOOGLE_PHOTOS_ALBUM}" target="_blank" rel="noreferrer">Open Google Photos Album</a>
          </div>
        </div>
      </section>
      <section class="section quote-board" data-tour="quote-board">
        <div class="memory-section-title">
          <div>
            <h3>Quote Board</h3>
            <p class="muted">Funny things said during the week, preserved before they vanish.</p>
          </div>
        </div>
        <form class="quote-form" id="quoteForm">
          <textarea class="textarea" name="quote" placeholder="Dziadzia trying to use the hot tub remote - 9:00 PM" required></textarea>
          <button class="primary" type="submit">Add quote</button>
        </form>
        <div class="quote-list">
          ${quotes.length ? quotes.map(renderQuoteCard).join("") : `<p class="muted">No quotes yet. This is a dangerous amount of trust in the family.</p>`}
        </div>
      </section>
    </div>
  `;
}

function renderHousePhotos(showHeader = true) {
  const activeIndex = Math.min(Math.max(state.photoIndex, 0), HOUSE_PHOTOS.length - 1);
  const activePhoto = HOUSE_PHOTOS[activeIndex];
  return `
    ${showHeader ? `
      <div class="page-title">
        <div>
          <h2>House Photos</h2>
          <p class="muted">A quick walkthrough of Carolina Sunrise before everyone starts claiming beds.</p>
        </div>
        <span class="photo-count">${activeIndex + 1} of ${HOUSE_PHOTOS.length}</span>
      </div>
    ` : ""}
    <section class="photo-gallery ${showHeader ? "" : "embedded"}">
      <div class="photo-stage">
        <img src="${activePhoto.src}" alt="${escapeHtml(activePhoto.title)}" />
        <button class="photo-nav prev" data-photo-step="-1" aria-label="Previous house photo">&lsaquo;</button>
        <button class="photo-nav next" data-photo-step="1" aria-label="Next house photo">&rsaquo;</button>
      </div>
    </section>
  `;
}

function renderQuoteCard(quote) {
  const reactions = quote.reactions || {};
  const comments = quote.comments || [];
  return `
    <article class="quote-card">
      <p>${escapeHtml(quote.text)}</p>
      <div class="quote-meta">Added by ${escapeHtml(quote.author || "Someone")} ${formatDateTime(quote.createdAt)}</div>
      <div class="reaction-row">
        ${REACTIONS.map((reaction) => {
          const families = reactions[reaction] || [];
          const active = families.includes(state.user);
          return `<button class="${active ? "active" : ""}" data-react-quote="${quote.id}" data-reaction="${reaction}">${reaction} ${families.length}</button>`;
        }).join("")}
      </div>
      <div class="comment-list">
        ${comments.length ? comments.map((comment) => `
          <div class="quote-comment">
            <strong>${escapeHtml(comment.author || "Someone")}</strong>
            <span>${escapeHtml(comment.text)}</span>
          </div>
        `).join("") : ""}
      </div>
      <form class="comment-form" data-comment-quote="${quote.id}">
        <input class="field" name="comment" placeholder="Add a comment..." required />
        <button class="secondary" type="submit">Comment</button>
      </form>
    </article>
  `;
}

function formatDateTime(value) {
  if (!value) return "";
  try {
    return new Intl.DateTimeFormat(undefined, {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit"
    }).format(new Date(value));
  } catch {
    return "";
  }
}

function renderResponsibilityGroup(label, items) {
  return `
    <section class="section">
      <h3>${label}</h3>
      <div class="item-list">
        ${items.length ? items.map(renderResponsibilityItem).join("") : `<p class="muted">No ${label.toLowerCase()} claimed.</p>`}
      </div>
    </section>
  `;
}

function renderResponsibilityItem(item) {
  const needsExpand = (item.details || "").length > 120;
  return `
    <article class="item responsibility-item ${item.completed ? "completed" : ""}">
      <div>
        <h3>${escapeHtml(item.title)}</h3>
        ${renderItemDetails(item.details, needsExpand)}
      </div>
      <div class="tag-row">
        ${item.day ? `<span class="tag sun">${escapeHtml(item.day)}</span>` : ""}
        ${item.meal ? `<span class="tag">${escapeHtml(item.meal)}</span>` : ""}
        ${item.quantity ? `<span class="tag">Qty: ${escapeHtml(item.quantity)}</span>` : ""}
        ${item.category ? `<span class="tag">${escapeHtml(item.category)}</span>` : ""}
        ${item.bring_or_buy ? `<span class="tag coral">${escapeHtml(item.bring_or_buy)}</span>` : ""}
        ${item.completed ? `<span class="tag done">Completed</span>` : ""}
      </div>
    </article>
  `;
}

function renderMeals() {
  const allMeals = state.items.filter((item) => item.type === "meal");
  const meals = filterByFamily(allMeals, state.filters.meals);
  const scheduledMeals = new Set(DAYS);
  const unscheduledMeals = meals.filter((item) => !scheduledMeals.has(item.day));
  const activeDays = state.mealDay === "all" ? DAYS : DAYS.filter((day) => day === state.mealDay);
  return `
    <div class="page-title">
      <div>
        <h2>Weekly Meal Plan</h2>
        <p class="muted">Breakfast, lunch, dinner, and optional shared snack slots are ready to claim.</p>
      </div>
      <button class="primary" data-open-form="meal">Add meal</button>
    </div>
    ${renderItemForm("meal")}
    ${renderFamilyFilter("meals", "Filter meal plan by family")}
    ${renderMealDayPicker()}
    <section class="meal-grid ${activeDays.length === 1 ? "single-day" : ""}" data-tour="meal-board">
      ${activeDays.map((day, index) => renderMealDay(day, meals, allMeals, index === 0)).join("")}
      ${unscheduledMeals.length ? `
        <div class="day-column">
          <h3>Unscheduled</h3>
          ${unscheduledMeals.map(renderItem).join("")}
        </div>
      ` : ""}
    </section>
  `;
}

function renderMealDayPicker() {
  return `
    <section class="meal-day-picker" aria-label="Choose meal plan day">
      <button class="${state.mealDay === "all" ? "active" : ""}" data-meal-day="all">All days</button>
      ${DAYS.map((day) => `
        <button class="${state.mealDay === day ? "active" : ""}" data-meal-day="${escapeHtml(day)}">${escapeHtml(shortDayLabel(day))}</button>
      `).join("")}
    </section>
  `;
}

function shortDayLabel(day) {
  return day.split(",")[0];
}

function standardSlotsForDay(day) {
  const slots = day === DAYS[0] ? STANDARD_MEALS.filter((meal) => meal !== "Breakfast") : STANDARD_MEALS;
  return [...slots, ...OPTIONAL_MEALS];
}

function renderMealDay(day, visibleMeals, allMeals, isTourTarget = false) {
  const dayMeals = visibleMeals.filter((item) => item.day === day);
  const standardSlots = standardSlotsForDay(day);
  const cards = standardSlots.map((meal) => renderMealSlot(day, meal, dayMeals, allMeals)).join("");
  const extras = dayMeals
    .filter((item) => !standardSlots.includes(item.meal))
    .map(renderItem)
    .join("");

  return `
    <div class="day-column"${isTourTarget ? ` data-tour="meal-day-card"` : ""}>
      <div class="day-heading">
        <h3>${escapeHtml(day)}</h3>
        <span>${standardSlots.length} slots</span>
      </div>
      <div class="meal-slot-list">
        ${cards}
        ${extras}
      </div>
    </div>
  `;
}

function renderMealSlot(day, meal, visibleMeals, allMeals) {
  const slotItems = visibleMeals.filter((item) => item.meal === meal);
  if (slotItems.length) {
    return `
      <div class="meal-slot filled">
        <div class="meal-slot-header">
          <span>${escapeHtml(meal)}</span>
          <span>${slotItems.length > 1 ? `${slotItems.length} ideas` : "Planned"}</span>
        </div>
        ${slotItems.map(renderCompactMealItem).join("")}
      </div>
    `;
  }

  const existingSlot = allMeals.some((item) => item.day === day && item.meal === meal);
  if (existingSlot || !["all", "unclaimed"].includes(state.filters.meals)) return "";

  return renderOpenMealSlot(day, meal);
}

function renderCompactMealItem(item) {
  const owner = item.owner || "";
  const canClaim = !owner || owner !== state.user;
  const status = owner ? "Claimed" : "Open";
  return `
    <article class="meal-claim-card ${owner ? "claimed" : "needs-owner"}" data-item-id="${item.id}">
      <details class="meal-claim-details">
        <summary>
          <div class="meal-claim-copy">
            <div class="meal-claim-topline">
              <span>${escapeHtml(item.meal || "Meal")}</span>
              <strong>${status}</strong>
            </div>
            <h3>${escapeHtml(item.title)}</h3>
            <div class="meal-claim-owner">
              ${owner ? renderFamilyAvatar(owner, "tiny-avatar") : icon("family", "mini-icon")}
              <span>${owner ? escapeHtml(owner) : "Anyone can claim"}</span>
            </div>
          </div>
        </summary>
        <div class="meal-claim-extra">
          ${item.details ? `<p>${escapeHtml(item.details)}</p>` : `<p class="muted">No extra notes yet.</p>`}
          <div class="tag-row">
            ${item.day ? `<span class="tag sun">${escapeHtml(item.day)}</span>` : ""}
            ${item.category ? `<span class="tag">${escapeHtml(item.category)}</span>` : ""}
            ${item.bring_or_buy ? `<span class="tag coral">${escapeHtml(item.bring_or_buy)}</span>` : ""}
            ${item.created_by ? `<span class="tag meta-tag">Added by ${escapeHtml(item.created_by)}</span>` : ""}
          </div>
          <div class="item-actions">
            <button class="secondary" data-edit="${item.id}">Edit</button>
            <button class="secondary" data-claim="${item.id}">${canClaim ? "Claim" : "Release"}</button>
            ${item.status !== "Pinned" ? `<button class="danger" data-delete="${item.id}">Delete</button>` : ""}
          </div>
        </div>
      </details>
    </article>
  `;
}

function renderOpenMealSlot(day, meal) {
  const optional = OPTIONAL_MEALS.includes(meal);
  return `
    <article class="meal-slot open ${optional ? "optional" : ""}">
      <div>
        <div class="meal-slot-header">
          <span>${escapeHtml(meal)}</span>
          <span>${optional ? "Optional" : "Open"}</span>
        </div>
        <h3>${optional ? "Shared snack slot" : `Open ${meal.toLowerCase()}`}</h3>
        <p class="muted">${optional ? "Anyone Can Claim" : "Anyone Can Claim"}</p>
      </div>
      <div class="item-actions">
        <button class="secondary" data-edit-slot-day="${escapeHtml(day)}" data-edit-slot-meal="${escapeHtml(meal)}">Add details</button>
        <button class="primary" data-claim-slot-day="${escapeHtml(day)}" data-claim-slot-meal="${escapeHtml(meal)}"${day === DAYS[0] && meal === "Lunch" ? ` data-tour="claim-meals"` : ""}>Claim</button>
      </div>
    </article>
  `;
}

function getOpenMealSlots() {
  const meals = state.items.filter((item) => item.type === "meal");
  const savedOpenMeals = meals.filter((item) => !item.owner);
  const derivedOpenSlots = DAYS.flatMap((day) => standardSlotsForDay(day).map((meal) => ({ day, meal })))
    .filter((slot) => !meals.some((item) => item.day === slot.day && item.meal === slot.meal))
    .map((slot) => ({
      title: OPTIONAL_MEALS.includes(slot.meal) ? "Shared snacks" : slot.meal,
      day: slot.day,
      meal: slot.meal
    }));

  return [...savedOpenMeals, ...derivedOpenSlots];
}

function renderClaimPage(type, title, intro) {
  const supportsCompletion = type === "grocery" || type === "supply";
  let scopedItems = filterByFamily(state.items.filter((item) => item.type === type), state.filters[type]);
  if (type === "grocery" && state.groceryCategory !== "all") {
    scopedItems = scopedItems.filter((item) => item.category === state.groceryCategory);
  }
  const items = supportsCompletion && state.hideCompleted[type]
    ? scopedItems.filter((item) => !item.completed)
    : scopedItems;
  const completedCount = scopedItems.filter((item) => item.completed).length;
  return `
    <div class="page-title">
      <div>
        <h2>${title}</h2>
        <p class="muted">${intro}</p>
      </div>
      <button class="primary" data-open-form="${type}"${type === "grocery" ? ` data-tour="add-grocery-item"` : type === "supply" ? ` data-tour="add-packing-item"` : ""}>Add item</button>
    </div>
    ${renderItemForm(type)}
    ${renderFamilyFilter(type, `Filter ${title.toLowerCase()} by family`)}
    ${type === "grocery" ? renderGroceryCategoryFilter() : ""}
    ${supportsCompletion ? renderCompletedToggle(type, completedCount) : ""}
    <section class="item-list"${type === "grocery" ? ` data-tour="grocery-list"` : type === "supply" ? ` data-tour="packing-list"` : ""}>
      ${items.map(renderItem).join("") || `<p class="muted">Nothing here yet.</p>`}
    </section>
  `;
}

function renderCompletedToggle(type, completedCount) {
  return `
    <section class="list-options">
      <label class="check-control">
        <input type="checkbox" data-hide-completed="${type}" ${state.hideCompleted[type] ? "checked" : ""} />
        Hide completed ${completedCount ? `(${completedCount})` : ""}
      </label>
    </section>
  `;
}

function filterByFamily(items, filter) {
  if (!filter || filter === "all") return items;
  if (filter === "unclaimed") return items.filter((item) => !item.owner);
  return items.filter((item) => item.owner === filter);
}

function groceryCategoryOptions() {
  const savedCategories = state.items
    .filter((item) => item.type === "grocery" && item.category)
    .map((item) => item.category.trim())
    .filter(Boolean);
  return [...new Set([...GROCERY_CATEGORIES, ...savedCategories])]
    .sort((a, b) => a.localeCompare(b));
}

function renderGroceryCategoryFilter() {
  const categories = groceryCategoryOptions();
  return `
    <section class="filter-bar" aria-label="Filter groceries by category">
      <span>Filter groceries by category</span>
      <button class="${state.groceryCategory === "all" ? "active" : ""}" data-grocery-category="all">All categories</button>
      ${categories.map((category) => `
        <button class="${state.groceryCategory === category ? "active" : ""}" data-grocery-category="${escapeHtml(category)}">${escapeHtml(category)}</button>
      `).join("")}
    </section>
  `;
}

function renderFamilyFilter(key, label) {
  const options = [
    ["all", "All"],
    ["unclaimed", "Unclaimed"],
    [state.user, "Mine"],
    ...FAMILIES.filter((family) => family !== state.user).map((family) => [family, family])
  ].filter(([value]) => value);
  return `
    <section class="filter-bar" aria-label="${escapeHtml(label)}">
      <span>${escapeHtml(label)}</span>
      <select class="field mobile-filter-select" data-filter-select="${key}" aria-label="${escapeHtml(label)}">
        ${options.map(([value, text]) => `<option value="${escapeHtml(value)}" ${state.filters[key] === value ? "selected" : ""}>${escapeHtml(text)}</option>`).join("")}
      </select>
      <button class="${state.filters[key] === "all" ? "active" : ""}" data-filter-key="${key}" data-filter-value="all">All</button>
      <button class="${state.filters[key] === "unclaimed" ? "active" : ""}" data-filter-key="${key}" data-filter-value="unclaimed">Unclaimed</button>
      <button class="${state.filters[key] === state.user ? "active" : ""}" data-filter-key="${key}" data-filter-value="${escapeHtml(state.user)}">Mine</button>
      ${FAMILIES.filter((family) => family !== state.user).map((family) => `<button class="${state.filters[key] === family ? "active" : ""}" data-filter-key="${key}" data-filter-value="${escapeHtml(family)}">${escapeHtml(family)}</button>`).join("")}
    </section>
  `;
}

function renderSchedule() {
  const items = state.items.filter((item) => item.type === "schedule_note");
  const ideas = state.items.filter((item) => item.type === "schedule_note" && item.category === ACTIVITY_IDEA_CATEGORY);
  return `
    <div class="page-title">
      <div>
        <h2>Weekly Schedule</h2>
        <p class="muted">Pinned events and family suggestions, tagged by whoever adds them.</p>
      </div>
      <button class="primary" data-open-form="schedule_note">Suggest event</button>
    </div>
    ${renderItemForm("schedule_note")}
    <section class="meal-grid schedule-grid" data-tour="schedule-board">
      ${DAYS.map((day) => {
        const dayItems = items.filter((item) => item.day === day);
        return `
          <div class="day-column schedule-dropzone" data-schedule-day="${escapeHtml(day)}"${day === DAYS[0] ? ` data-tour="schedule-day-card"` : ""}>
            <div class="day-heading">
              <h3>${day}</h3>
              <span>${dayItems.length} planned</span>
            </div>
            <div class="item-list">
              ${dayItems.length ? dayItems.map(renderItem).join("") : `
                <div class="schedule-empty">
                  <strong>No plans yet</strong>
                  <div class="schedule-empty-actions">
                    <button class="secondary" data-open-form="schedule_note">Add plan</button>
                    <button class="ghost-button" data-scroll-ideas>Choose from ideas</button>
                  </div>
                </div>
              `}
            </div>
          </div>
        `;
      }).join("")}
    </section>
    <section class="section activity-ideas" id="activityIdeas" data-tour="activity-ideas">
      <div class="page-title compact" data-tour="suggest-schedule-ideas">
        <div>
          <h2>Activity Ideas</h2>
          <p class="muted">Add ideas and vote as your selected family.</p>
        </div>
        <button class="primary" data-open-form="activity_idea">Add idea</button>
      </div>
      ${renderItemForm("activity_idea")}
      <div class="item-list">
        ${ideas.length ? renderActivityIdeas(ideas) : `<p class="muted">No activity ideas yet.</p>`}
      </div>
    </section>
  `;
}

function renderActivityIdeas(ideas) {
  const scored = ideas
    .map((idea) => ({ idea, counts: voteCounts(idea.votes), score: popularityScore(idea.votes) }))
    .sort((a, b) => b.score - a.score || a.idea.title.localeCompare(b.idea.title));
  const topScore = Math.max(0, ...scored.map((entry) => entry.score));

  return scored.map(({ idea, counts, score }) => renderActivityIdeaCard(idea, counts, topScore > 0 && score === topScore)).join("");
}

function renderActivityIdeaCard(item, counts, popular) {
  const familyVote = normalizeVotes(item.votes)[state.user] || "";
  const needsExpand = (item.details || "").length > 120;
  const canClaim = !item.owner || item.owner !== state.user;
  return `
    <article class="item activity-card ${popular ? "popular" : ""}" data-item-id="${item.id}" draggable="true" data-drag-idea="${item.id}">
      <div class="activity-card-head">
        <div>
          <h3>${escapeHtml(item.title)}</h3>
          ${renderItemDetails(item.details, needsExpand)}
        </div>
        <details class="overflow-menu activity-menu">
          <summary aria-label="Activity idea actions">...</summary>
          <div>
            <button class="secondary" data-edit="${item.id}">Edit</button>
            <button class="secondary" data-claim="${item.id}">${canClaim ? "Claim" : "Release"}</button>
            <button class="danger" data-delete="${item.id}">Delete</button>
          </div>
        </details>
      </div>
      <div class="tag-row">
        ${item.day ? `<span class="tag sun">${escapeHtml(item.day)}</span>` : ""}
        ${item.time_slot ? `<span class="tag">${escapeHtml(item.time_slot)}</span>` : ""}
        ${popular ? `<span class="tag popular-tag">Most popular</span>` : ""}
        ${item.owner ? `<span class="tag owner-tag">${escapeHtml(item.owner)}</span>` : ""}
        ${item.created_by ? `<span class="tag">Added by ${escapeHtml(item.created_by)}</span>` : ""}
      </div>
      <div class="vote-row" aria-label="Vote for ${escapeHtml(item.title)}">
        ${["yes", "maybe", "no"].map((vote) => `
          <button class="${familyVote === vote ? "active" : ""}" data-vote-idea="${item.id}" data-vote-value="${vote}">
            ${voteLabel(vote)} <span>${counts[vote]}</span>
          </button>
        `).join("")}
      </div>
    </article>
  `;
}

function normalizeVotes(votes = {}) {
  if (Array.isArray(votes)) {
    return votes.reduce((normalized, entry) => {
      const family = entry.family || entry.owner || entry.name;
      const vote = String(entry.vote || entry.value || "").toLowerCase();
      if (FAMILIES.includes(family) && ["yes", "maybe", "no"].includes(vote)) normalized[family] = vote;
      return normalized;
    }, {});
  }

  return Object.entries(votes || {}).reduce((normalized, [familyOrVote, voteOrFamilies]) => {
    if (Array.isArray(voteOrFamilies)) {
      const vote = familyOrVote.toLowerCase();
      if (["yes", "maybe", "no"].includes(vote)) {
        [...new Set(voteOrFamilies)].forEach((family) => {
          if (FAMILIES.includes(family)) normalized[family] = vote;
        });
      }
      return normalized;
    }

    const vote = String(voteOrFamilies || "").toLowerCase();
    if (FAMILIES.includes(familyOrVote) && ["yes", "maybe", "no"].includes(vote)) normalized[familyOrVote] = vote;
    return normalized;
  }, {});
}

function voteCounts(votes = {}) {
  return Object.values(normalizeVotes(votes)).reduce((counts, vote) => {
    if (counts[vote] !== undefined) counts[vote] += 1;
    return counts;
  }, { yes: 0, maybe: 0, no: 0 });
}

function popularityScore(votes = {}) {
  const counts = voteCounts(votes);
  return counts.yes * 2 + counts.maybe - counts.no;
}

function voteLabel(vote) {
  return vote === "yes" ? "Yes" : vote === "maybe" ? "Maybe" : "No";
}

function resolveItemCategory(type, data) {
  if (type === "activity_idea") return ACTIVITY_IDEA_CATEGORY;
  if (type === "grocery" && data.category === NEW_GROCERY_CATEGORY_VALUE) {
    return (data.new_category || "").trim();
  }
  return data.category || "";
}

function resolveScheduleTime(data) {
  if (data.time_slot === SPECIFIC_TIME_VALUE) return (data.specific_time || "").trim();
  return data.time_slot || "";
}

function renderInfo() {
  const info = state.houseInfo;
  const facts = info.propertyFacts || {};
  const property = {
    summary: facts.description,
    address: info.address,
    bedrooms: facts.bedrooms ? `Bedrooms: ${facts.bedrooms}` : "",
    bathrooms: facts.bathrooms ? `Bathrooms: ${facts.bathrooms}` : "",
    sleeps: facts.sleeps ? `Sleeps: ${facts.sleeps}` : "",
    amenities: facts.amenities || []
  };
  const mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(info.address || HOUSE_ADDRESS)}&travelmode=driving`;
  return `
    <section class="hero info-hero">
      <div>
        <h2>Carolina Sunrise</h2>
        <p>${escapeHtml(info.address || HOUSE_ADDRESS)}</p>
      </div>
      <a class="directions-button" href="${mapsUrl}" target="_blank" rel="noreferrer" data-tour="directions-button">Directions to House</a>
    </section>
    ${renderHousePhotos(false)}
    <div class="info-layout">
      <section class="section">
        <h3>House Details</h3>
        <p><a href="${PROPERTY_URL}" target="_blank" rel="noreferrer">Open Carolina Sunrise listing</a></p>
        <div class="fact-grid">
          ${renderFact("Location", facts.location)}
          ${renderFact("Area", facts.area)}
          ${renderFact("Bedrooms", facts.bedrooms)}
          ${renderFact("Sleeps", facts.sleeps)}
          ${renderFact("Bathrooms", facts.bathrooms)}
          ${renderFact("Parking Passes", facts.parkingPasses)}
        </div>
        ${property ? `
          <div class="property-facts">
            <h4>Property details</h4>
            <p>${escapeHtml(property.summary)}</p>
            ${property.address ? `<p><strong>Address:</strong> ${escapeHtml(property.address)}</p>` : ""}
            ${property.bedrooms || property.bathrooms || property.sleeps ? `
              <p><strong>Rooms:</strong> ${[property.bedrooms, property.bathrooms, property.sleeps].filter(Boolean).map(escapeHtml).join(" · ")}</p>
            ` : ""}
            ${property.amenities?.length ? `<p><strong>Amenities:</strong> ${property.amenities.slice(0, 12).map(escapeHtml).join(", ")}</p>` : ""}
          </div>
        ` : `<p class="muted">Use Import property details after deploying to Netlify, or run locally with Netlify Dev. A plain browser preview cannot reliably fetch Elliott Realty because cross-site page requests are usually blocked.</p>`}
        <div class="property-facts">
          <h4>Bedding</h4>
          <ul class="compact-list">${(facts.bedding || []).map((bed) => `<li>${escapeHtml(bed)}</li>`).join("")}</ul>
        </div>
      </section>
      <section class="section practical-info" data-tour="practical-info">
        <div class="section-heading" data-tour="practical-info-header">
          <h3>Practical Info</h3>
          <p class="muted">The stuff everyone will actually need during the week.</p>
        </div>
        <div class="practical-grid">
          ${renderPracticalFact("Address", info.address || HOUSE_ADDRESS, true)}
          ${renderPracticalFact("Check-in time", info.checkInTime, true)}
          ${renderPracticalFact("Check-out time", info.checkOutTime, true)}
          ${renderPracticalFact("Door code", info.doorCode, true)}
          ${renderPracticalFact("Wi-Fi", info.wifi, true)}
          ${renderPracticalFact("Parking notes", info.parkingNotes)}
          ${renderPracticalFact("Trash instructions", info.trashInstructions)}
          ${renderPracticalFact("Linen/towel notes", info.linenTowelNotes)}
          ${renderPracticalFact("Emergency contact", info.emergencyContact)}
          ${renderPracticalFact("House rules", info.houseRules)}
        </div>
      </section>
    </div>
  `;
}

function renderHouseField(name, label, value, multiline = false) {
  return `
    <label class="${multiline ? "wide" : ""}">
      ${label}
      ${multiline
        ? `<textarea class="textarea" name="${name}">${escapeHtml(value || "")}</textarea>`
        : `<input class="field" name="${name}" value="${escapeHtml(value || "")}" />`}
    </label>
  `;
}

function renderFact(label, value) {
  return `
    <div class="fact">
      <span>${escapeHtml(label)}</span>
      <strong>${escapeHtml(value || "Add later")}</strong>
    </div>
  `;
}

function renderPracticalFact(label, value, important = false) {
  const tourAttr = label === "Wi-Fi" ? ` data-tour="wifi-info"` : "";
  return `
    <div class="practical-fact ${important ? "important" : ""}"${tourAttr}>
      <span>${escapeHtml(label)}</span>
      <strong>${escapeHtml(value || "Add later")}</strong>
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
        <button class="secondary" type="button" id="replayTour">Replay app tour</button>
      </div>
      ${state.backendError ? `<div class="backend-error"><strong>Backend error:</strong> ${escapeHtml(state.backendError)}</div>` : ""}
      <p class="muted">Supabase credentials are read only by Netlify Functions from environment variables. Set <code>SUPABASE_URL</code> and <code>SUPABASE_ANON_KEY</code> in Netlify, then redeploy.</p>
    </section>
  `;
}

function renderItemForm(type) {
  const formId = `${type}Form`;
  const titleLabel = type === "activity_idea" ? "Activity idea" : type === "schedule_note" ? "Event or suggestion" : type === "meal" ? "Meal idea" : "Item";
  return `
    <section class="section" id="${formId}" hidden>
      <h3>${type === "activity_idea" ? "Add activity idea" : type === "schedule_note" ? "Add schedule suggestion" : `Add ${type}`}</h3>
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
        ${type === "schedule_note" || type === "activity_idea" ? renderTimeField() : ""}
        ${type === "meal" ? `
          <label>
            Meal
            <select class="field" name="meal">${MEALS.map((meal) => `<option>${meal}</option>`).join("")}</select>
          </label>
        ` : ""}
        ${type === "grocery" || type === "supply" ? `
          <label>
            Quantity
            <input class="field" name="quantity" placeholder="2 packs, 1 cooler, enough for dinner..." />
          </label>
        ` : ""}
        ${type !== "schedule_note" && type !== "activity_idea" ? `
          <label>
            Bring or buy
            <select class="field" name="bring_or_buy">
              <option>Bring</option>
              <option>Buy there</option>
              <option>Decide later</option>
            </select>
          </label>
        ` : ""}
        ${renderCategoryField(type)}
        ${type !== "activity_idea" ? `<label>
          Assigned family
          <select class="field" name="owner">
            <option value="">Unclaimed</option>
            ${FAMILIES.map((family) => `<option>${family}</option>`).join("")}
          </select>
        </label>` : ""}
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

function renderTimeField() {
  return `
    <label>
      Time
      <select class="field" name="time_slot" data-time-select>
        <option value="">No specific time</option>
        ${TIME_OF_DAY_OPTIONS.map((time) => `<option value="${time}">${time}</option>`).join("")}
        <option value="${SPECIFIC_TIME_VALUE}">Specific time...</option>
      </select>
    </label>
    <label data-specific-time-field hidden>
      Specific time
      <input class="field" name="specific_time" placeholder="7:30 PM, after lunch..." />
    </label>
  `;
}

function renderCategoryField(type) {
  if (type === "grocery") {
    return `
      <label>
        Category
        <select class="field" name="category" data-grocery-category-select>
          <option value="">Choose category</option>
          ${groceryCategoryOptions().map((category) => `<option value="${escapeHtml(category)}">${escapeHtml(category)}</option>`).join("")}
          <option value="${NEW_GROCERY_CATEGORY_VALUE}">Add new category...</option>
        </select>
      </label>
      <label data-new-grocery-category-field hidden>
        New category
        <input class="field" name="new_category" placeholder="Type new category" />
      </label>
    `;
  }

  const placeholder = type === "activity_idea"
    ? "Beach, rainy day, restaurant..."
    : type === "meal"
      ? "Dinner, easy, kid-friendly..."
      : "Beach, house, breakfast...";

  return `
    <label>
      Category
      <input class="field" name="category" placeholder="${placeholder}" />
    </label>
  `;
}

function renderItem(item) {
  if (item.type === "grocery" || item.type === "supply") return renderChecklistItem(item);

  const owner = item.owner || "Unclaimed";
  const canClaim = !item.owner || item.owner !== state.user;
  const supportsCompletion = item.type === "grocery" || item.type === "supply";
  const completedLabel = item.type === "grocery" ? "Bought" : item.type === "supply" ? "Packed/done" : "Done";
  const needsExpand = (item.details || "").length > 120;
  return `
    <article class="item ${item.completed ? "completed" : ""} ${item.owner ? "claimed" : "needs-owner"}" data-item-id="${item.id}">
      <div class="item-heading">
        ${supportsCompletion ? `
          <label class="item-check" title="${completedLabel}">
            <input type="checkbox" data-toggle-complete="${item.id}" ${item.completed ? "checked" : ""} />
            <span>${completedLabel}</span>
          </label>
        ` : ""}
        <div>
          <h3>${escapeHtml(item.title)}</h3>
          ${!item.completed ? renderItemDetails(item.details, needsExpand) : ""}
        </div>
      </div>
      <div class="tag-row">
        ${!item.owner ? `<span class="tag needs-tag">Needs someone</span>` : ""}
        ${item.day ? `<span class="tag sun">${escapeHtml(item.day)}</span>` : ""}
        ${item.time_slot ? `<span class="tag">${escapeHtml(item.time_slot)}</span>` : ""}
        ${item.meal ? `<span class="tag">${escapeHtml(item.meal)}</span>` : ""}
        ${item.quantity ? `<span class="tag">Qty: ${escapeHtml(item.quantity)}</span>` : ""}
        ${item.category ? `<span class="tag">${escapeHtml(item.category)}</span>` : ""}
        ${item.bring_or_buy ? `<span class="tag coral">${escapeHtml(item.bring_or_buy)}</span>` : ""}
        ${item.completed ? `<span class="tag done">Completed</span>` : ""}
        ${item.owner ? `<span class="tag owner-tag">${escapeHtml(owner)}</span>` : ""}
        ${item.created_by ? `<span class="tag meta-tag">Added by ${escapeHtml(item.created_by)}</span>` : ""}
      </div>
      <div class="item-actions">
        <button class="secondary" data-edit="${item.id}">Edit</button>
        <button class="secondary" data-claim="${item.id}">${canClaim ? "Claim" : "Release"}</button>
        ${item.status !== "Pinned" ? `<button class="danger" data-delete="${item.id}">Delete</button>` : ""}
      </div>
    </article>
  `;
}

function renderChecklistItem(item) {
  const owner = item.owner || "";
  const canClaim = !owner || owner !== state.user;
  const completedLabel = item.type === "grocery" ? "Bought" : "Packed";
  return `
    <article class="checklist-item ${item.completed ? "completed" : ""} ${owner ? "claimed" : "needs-owner"}" data-item-id="${item.id}">
      <label class="checklist-box" title="${completedLabel}">
        <input type="checkbox" data-toggle-complete="${item.id}" ${item.completed ? "checked" : ""} />
        <span></span>
      </label>
      <div class="checklist-main">
        <div class="checklist-title-row">
          <h3>${escapeHtml(item.title)}</h3>
          <span class="status-chip ${item.completed ? "done" : owner ? "claimed" : "needs"}">${item.completed ? "Done" : owner ? "Claimed" : "Needs someone"}</span>
        </div>
        <div class="checklist-meta">
          ${item.quantity ? `<span>Qty: ${escapeHtml(item.quantity)}</span>` : ""}
          ${item.category ? `<span>${escapeHtml(item.category)}</span>` : ""}
          ${item.bring_or_buy ? `<span>${escapeHtml(item.bring_or_buy)}</span>` : ""}
          ${owner ? `<span>${escapeHtml(owner)}</span>` : ""}
        </div>
      </div>
      <details class="overflow-menu">
        <summary aria-label="Item actions">...</summary>
        <div>
          ${item.details ? `<p>${escapeHtml(item.details)}</p>` : ""}
          <button class="secondary" data-edit="${item.id}">Edit</button>
          <button class="secondary" data-claim="${item.id}">${canClaim ? "Claim" : "Release"}</button>
          ${item.status !== "Pinned" ? `<button class="danger" data-delete="${item.id}">Delete</button>` : ""}
        </div>
      </details>
    </article>
  `;
}

function renderItemDetails(details = "", expandable = false) {
  if (!details) return "";
  if (!expandable) return `<p class="item-detail-preview">${escapeHtml(details)}</p>`;
  return `
    <p class="item-detail-preview">${escapeHtml(details)}</p>
    <details class="item-details">
      <summary>More</summary>
      <p>${escapeHtml(details)}</p>
    </details>
  `;
}

function newMealSlotItem(day, meal, owner = "") {
  const optional = OPTIONAL_MEALS.includes(meal);
  return {
    id: uid("meal"),
    type: "meal",
    title: optional ? "Shared snacks" : meal,
    details: "",
    day,
    meal,
    category: optional ? "Optional shared snack" : "Standard meal slot",
    owner,
    status: owner ? "Claimed" : "Unclaimed",
    bring_or_buy: "Decide later",
    created_by: state.user || "Unknown family",
    updated_by: state.user || "Unknown family"
  };
}

function openMealSlotForm(day, meal) {
  const formShell = document.getElementById("mealForm");
  if (!formShell) return;
  formShell.hidden = false;

  const form = formShell.querySelector("form");
  form.reset();
  form.elements.id.value = "";
  form.elements.title.value = OPTIONAL_MEALS.includes(meal) ? "Shared snacks" : meal;
  form.elements.day.value = day;
  form.elements.meal.value = meal;
  form.elements.category.value = OPTIONAL_MEALS.includes(meal) ? "Optional shared snack" : "Standard meal slot";
  form.elements.owner.value = "";
  form.elements.bring_or_buy.value = "Decide later";
  formShell.scrollIntoView({ behavior: "smooth", block: "start" });
}

function claimMealSlot(day, meal) {
  saveItem(newMealSlotItem(day, meal, state.user));
}

function bindEvents() {
  setupMobileHeaderScroll();

  document.querySelectorAll("[data-view]").forEach((button) => {
    button.addEventListener("click", () => {
      state.view = button.dataset.view;
      state.mobileAccountMenuOpen = false;
      state.mobileAccountSwitcherOpen = false;
      render();
    });
  });

  document.getElementById("userSelect")?.addEventListener("change", (event) => setUser(event.target.value));
  document.getElementById("mobileUserSelect")?.addEventListener("change", (event) => setUser(event.target.value));

  document.querySelector("[data-toggle-account-menu]")?.addEventListener("click", () => {
    state.mobileAccountMenuOpen = !state.mobileAccountMenuOpen;
    if (!state.mobileAccountMenuOpen) state.mobileAccountSwitcherOpen = false;
    render();
  });

  document.querySelector("[data-toggle-account-switcher]")?.addEventListener("click", () => {
    state.mobileAccountSwitcherOpen = !state.mobileAccountSwitcherOpen;
    render();
  });

  document.querySelectorAll("[data-pick-user]").forEach((button) => {
    button.addEventListener("click", () => setUser(button.dataset.pickUser));
  });

  document.querySelectorAll("[data-question]").forEach((button) => {
    button.addEventListener("click", () => askQuestion(button.dataset.question));
  });

  document.querySelectorAll("[data-scroll-ideas]").forEach((button) => {
    button.addEventListener("click", () => {
      document.getElementById("activityIdeas")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  document.querySelectorAll("[data-filter-key]").forEach((button) => {
    button.addEventListener("click", () => {
      state.filters[button.dataset.filterKey] = button.dataset.filterValue;
      render();
    });
  });

  document.querySelectorAll("[data-filter-select]").forEach((select) => {
    select.addEventListener("change", () => {
      state.filters[select.dataset.filterSelect] = select.value;
      render();
    });
  });

  document.querySelectorAll("[data-grocery-category]").forEach((button) => {
    button.addEventListener("click", () => {
      state.groceryCategory = button.dataset.groceryCategory;
      render();
    });
  });

  document.querySelectorAll("[data-grocery-category-select]").forEach((select) => {
    select.addEventListener("change", () => syncNewGroceryCategoryField(select));
    syncNewGroceryCategoryField(select);
  });

  document.querySelectorAll("[data-time-select]").forEach((select) => {
    select.addEventListener("change", () => syncSpecificTimeField(select));
    syncSpecificTimeField(select);
  });

  document.querySelectorAll("[data-meal-day]").forEach((button) => {
    button.addEventListener("click", () => {
      state.mealDay = button.dataset.mealDay;
      render();
    });
  });

  document.querySelectorAll("[data-photo-index]").forEach((button) => {
    button.addEventListener("click", () => {
      state.photoIndex = Number(button.dataset.photoIndex) || 0;
      render();
    });
  });

  document.querySelectorAll("[data-photo-step]").forEach((button) => {
    button.addEventListener("click", () => {
      const step = Number(button.dataset.photoStep) || 0;
      state.photoIndex = (state.photoIndex + step + HOUSE_PHOTOS.length) % HOUSE_PHOTOS.length;
      render();
    });
  });

  document.getElementById("houseInfoForm")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget).entries());
    saveHouseInfo({
      ...state.houseInfo,
      ...data,
      propertyFacts: state.houseInfo.propertyFacts
    });
  });

  document.getElementById("chatForm")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const question = new FormData(event.currentTarget).get("question").trim();
    if (question) {
      askQuestion(question);
      event.currentTarget.reset();
    }
  });

  document.getElementById("quoteForm")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = new FormData(event.currentTarget).get("quote").trim();
    if (!text) return;
    saveMemoryBoard({
      quotes: [
        {
          id: uid("quote"),
          text,
          author: state.user || "Someone",
          createdAt: new Date().toISOString(),
          reactions: {},
          comments: []
        },
        ...(state.memoryBoard.quotes || [])
      ]
    });
  });

  document.querySelectorAll("[data-comment-quote]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const text = new FormData(form).get("comment").trim();
      if (!text) return;
      const quotes = (state.memoryBoard.quotes || []).map((quote) => {
        if (quote.id !== form.dataset.commentQuote) return quote;
        return {
          ...quote,
          comments: [
            ...(quote.comments || []),
            {
              id: uid("comment"),
              text,
              author: state.user || "Someone",
              createdAt: new Date().toISOString()
            }
          ]
        };
      });
      saveMemoryBoard({ quotes });
    });
  });

  document.querySelectorAll("[data-react-quote]").forEach((button) => {
    button.addEventListener("click", () => {
      const quotes = (state.memoryBoard.quotes || []).map((quote) => {
        if (quote.id !== button.dataset.reactQuote) return quote;
        const reactions = { ...(quote.reactions || {}) };
        const families = new Set(reactions[button.dataset.reaction] || []);
        if (families.has(state.user)) families.delete(state.user);
        else families.add(state.user);
        reactions[button.dataset.reaction] = [...families];
        return { ...quote, reactions };
      });
      saveMemoryBoard({ quotes });
    });
  });

  document.querySelectorAll("[data-open-form]").forEach((button) => {
    button.addEventListener("click", () => {
      const formView = {
        meal: "meals",
        grocery: "groceries",
        supply: "supplies",
        schedule_note: "schedule",
        activity_idea: "schedule"
      }[button.dataset.openForm];
      const form = document.getElementById(`${button.dataset.openForm}Form`);
      if (!form && formView) {
        state.view = formView;
        render();
        setTimeout(() => document.querySelector(`[data-open-form="${button.dataset.openForm}"]`)?.click(), 0);
        return;
      }
      if (!form) return;
      form.hidden = false;
      form.querySelector("form").reset();
      form.querySelector("[name=id]").value = "";
      if (form.querySelector("[name=owner]")) form.querySelector("[name=owner]").value = state.user || "";
      form.querySelectorAll("[data-grocery-category-select]").forEach(syncNewGroceryCategoryField);
      form.querySelectorAll("[data-time-select]").forEach(syncSpecificTimeField);
      form.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  document.querySelectorAll("[data-edit-slot-day]").forEach((button) => {
    button.addEventListener("click", () => openMealSlotForm(button.dataset.editSlotDay, button.dataset.editSlotMeal));
  });

  document.querySelectorAll("[data-claim-slot-day]").forEach((button) => {
    button.addEventListener("click", () => claimMealSlot(button.dataset.claimSlotDay, button.dataset.claimSlotMeal));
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
      const savedType = type === "activity_idea" ? "schedule_note" : type;
      const item = {
        ...(existing || {}),
        id: data.id || uid(type),
        type: savedType,
        title: data.title.trim(),
        details: data.details.trim(),
        day: data.day || "",
        time_slot: resolveScheduleTime(data),
        meal: data.meal || "",
        category: resolveItemCategory(type, data),
        owner: data.owner || "",
        status: type === "activity_idea" ? "Idea" : data.owner ? "Claimed" : type === "schedule_note" ? "Suggestion" : "Unclaimed",
        bring_or_buy: data.bring_or_buy || "",
        quantity: data.quantity || "",
        completed: existing?.completed || false,
        votes: existing?.votes || {},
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

  document.querySelectorAll("[data-toggle-complete]").forEach((checkbox) => {
    checkbox.addEventListener("change", () => {
      const item = state.items.find((candidate) => candidate.id === checkbox.dataset.toggleComplete);
      if (!item) return;
      saveItem({
        ...item,
        completed: checkbox.checked,
        status: checkbox.checked ? "Completed" : item.owner ? "Claimed" : "Unclaimed"
      });
    });
  });

  document.querySelectorAll("[data-hide-completed]").forEach((checkbox) => {
    checkbox.addEventListener("change", () => {
      state.hideCompleted[checkbox.dataset.hideCompleted] = checkbox.checked;
      render();
    });
  });

  document.querySelectorAll("[data-avatar-family]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      state.avatarPreview = button.dataset.avatarFamily;
      render();
    });
  });

  document.querySelector("[data-close-avatar]")?.addEventListener("click", (event) => {
    if (event.target.closest(".avatar-modal-card")) return;
    state.avatarPreview = "";
    render();
  });

  document.querySelectorAll("[data-delete]").forEach((button) => {
    button.addEventListener("click", () => {
      if (confirm("Delete this item?")) deleteItem(button.dataset.delete);
    });
  });

  document.querySelectorAll("[data-vote-idea]").forEach((button) => {
    button.addEventListener("click", () => {
      const item = state.items.find((candidate) => candidate.id === button.dataset.voteIdea);
      if (!item || !state.user) return;
      const votes = normalizeVotes(item.votes);
      votes[state.user] = button.dataset.voteValue;
      saveItem({ ...item, votes });
    });
  });

  document.querySelectorAll("[data-drag-idea]").forEach((card) => {
    card.addEventListener("dragstart", (event) => {
      event.dataTransfer.setData("text/plain", card.dataset.dragIdea);
      event.dataTransfer.effectAllowed = "move";
    });
  });

  document.querySelectorAll("[data-schedule-day]").forEach((zone) => {
    zone.addEventListener("dragover", (event) => {
      event.preventDefault();
      zone.classList.add("drag-over");
    });
    zone.addEventListener("dragleave", () => zone.classList.remove("drag-over"));
    zone.addEventListener("drop", (event) => {
      event.preventDefault();
      zone.classList.remove("drag-over");
      const id = event.dataTransfer.getData("text/plain");
      const item = state.items.find((candidate) => candidate.id === id);
      if (!item) return;
      saveItem({
        ...item,
        day: zone.dataset.scheduleDay,
        status: "Scheduled"
      });
    });
  });

  document.getElementById("reloadData")?.addEventListener("click", async () => {
    await loadItems();
    render();
  });

  document.getElementById("checkBackend")?.addEventListener("click", checkBackendHealth);
  document.getElementById("replayTour")?.addEventListener("click", () => startTour(0));

  document.querySelector("[data-tour-next]")?.addEventListener("click", () => moveTour(1));
  document.querySelector("[data-tour-prev]")?.addEventListener("click", () => moveTour(-1));
  document.querySelector("[data-tour-skip]")?.addEventListener("click", () => endTour(true));

  const chatLog = document.getElementById("chatLog");
  if (chatLog) chatLog.scrollTop = chatLog.scrollHeight;

  updateTourHighlight();
  maybeStartFirstRunTour();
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

function fillEditForm(id) {
  const item = state.items.find((candidate) => candidate.id === id);
  if (!item) return;
  const formType = item.category === ACTIVITY_IDEA_CATEGORY ? "activity_idea" : item.type;
  const formShell = document.getElementById(`${formType}Form`);
  formShell.hidden = false;
  const form = formShell.querySelector("form");
  ["id", "title", "details", "day", "time_slot", "meal", "category", "owner", "bring_or_buy", "quantity"].forEach((name) => {
    if (form.elements[name]) form.elements[name].value = item[name] || "";
  });
  if ((formType === "schedule_note" || formType === "activity_idea") && form.elements.time_slot) {
    const options = [...form.elements.time_slot.options].map((option) => option.value);
    if (item.time_slot && !options.includes(item.time_slot)) {
      form.elements.time_slot.value = SPECIFIC_TIME_VALUE;
      form.elements.specific_time.value = item.time_slot;
    }
    syncSpecificTimeField(form.elements.time_slot);
  }
  if (formType === "grocery" && form.elements.category) {
    const options = [...form.elements.category.options].map((option) => option.value);
    if (item.category && !options.includes(item.category)) {
      form.elements.category.value = NEW_GROCERY_CATEGORY_VALUE;
      form.elements.new_category.value = item.category;
    }
    syncNewGroceryCategoryField(form.elements.category);
  }
  formShell.scrollIntoView({ behavior: "smooth", block: "start" });
}

function syncNewGroceryCategoryField(select) {
  const form = select.closest("form");
  const field = form?.querySelector("[data-new-grocery-category-field]");
  const input = form?.elements.new_category;
  const isAdding = select.value === NEW_GROCERY_CATEGORY_VALUE;
  if (!field || !input) return;
  field.hidden = !isAdding;
  input.required = isAdding;
  if (!isAdding) input.value = "";
}

function syncSpecificTimeField(select) {
  const form = select.closest("form");
  const field = form?.querySelector("[data-specific-time-field]");
  const input = form?.elements.specific_time;
  const isSpecific = select.value === SPECIFIC_TIME_VALUE;
  if (!field || !input) return;
  field.hidden = !isSpecific;
  input.required = isSpecific;
  if (!isSpecific) input.value = "";
}

async function askQuestion(question) {
  state.chat.push({ role: "user", text: question });
  state.chat.push({ role: "assistant", text: "Thinking..." });
  render();
  const pendingIndex = state.chat.length - 1;

  try {
    const response = await backendRequest("trip-chat", {
      method: "POST",
      body: JSON.stringify({
        question,
        context: buildTripContext(),
        recentMessages: state.chat.slice(-8, -1)
      })
    });
    state.chat[pendingIndex] = {
      role: "assistant",
      text: response.answer || answerQuestion(question)
    };
  } catch (error) {
    state.chat[pendingIndex] = {
      role: "assistant",
      text: `${answerQuestion(question)}\n\nAI request failed: ${error.message}`
    };
  }
  render();
}

function buildTripContext() {
  return {
    trip: {
      name: "2026 Fill Family Beach Week",
      location: "North Myrtle Beach",
      dates: DAYS,
      families: FAMILIES,
      selectedFamily: state.user
    },
    houseInfo: state.houseInfo,
    meals: state.items.filter((item) => item.type === "meal"),
    groceries: state.items.filter((item) => item.type === "grocery"),
    supplies: state.items.filter((item) => item.type === "supply"),
    schedule: state.items.filter((item) => item.type === "schedule_note" && item.category !== ACTIVITY_IDEA_CATEGORY),
    activityIdeas: state.items.filter((item) => item.type === "schedule_note" && item.category === ACTIVITY_IDEA_CATEGORY)
  };
}

function answerQuestion(question) {
  const normalized = question.toLowerCase();

  if (!(normalized.includes("unclaimed") || normalized.includes("need")) && ["property", "house", "address", "room", "bedroom", "bathroom", "sleep", "amenity", "pool", "parking", "wifi", "wi-fi", "door", "code", "trash", "linen", "towel", "rules", "bedding", "beds", "bed setup", "check-in", "check out", "checkout"].some((word) => normalized.includes(word))) {
    return answerHouseQuestion(normalized);
  }

  if (normalized.includes("unclaimed") || normalized.includes("need")) {
    if (normalized.includes("meal")) {
      const openMeals = getOpenMealSlots();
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

  if (normalized.includes("schedule") || normalized.includes("event") || normalized.includes("activity") || normalized.includes("activities") || normalized.includes("planned")) {
    const events = state.items.filter((item) => item.type === "schedule_note");
    return events.length
      ? `Here is what is on the schedule: ${events.map((item) => `${item.day || "Any day"}${item.time_slot ? ` ${item.time_slot}` : ""}: ${item.title} (${item.created_by || "Planner"})`).join("; ")}.`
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

function answerHouseQuestion(normalized) {
  const info = state.houseInfo;
  const facts = info.propertyFacts || {};
  const amenities = facts.amenities || [];
  const bedding = facts.bedding || [];

  if (normalized.includes("bedding") || normalized.includes("bed setup") || normalized.includes("beds") || normalized.includes("bed size") || normalized.includes("bed sizes")) {
    return bedding.length
      ? `The bedroom setup is: ${bedding.join("; ")}. Overall, the house has ${facts.bedrooms || "7"} bedrooms and sleeps ${facts.sleeps || "24"}.`
      : "Bedding details have not been added yet.";
  }

  if (normalized.includes("bedroom") || normalized.includes("bed room")) {
    return `Carolina Sunrise has ${facts.bedrooms || "7"} bedrooms. The listing says it sleeps ${facts.sleeps || "24"} people.`;
  }

  if (normalized.includes("bathroom") || normalized.includes("bath room") || normalized.includes("bath")) {
    return `The house has ${facts.bathrooms || "7 full"} bathrooms.`;
  }

  if (normalized.includes("sleep") || normalized.includes("sleeps") || normalized.includes("people")) {
    return `The house sleeps ${facts.sleeps || "24"} people across ${facts.bedrooms || "7"} bedrooms.`;
  }

  if (normalized.includes("address") || normalized.includes("where")) {
    return `The house is at ${info.address || HOUSE_ADDRESS}.`;
  }

  if (normalized.includes("parking") || normalized.includes("pass")) {
    return `There are ${facts.parkingPasses || "9"} parking passes and 9 on-site parking spaces. The listing says no motorcycles and no trailers.`;
  }

  if (normalized.includes("pool")) {
    return amenities.some((item) => item.toLowerCase().includes("pool"))
      ? "Yes, Carolina Sunrise has a private outdoor pool. The listing describes it as a 12 x 28 rectangular pool."
      : "I do not see pool details saved yet.";
  }

  if (normalized.includes("wifi") || normalized.includes("wi-fi") || normalized.includes("wireless")) {
    return info.wifi
      ? `Wi-Fi info: ${info.wifi}.`
      : "The listing says wireless internet is available. The actual Wi-Fi name/password have not been added yet.";
  }

  if (normalized.includes("door") || normalized.includes("code")) {
    return info.doorCode
      ? `Door code: ${info.doorCode}.`
      : "The door code has not been added yet.";
  }

  if (normalized.includes("check-in") || normalized.includes("check in")) {
    return info.checkInTime
      ? `Check-in is ${info.checkInTime}.`
      : `The listing says summer check-in is Saturday. The exact check-in time has not been added yet.`;
  }

  if (normalized.includes("checkout") || normalized.includes("check-out") || normalized.includes("check out")) {
    return info.checkOutTime
      ? `Check-out is ${info.checkOutTime}.`
      : "The exact check-out time has not been added yet.";
  }

  if (normalized.includes("amenity") || normalized.includes("amenities")) {
    return amenities.length
      ? `Main amenities include ${amenities.slice(0, 10).join(", ")}.`
      : "Amenities have not been added yet.";
  }

  if (normalized.includes("trash")) {
    return info.trashInstructions ? `Trash instructions: ${info.trashInstructions}.` : "Trash instructions have not been added yet.";
  }

  if (normalized.includes("linen") || normalized.includes("towel")) {
    return info.linenTowelNotes ? `Linen and towel notes: ${info.linenTowelNotes}.` : "Linen and towel notes have not been added yet.";
  }

  if (normalized.includes("rules") || normalized.includes("smoking") || normalized.includes("pets")) {
    return info.houseRules
      ? `House rules: ${info.houseRules}.`
      : "The listing says no smoking, no pets, no motorcycles, no trailers, and no house parties.";
  }

  return `Carolina Sunrise is an oceanfront house in Crescent Beach with ${facts.bedrooms || "7"} bedrooms, ${facts.bathrooms || "7 full"} bathrooms, and room for ${facts.sleeps || "24"} people. The address is ${info.address || HOUSE_ADDRESS}.`;
}

Promise.all([loadItems(), loadHouseInfo(), loadMemoryBoard()]).then(render);

