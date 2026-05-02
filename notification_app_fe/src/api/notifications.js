import { Log } from "../../../logging_middleware/logging";
import { normalizeNotification } from "../utils/notification";

const NOTIFICATION_API_URL =
  import.meta.env.VITE_NOTIFICATION_API_URL ||
  "http://20.207.122.201/evaluation-service/notifications";

const AUTH_TOKEN = import.meta.env.VITE_ACCESS_TOKEN;
const API_PAGE_LIMIT = 10;

function buildNotificationsUrl({ limit, page, notificationType }) {
  const url = new URL(NOTIFICATION_API_URL);

  if (limit) {
    url.searchParams.set("limit", String(limit));
  }

  if (page) {
    url.searchParams.set("page", String(page));
  }

  if (notificationType && notificationType !== "All") {
    url.searchParams.set("notification_type", notificationType);
  }

  return url;
}

function extractNotifications(payload) {
  if (Array.isArray(payload)) {
    return payload;
  }

  return payload.notifications ?? payload.data ?? [];
}

export async function fetchNotifications({
  limit = 10,
  page = 1,
  notificationType = "All",
  pageCount = 1,
  signal,
} = {}) {
  if (!AUTH_TOKEN) {
    await Log("frontend", "error", "auth", "Authorization token is missing");
    throw new Error("Authorization token is missing");
  }

  const requestedLimit = Number(limit);
  const requestedPage = Number(page);
  const requestedPageCount = Number(pageCount);

  await Log(
    "frontend",
    "info",
    "api",
    `Fetching notifications with limit ${requestedLimit}, page ${requestedPage}, type ${notificationType}`,
  );

  const fetchPage = async (pageToFetch) => {
    const url = buildNotificationsUrl({
      limit: API_PAGE_LIMIT,
      page: pageToFetch,
      notificationType,
    });

    const response = await fetch(url.toString(), {
      method: "GET",
      signal,
      headers: {
        Authorization: `Bearer ${AUTH_TOKEN}`,
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      await Log(
        "frontend",
        "error",
        "api",
        `Notification fetch failed with status ${response.status}`,
      );
      throw new Error(`Unable to fetch notifications (${response.status})`);
    }

    const payload = await response.json();

    return {
      notifications: extractNotifications(payload).map(normalizeNotification),
      total: payload.total ?? payload.totalCount ?? payload.count ?? null,
    };
  };

  if (requestedPageCount > 1) {
    const pages = [];

    for (let pageOffset = 0; pageOffset < requestedPageCount; pageOffset += 1) {
      const result = await fetchPage(requestedPage + pageOffset);
      pages.push(...result.notifications);

      if (result.notifications.length < API_PAGE_LIMIT) {
        break;
      }
    }

    await Log(
      "frontend",
      "info",
      "api",
      `Fetched ${pages.length} notifications successfully`,
    );

    return {
      notifications: pages,
      limit: requestedLimit,
      page: requestedPage,
      total: null,
    };
  }

  if (requestedLimit > API_PAGE_LIMIT) {
    const startOffset = (requestedPage - 1) * requestedLimit;
    const firstApiPage = Math.floor(startOffset / API_PAGE_LIMIT) + 1;
    const lastOffset = startOffset + requestedLimit - 1;
    const lastApiPage = Math.floor(lastOffset / API_PAGE_LIMIT) + 1;
    const pages = [];

    for (
      let pageToFetch = firstApiPage;
      pageToFetch <= lastApiPage;
      pageToFetch += 1
    ) {
      const result = await fetchPage(pageToFetch);
      pages.push(...result.notifications);
    }

    const notifications = pages.slice(
      startOffset % API_PAGE_LIMIT,
      (startOffset % API_PAGE_LIMIT) + requestedLimit,
    );

    await Log(
      "frontend",
      "info",
      "api",
      `Fetched ${notifications.length} notifications successfully`,
    );

    return {
      notifications,
      limit: requestedLimit,
      page: requestedPage,
      total: null,
    };
  }

  const url = buildNotificationsUrl({
    limit: requestedLimit,
    page: requestedPage,
    notificationType,
  });

  const response = await fetch(url.toString(), {
    method: "GET",
    signal,
    headers: {
      Authorization: `Bearer ${AUTH_TOKEN}`,
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    await Log(
      "frontend",
      "error",
      "api",
      `Notification fetch failed with status ${response.status}`,
    );
    throw new Error(`Unable to fetch notifications (${response.status})`);
  }

  const payload = await response.json();
  const notifications = extractNotifications(payload).map(normalizeNotification);

  await Log(
    "frontend",
    "info",
    "api",
    `Fetched ${notifications.length} notifications successfully`,
  );

  return {
    notifications,
    limit: requestedLimit,
    page: requestedPage,
    total: payload.total ?? payload.totalCount ?? payload.count ?? null,
  };
}
