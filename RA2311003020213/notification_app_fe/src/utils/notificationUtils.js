import Log from "../../../logging_middleware/logger.js";

// Priority map: lower number = higher priority
const PRIORITY = {
  Placement: 1,
  Result: 2,
  Event: 3,
};

/**
 * Comparator for sorting notifications:
 * 1. By type priority (Placement > Result > Event)
 * 2. Within same priority, newest timestamp first
 */
function notificationComparator(a, b) {
  const pa = PRIORITY[a.Type] ?? 99;
  const pb = PRIORITY[b.Type] ?? 99;
  if (pa !== pb) return pa - pb;
  // Same priority: sort by newest timestamp first
  return new Date(b.Timestamp) - new Date(a.Timestamp);
}

/**
 * Returns the Priority Inbox: top 10 sorted notifications.
 * @param {Array} notifications
 * @returns {Array}
 */
export function getPriorityInbox(notifications) {
  Log("frontend", "debug", "utils", "Computing priority inbox");
  if (!Array.isArray(notifications) || notifications.length === 0) {
    Log("frontend", "warn", "utils", "getPriorityInbox called with empty or invalid array");
    return [];
  }
  const sorted = [...notifications].sort(notificationComparator);
  const top10 = sorted.slice(0, 10);
  Log("frontend", "info", "utils", `Priority inbox computed. Top ${top10.length} notifications selected`);
  return top10;
}

/**
 * Sorts all notifications using the same priority comparator.
 * @param {Array} notifications
 * @returns {Array}
 */
export function sortAllNotifications(notifications) {
  Log("frontend", "debug", "utils", "Sorting all notifications");
  if (!Array.isArray(notifications)) return [];
  return [...notifications].sort(notificationComparator);
}

/**
 * Filters notifications by type.
 * @param {Array} notifications
 * @param {string|null} type - "Placement" | "Result" | "Event" | null (all)
 * @returns {Array}
 */
export function filterByType(notifications, type) {
  Log("frontend", "info", "utils", `Filtering notifications by type: ${type ?? "ALL"}`);
  if (!type || type === "ALL") return notifications;
  const filtered = notifications.filter((n) => n.Type === type);
  Log("frontend", "debug", "utils", `Filter result: ${filtered.length} notifications of type "${type}"`);
  return filtered;
}

/**
 * Paginates an array.
 * @param {Array} items
 * @param {number} page  - 1-indexed
 * @param {number} limit
 * @returns {{ data: Array, totalPages: number, total: number }}
 */
export function paginate(items, page, limit) {
  const total = items.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * limit;
  const data = items.slice(start, start + limit);
  Log(
    "frontend",
    "debug",
    "utils",
    `Paginating: page=${safePage}/${totalPages}, limit=${limit}, showing=${data.length}`
  );
  return { data, totalPages, total, currentPage: safePage };
}
