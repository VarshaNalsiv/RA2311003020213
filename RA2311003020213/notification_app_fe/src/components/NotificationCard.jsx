import React from "react";
import Log from "../../../logging_middleware/logger";

const TYPE_META = {
  Placement: {
    label: "Placement",
    className: "placement",
    icon: "🏢",
  },
  Result: {
    label: "Result",
    className: "result",
    icon: "📊",
  },
  Event: {
    label: "Event",
    className: "event",
    icon: "📅",
  },
};

function timeAgo(timestamp) {
  const diff = Date.now() - new Date(timestamp).getTime();
  const minutes = Math.floor(diff / 60000);

  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m ago`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;

  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

function NotificationCard({
  notification,
  isRead,
  onRead,
  isPriority = false,
}) {
  const meta = TYPE_META[notification.Type] ?? {
    label: notification.Type,
    className: "alert",
    icon: "🔔",
  };

  const handleClick = () => {
    if (!isRead) {
      Log(
        "frontend",
        "info",
        "component",
        `Notification clicked: ${notification.ID}`
      );
      onRead(notification.ID);
    }
  };

  return (
    <div
      className={`notification-card ${isRead ? "read" : "unread"}`}
      data-type={meta.className}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && handleClick()}
      aria-label={`${notification.Type} notification: ${notification.Message}`}
    >
      {/* Top visual area */}
      <div className="card-visual">
        <span className="card-visual-icon">{meta.icon}</span>

        {isPriority && (
          <span className="priority-badge">★ Priority</span>
        )}

        {!isRead && (
          <span className="unread-dot" aria-label="Unread"></span>
        )}
      </div>

      {/* Body */}
      <div className="card-body">
        <div className="card-header">
          <span className={`type-chip ${meta.className}`}>
            {meta.label}
          </span>

          <span className="timestamp">
            {timeAgo(notification.Timestamp)}
          </span>
        </div>

        <p className="message">{notification.Message}</p>
      </div>

      {/* Footer */}
      <div className="card-footer">
        <span className="notif-id">
          ID: {notification.ID?.slice(0, 8)}…
        </span>

        {!isRead && (
          <span className="mark-read-hint">
            Click to mark read
          </span>
        )}
      </div>
    </div>
  );
}

export default NotificationCard;