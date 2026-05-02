import { useState, useEffect, useCallback } from "react";
import { fetchNotifications } from "../api/notificationsApi";
import {
  getPriorityInbox,
  sortAllNotifications,
  filterByType,
  paginate,
} from "../utils/notificationUtils";
import Log from "../../../logging_middleware/logger.js";
const ITEMS_PER_PAGE = 8;

export function useNotifications() {
  const [allNotifications, setAllNotifications] = useState([]);
  const [readIds, setReadIds] = useState(() => {
    try {
      return new Set(JSON.parse(localStorage.getItem("readIds") || "[]"));
    } catch {
      return new Set();
    }
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filterType, setFilterType] = useState("ALL");
  const [page, setPage] = useState(1);

  const load = useCallback(async () => {
    Log("frontend", "info", "hook", "useNotifications: initiating load");
    setLoading(true);
    setError(null);
    try {
      const data = await fetchNotifications();
      const sorted = sortAllNotifications(data);
      setAllNotifications(sorted);
      Log("frontend", "info", "hook", `useNotifications: loaded ${sorted.length} notifications`);
    } catch (err) {
      setError(err.message || "Failed to load notifications");
      Log("frontend", "error", "hook", `useNotifications: load failed - ${err.message}`);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const handleFilterChange = useCallback((type) => {
    Log("frontend", "info", "state", `Filter changed to: ${type}`);
    setFilterType(type);
    setPage(1);
  }, []);

  const handlePageChange = useCallback((newPage) => {
    Log("frontend", "debug", "state", `Page changed to: ${newPage}`);
    setPage(newPage);
  }, []);

  const markAsRead = useCallback((id) => {
    setReadIds((prev) => {
      const next = new Set(prev);
      next.add(id);
      try {
        localStorage.setItem("readIds", JSON.stringify([...next]));
      } catch {
        Log("frontend", "warn", "state", "Could not persist readIds to localStorage");
      }
      Log("frontend", "info", "state", `Notification marked as read: ${id}`);
      return next;
    });
  }, []);

  const markAllRead = useCallback(() => {
    const ids = allNotifications.map((n) => n.ID);
    setReadIds((prev) => {
      const next = new Set([...prev, ...ids]);
      try {
        localStorage.setItem("readIds", JSON.stringify([...next]));
      } catch {
        Log("frontend", "warn", "state", "Could not persist readIds to localStorage");
      }
      return next;
    });
    Log("frontend", "info", "state", `Marked all ${ids.length} notifications as read`);
  }, [allNotifications]);

  // Derived data
  const priorityInbox = getPriorityInbox(allNotifications);
  const filtered = filterByType(allNotifications, filterType);
  const { data: paginated, totalPages, total, currentPage } = paginate(filtered, page, ITEMS_PER_PAGE);

  const unreadCount = allNotifications.filter((n) => !readIds.has(n.ID)).length;

  return {
    notifications: paginated,
    allNotifications,
    priorityInbox,
    loading,
    error,
    filterType,
    currentPage,
    totalPages,
    total,
    readIds,
    unreadCount,
    reload: load,
    handleFilterChange,
    handlePageChange,
    markAsRead,
    markAllRead,
  };
}
