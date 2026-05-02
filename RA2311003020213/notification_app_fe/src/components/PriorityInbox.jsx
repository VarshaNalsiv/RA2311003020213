import React, { useState } from "react";
import NotificationCard from "./NotificationCard";
import Log from "../../../logging_middleware/logger";

function PriorityInbox({ notifications, readIds, onRead }) {
  const [collapsed, setCollapsed] = useState(false);

  const toggle = () => {
    const next = !collapsed;
    Log("frontend", "info", "component", `PriorityInbox: ${next ? "collapsed" : "expanded"}`);
    setCollapsed(next);
  };

  return (
    <section className="priority-inbox" aria-label="Priority Inbox">
      <div className="section-header">
        <div className="section-title-group">
          <h2 className="section-title">
            <span className="star-icon">★</span> Priority Inbox
          </h2>
          <span className="section-subtitle">Top {notifications.length} · Placement › Result › Event</span>
        </div>
        <button
          className="collapse-btn"
          onClick={toggle}
          aria-expanded={!collapsed}
        >
          {collapsed ? "Show" : "Hide"}
        </button>
      </div>

      {!collapsed && (
        <div className="priority-grid">
          {notifications.length === 0 ? (
            <p className="empty-state">No notifications in priority inbox.</p>
          ) : (
            notifications.map((n) => (
              <NotificationCard
                key={n.ID}
                notification={n}
                isRead={readIds.has(n.ID)}
                onRead={onRead}
                isPriority
              />
            ))
          )}
        </div>
      )}
    </section>
  );
}

export default PriorityInbox;
