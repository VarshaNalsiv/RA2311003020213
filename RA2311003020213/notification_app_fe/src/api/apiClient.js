import axios from "axios";
import Log from "../../../logging_middleware/logger.js";

const BASE_URL = "http://20.207.122.201/evaluation-service";
const BEARER_TOKEN =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJ2bjU0NjVAc3JtaXN0LmVkdS5pbiIsImV4cCI6MTc3NzcwNzEwNCwiaWF0IjoxNzc3NzA2MjA0LCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiOTY4NDAzNzgtYzQxMS00YTA0LTk1M2QtZjc5ZTczZTUxZGI1IiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoidmFyc2hhIG4iLCJzdWIiOiI1YWNjMzg4OC0zYmNmLTRhNmQtOGYwZC0xZTc3NzhkZTE2Y2EifSwiZW1haWwiOiJ2bjU0NjVAc3JtaXN0LmVkdS5pbiIsIm5hbWUiOiJ2YXJzaGEgbiIsInJvbGxObyI6InJhMjMxMTAwMzAyMDIxMyIsImFjY2Vzc0NvZGUiOiJRa2JweEgiLCJjbGllbnRJRCI6IjVhY2MzODg4LTNiY2YtNGE2ZC04ZjBkLTFlNzc3OGRlMTZjYSIsImNsaWVudFNlY3JldCI6IkVaQ3FrTUFYY1R3SG5XQkMifQ.-mxNviLI478D9X3VbU7QS4B86AoLPtM0agGv2rndIvg";

const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    Authorization: `Bearer ${BEARER_TOKEN}`,
    "Content-Type": "application/json",
  },
});

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    Log("frontend", "debug", "api", `API Request: ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    Log("frontend", "error", "api", `API Request Error: ${error.message}`);
    return Promise.reject(error);
  }
);

// Response interceptor
apiClient.interceptors.response.use(
  (response) => {
    Log(
      "frontend",
      "info",
      "api",
      `API Response: ${response.status} ${response.config.url}`
    );
    return response;
  },
  (error) => {
    const status = error.response?.status ?? "Network Error";
    const url = error.config?.url ?? "unknown";
    Log("frontend", "error", "api", `API Error ${status} on ${url}: ${error.message}`);
    return Promise.reject(error);
  }
);

export default apiClient;
