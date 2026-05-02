import axios from "axios";

const LOG_ENDPOINT = "http://20.207.122.201/evaluation-service/logs";
const BEARER_TOKEN =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJ2bjU0NjVAc3JtaXN0LmVkdS5pbiIsImV4cCI6MTc3NzcwMDAxNCwiaWF0IjoxNzc3Njk5MTE0LCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiMzA5NmI3MGUtMDczMC00ODc0LWFjMzktOTNiMTZlMjZhZTJjIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoidmFyc2hhIG4iLCJzdWIiOiI1YWNjMzg4OC0zYmNmLTRhNmQtOGYwZC0xZTc3NzhkZTE2Y2EifSwiZW1haWwiOiJ2bjU0NjVAc3JtaXN0LmVkdS5pbiIsIm5hbWUiOiJ2YXJzaGEgbiIsInJvbGxObyI6InJhMjMxMTAwMzAyMDIxMyIsImFjY2Vzc0NvZGUiOiJRa2JweEgiLCJjbGllbnRJRCI6IjVhY2MzODg4LTNiY2YtNGE2ZC04ZjBkLTFlNzc3OGRlMTZjYSIsImNsaWVudFNlY3JldCI6IkVaQ3FrTUFYY1R3SG5XQkMifQ.E-JA_uQlt4Fd7A6fmyOubwuoKBMBUgd9dF8aHLkkv5A";

const VALID_STACKS = ["frontend"];
const VALID_LEVELS = ["debug", "info", "warn", "error", "fatal"];
const VALID_PACKAGES = [
  "api",
  "component",
  "hook",
  "page",
  "state",
  "style",
  "auth",
  "config",
  "middleware",
  "utils",
];

/**
 * Reusable logging function
 * @param {string} stack   - "frontend"
 * @param {string} level   - "debug" | "info" | "warn" | "error" | "fatal"
 * @param {string} pkg     - frontend or common package name
 * @param {string} message - human-readable log message
 */
export async function Log(stack, level, pkg, message) {
  if (!VALID_STACKS.includes(stack)) {
    return;
  }
  if (!VALID_LEVELS.includes(level)) {
    return;
  }
  if (!VALID_PACKAGES.includes(pkg)) {
    return;
  }

  const payload = {
    stack,
    level,
    package: pkg,
    message,
  };

  try {
    await axios.post(LOG_ENDPOINT, payload, {
      headers: {
        Authorization: `Bearer ${BEARER_TOKEN}`,
        "Content-Type": "application/json",
      },
    });
  } catch {
    // Silently fail — logging must never break the app
  }
}

export default Log;
