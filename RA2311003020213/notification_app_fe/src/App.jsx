import { useEffect } from "react";
import { useNotifications } from "./hooks/useNotifications";
import PriorityInbox from "./components/PriorityInbox";
import NotificationCard from "./components/NotificationCard";
import FilterBar from "./components/FilterBar";
import Pagination from "./components/Pagination";
import Log from "../../logging_middleware/logger";
import "./App.css";

function App() {
  useEffect(() => {
    Log("frontend", "info", "page", "NotificationApp mounted");
    return () => {
      Log("frontend", "info", "page", "NotificationApp unmounted");
    };
  }, []);

  const {
    notifications,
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
    reload,
    handleFilterChange,
    handlePageChange,
    markAsRead,
    markAllRead,
  } = useNotifications();

  // Counts for filter badges
  const counts = {
    ALL: allNotifications.length,
    Placement: allNotifications.filter((n) => n.Type === "Placement").length,
    Result: allNotifications.filter((n) => n.Type === "Result").length,
    Event: allNotifications.filter((n) => n.Type === "Event").length,
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <div className="header-inner">
          <div className="brand">
            <span className="brand-icon">🔔</span>
            <span className="brand-name">NotifyHub</span>
          </div>
          <div className="header-actions">
            {unreadCount > 0 && (
              <span className="unread-badge">{unreadCount} unread</span>
            )}
            <button className="action-btn" onClick={markAllRead} title="Mark all as read">
              ✓ Mark all read
            </button>
            <button className="action-btn refresh" onClick={reload} title="Refresh notifications">
              ↻ Refresh
            </button>
          </div>
        </div>
      </header>

      <main className="app-main">
        {/* Loading */}
        {loading && (
          <div className="loader-wrapper" role="status" aria-live="polite">
            <div className="loader" />
            <p>Fetching notifications…</p>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="error-banner" role="alert">
            <span>⚠️ {error}</span>
            <button className="action-btn" onClick={reload}>Retry</button>
          </div>
        )}

        {/* Content */}
        {!loading && !error && (
          <>
            {/* Priority Inbox */}
            <PriorityInbox
              notifications={priorityInbox}
              readIds={readIds}
              onRead={markAsRead}
            />

            {/* All Notifications */}
            <section className="all-notifications" aria-label="All Notifications">
              <div className="section-header">
                <div className="section-title-group">
                  <h2 className="section-title">All Notifications</h2>
                  <span className="section-subtitle">{total} total</span>
                </div>
              </div>

              <FilterBar
                activeFilter={filterType}
                onFilterChange={handleFilterChange}
                counts={counts}
              />

              {notifications.length === 0 ? (
                <p className="empty-state">No notifications match the selected filter.</p>
              ) : (
                <div className="notifications-grid">
                  {notifications.map((n) => (
                    <NotificationCard
                      key={n.ID}
                      notification={n}
                      isRead={readIds.has(n.ID)}
                      onRead={markAsRead}
                    />
                  ))}
                </div>
              )}

              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
                total={total}
                showing={notifications.length}
              />
            </section>
          </>
        )}
      </main>

      <footer className="app-footer">
        <p>NotifyHub · RA2311003020213 · SRM IST</p>
      </footer>
    </div>
  );
}

export default App;