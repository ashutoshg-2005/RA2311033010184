export const NOTIFICATION_TYPES = ["All", "Placement", "Result", "Event"];

export function normalizeNotification(item) {
  return {
    id: item.ID ?? item.id ?? item.Id ?? "",
    type: item.Type ?? item.type ?? "Event",
    message: item.Message ?? item.message ?? "Untitled notification",
    timestamp: item.Timestamp ?? item.timestamp ?? "",
  };
}

export function getNotificationId(notification) {
  return notification.id || notification.ID || notification.Id || "";
}

export function getNotificationType(notification) {
  return notification.type || notification.Type || "Event";
}

export function getNotificationMessage(notification) {
  return notification.message || notification.Message || "Untitled notification";
}

export function getNotificationTimestamp(notification) {
  return notification.timestamp || notification.Timestamp || "";
}

export function formatNotificationTime(timestamp) {
  const date = new Date(timestamp);

  if (Number.isNaN(date.getTime())) {
    return "Time unavailable";
  }

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}
