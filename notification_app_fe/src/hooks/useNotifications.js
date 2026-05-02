import { useCallback, useEffect, useState } from "react";
import { fetchNotifications } from "../api/notifications";
import { Log } from "../../../logging_middleware/logging";

export function useNotifications({ limit, page, notificationType, pageCount }) {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadNotifications() {
      setLoading(true);
      setError("");

      try {
        const result = await fetchNotifications({
          limit,
          page,
          notificationType,
          pageCount,
          signal: controller.signal,
        });

        setNotifications(result.notifications);
      } catch (fetchError) {
        if (fetchError.name === "AbortError") {
          return;
        }

        setNotifications([]);
        setError(fetchError.message || "Unable to load notifications");
        await Log(
          "frontend",
          "error",
          "hook",
          "Notification state failed to load data",
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    void loadNotifications();

    return () => controller.abort();
  }, [limit, page, notificationType, pageCount, refreshKey]);

  const refresh = useCallback(() => {
    setRefreshKey((current) => current + 1);
    void Log("frontend", "info", "component", "Refresh requested by user");
  }, []);

  return {
    notifications,
    loading,
    error,
    refresh,
  };
}
