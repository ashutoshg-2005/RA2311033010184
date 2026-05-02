import { useCallback, useMemo, useState } from "react";
import { Log } from "../../../logging_middleware/logging";
import { getNotificationId } from "../utils/notification";

const STORAGE_KEY = "campus-notifications-viewed";

function readViewedIds() {
  try {
    const storedValue = window.localStorage.getItem(STORAGE_KEY);
    const parsedValue = storedValue ? JSON.parse(storedValue) : [];
    return new Set(Array.isArray(parsedValue) ? parsedValue : []);
  } catch {
    return new Set();
  }
}

function persistViewedIds(viewedIds) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify([...viewedIds]));
}

export function useViewedNotifications() {
  const [viewedIds, setViewedIds] = useState(readViewedIds);

  const viewedCount = useMemo(() => viewedIds.size, [viewedIds]);

  const isViewed = useCallback(
    (notification) => viewedIds.has(getNotificationId(notification)),
    [viewedIds],
  );

  const markViewed = useCallback((notification) => {
    const notificationId = getNotificationId(notification);

    if (!notificationId) {
      return;
    }

    setViewedIds((current) => {
      const next = new Set(current);
      next.add(notificationId);
      persistViewedIds(next);
      return next;
    });

    void Log("frontend", "info", "state", "Notification marked as viewed");
  }, []);

  const markManyViewed = useCallback((notifications) => {
    setViewedIds((current) => {
      const next = new Set(current);

      notifications.forEach((notification) => {
        const notificationId = getNotificationId(notification);

        if (notificationId) {
          next.add(notificationId);
        }
      });

      persistViewedIds(next);
      return next;
    });

    void Log("frontend", "info", "state", "Visible notifications marked as viewed");
  }, []);

  return {
    viewedIds,
    viewedCount,
    isViewed,
    markViewed,
    markManyViewed,
  };
}
