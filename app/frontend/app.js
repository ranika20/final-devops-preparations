const refreshBtn = document.getElementById("refresh-btn");
const appStatusEl = document.getElementById("app-status");
const dbStatusEl = document.getElementById("db-status");
const lastUpdatedEl = document.getElementById("last-updated");
const itemsCountEl = document.getElementById("items-count");
const itemsMessageEl = document.getElementById("items-message");
const itemsListEl = document.getElementById("items-list");

function setBadge(element, text, variant) {
  element.textContent = text;
  element.className = `badge badge-${variant}`;
}

function showMessage(text, isError = false) {
  itemsMessageEl.textContent = text;
  itemsMessageEl.className = isError ? "message error" : "message";
  itemsMessageEl.hidden = false;
}

function clearMessage() {
  itemsMessageEl.hidden = true;
  itemsMessageEl.textContent = "";
}

async function loadHealth() {
  try {
    const response = await fetch("/health");
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const data = await response.json();
    setBadge(appStatusEl, data.status || "unknown", data.status === "ok" ? "ok" : "warn");
    setBadge(
      dbStatusEl,
      data.database || "unknown",
      data.database === "connected" ? "ok" : "warn",
    );
  } catch {
    setBadge(appStatusEl, "unreachable", "err");
    setBadge(dbStatusEl, "unknown", "err");
  }
}

function renderItems(items) {
  itemsListEl.replaceChildren();
  itemsCountEl.textContent = `${items.length} item${items.length === 1 ? "" : "s"}`;

  if (items.length === 0) {
    showMessage("No items found in the database.");
    return;
  }

  clearMessage();
  for (const item of items) {
    const li = document.createElement("li");

    const nameSpan = document.createElement("span");
    nameSpan.className = "item-name";
    nameSpan.textContent = item.name || "Unnamed item";

    const dateSpan = document.createElement("span");
    dateSpan.className = "muted";
    dateSpan.textContent = item.createdAt
      ? new Date(item.createdAt).toLocaleString()
      : "";

    li.append(nameSpan, dateSpan);
    itemsListEl.append(li);
  }
}

async function loadItems() {
  itemsCountEl.textContent = "";
  try {
    const response = await fetch("/items");
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
      itemsListEl.replaceChildren();
      showMessage(payload.error || `Failed to load items (HTTP ${response.status})`, true);
      return;
    }
    renderItems(Array.isArray(payload) ? payload : []);
  } catch {
    itemsListEl.replaceChildren();
    showMessage("Unable to reach /items endpoint.", true);
  }
}

async function refreshAll() {
  refreshBtn.disabled = true;
  await Promise.all([loadHealth(), loadItems()]);
  lastUpdatedEl.textContent = `Updated ${new Date().toLocaleTimeString()}`;
  refreshBtn.disabled = false;
}

refreshBtn.addEventListener("click", refreshAll);
refreshAll();
