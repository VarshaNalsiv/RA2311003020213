# Notification System Design

**Author:** Varsha N  
**Register No:** RA2311003020213  
**Institution:** SRM Institute of Science and Technology, Ramapuram  
**Project:** Frontend Campus Hiring Evaluation — Notification System

---

## 1. Overview

NotifyHub is a React-based notification management frontend that fetches real-time notifications from a protected evaluation service API, prioritises them using a type-based ranking algorithm, and presents them in a clean, responsive interface.

---

## 2. Architecture

```
RA2311003020213/
├── logging_middleware/
│   └── logger.js              ← Reusable Log(stack, level, package, message) function
└── notification_app_fe/
    ├── index.html
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── App.css
        ├── api/
        │   ├── apiClient.js       ← Axios instance + request/response interceptors
        │   └── notificationsApi.js ← fetchNotifications()
        ├── hooks/
        │   └── useNotifications.js ← Central state, filtering, pagination, read state
        ├── utils/
        │   └── notificationUtils.js ← Priority sort, filter, paginate
        └── components/
            ├── PriorityInbox.jsx
            ├── NotificationCard.jsx
            ├── FilterBar.jsx
            └── Pagination.jsx
```

---

## 3. Logging Middleware

### 3.1 Signature

```js
Log(stack, level, package, message)
```

| Parameter | Valid Values |
|-----------|-------------|
| stack     | `"frontend"` |
| level     | `"debug"` · `"info"` · `"warn"` · `"error"` · `"fatal"` |
| package   | `"api"` · `"component"` · `"hook"` · `"page"` · `"state"` · `"style"` · `"auth"` · `"config"` · `"middleware"` · `"utils"` |

### 3.2 Log Endpoint

| Property | Value |
|----------|-------|
| Method   | `POST` |
| URL      | `http://20.207.122.201/evaluation-service/logs` |
| Auth     | `Authorization: Bearer <token>` |
| Body     | `{ "stack", "level", "package", "message" }` |

### 3.3 Usage Points

Logs are emitted in the following situations:

- **App mount/unmount** — `page` package, `info` level
- **API request initiation** — `api`, `info`
- **API request interceptor (debug)** — `api`, `debug`
- **API success response** — `api`, `info`
- **API error response** — `api`, `error`
- **Fetch success with count** — `api`, `info`
- **Fetch failure** — `api`, `error`
- **Hook: load start** — `hook`, `info`
- **Hook: load complete** — `hook`, `info`
- **Hook: load failure** — `hook`, `error`
- **Filter change** — `state`, `info`
- **Page change** — `state`, `debug`
- **Mark read** — `state`, `info`
- **Mark all read** — `state`, `info`
- **Priority inbox computation** — `utils`, `debug` + `info`
- **Sort all** — `utils`, `debug`
- **Filter by type** — `utils`, `info` + `debug`
- **Paginate** — `utils`, `debug`
- **FilterBar click** — `component`, `info`
- **Pagination navigate** — `component`, `info`
- **PriorityInbox collapse/expand** — `component`, `info`
- **NotificationCard click** — `component`, `info`
- **App bootstrap** — `config`, `info`

---

## 4. Stage 1 — Priority Inbox Algorithm

### 4.1 Priority Mapping

| Type      | Priority Value |
|-----------|---------------|
| Placement | 1 (highest)   |
| Result    | 2             |
| Event     | 3 (lowest)    |

### 4.2 Sorting Comparator

```
function notificationComparator(a, b):
  pa = PRIORITY[a.Type]
  pb = PRIORITY[b.Type]
  if pa ≠ pb:
    return pa - pb          // lower priority value wins
  else:
    return b.Timestamp - a.Timestamp  // newer timestamp wins
```

**Time Complexity:** O(n log n) — uses native Array.sort() with the above comparator.  
**Space Complexity:** O(n) — shallow copy of original array to avoid mutation.

### 4.3 Priority Inbox

After sorting, the top 10 items from the sorted array form the Priority Inbox. This ensures the highest-priority and most recent notifications always appear first.

---

## 5. Stage 2 — Frontend Features

| Feature | Implementation |
|---------|---------------|
| Fetch notifications | `useNotifications` hook → `fetchNotifications()` → Axios GET |
| Display all notifications | `notifications-grid`, paginated |
| Priority Inbox | Separate `<PriorityInbox>` section, top 10 |
| Filter by type | `<FilterBar>` with ALL / Placement / Result / Event |
| Pagination | `paginate()` util, 8 items/page, `<Pagination>` component |
| Read vs Unread | `readIds` Set persisted to localStorage; visual distinction via `.unread` / `.read` CSS classes, dot indicator |
| Responsive | CSS grid `auto-fill minmax(280px, 1fr)`, mobile breakpoint at 640px |
| Loading state | Spinner animation while API call in flight |
| Error handling | Error banner with Retry button |
| Logging | All interactions, state changes, and API events logged via `Log()` |

---

## 6. State Management

State is managed entirely within the `useNotifications` custom hook using React built-ins (`useState`, `useEffect`, `useCallback`). No external state library is used.

```
State shape:
  allNotifications  — raw sorted array from API
  readIds           — Set<string>, persisted to localStorage
  loading           — boolean
  error             — string | null
  filterType        — "ALL" | "Placement" | "Result" | "Event"
  page              — number (1-indexed)

Derived:
  priorityInbox     — top 10 from sorted array
  filtered          — allNotifications filtered by filterType
  paginated         — filtered slice for current page
  unreadCount       — allNotifications.filter(n => !readIds.has(n.ID)).length
```

---

## 7. API Reference

### GET /notifications

| Property | Value |
|----------|-------|
| URL      | `http://20.207.122.201/evaluation-service/notifications` |
| Method   | GET |
| Auth     | `Authorization: Bearer <token>` |

**Response:**
```json
{
  "notifications": [
    {
      "ID": "uuid-string",
      "Type": "Placement | Result | Event",
      "Message": "Notification message text",
      "Timestamp": "ISO-8601 datetime string"
    }
  ]
}
```

---

## 8. Running Locally

```bash
cd RA2311003020213/notification_app_fe
npm install
npm run dev
# Open http://localhost:5173
```

---

## 9. Design Decisions

- **No console.log** — all debug output routed through `Log()` to the evaluation service.
- **Immutable sort** — `[...notifications].sort(...)` avoids mutating API response data.
- **Persist read state** — `localStorage` stores read IDs so state survives page refresh.
- **Graceful degradation** — logging failures are silently swallowed so they never break the UI.
- **Axios interceptors** — centralised request/response logging at the HTTP layer, avoiding repetition in individual API functions.
