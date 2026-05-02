import apiClient from "./apiClient";
import Log from "../../../logging_middleware/logger.js";

/**
 * Fetches all notifications from the protected endpoint.
 * @returns {Promise<Array>} Array of notification objects
 */
export async function fetchNotifications() {
  Log("frontend", "info", "api", "Fetching notifications from API");
  try {
    const response = await apiClient.get("/notifications");
    const notifications = response.data?.notifications ?? [];
    Log(
      "frontend",
      "info",
      "api",
      `Notifications fetched successfully. Count: ${notifications.length}`
    );
    return notifications;
  } catch (error) {
    Log(
      "frontend",
      "error",
      "api",
      `Failed to fetch notifications: ${error.message}`
    );
    throw error;
  }
}
