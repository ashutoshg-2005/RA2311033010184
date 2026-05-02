import {
  Alert,
  Box,
  Button,
  CssBaseline,
  Stack,
  ThemeProvider,
  Typography,
} from "@mui/material";
import { useMemo, useState } from "react";
import { AppShell } from "./components/AppShell";
import { DashboardSummary } from "./components/DashboardSummary";
import { NotificationList } from "./components/NotificationList";
import { NotificationToolbar } from "./components/NotificationToolbar";
import { useHashPage } from "./hooks/useHashPage";
import { useNotifications } from "./hooks/useNotifications";
import { useViewedNotifications } from "./hooks/useViewedNotifications";
import { theme } from "./theme";
import { getTopPriorityNotifications } from "./utils/priority";

const PRIORITY_FETCH_LIMIT = 10;
const PRIORITY_FETCH_PAGE_COUNT = 10;

function AppContent() {
  const [activePage, setActivePage] = useHashPage();
  const [notificationType, setNotificationType] = useState("All");
  const [limit, setLimit] = useState(10);
  const [page, setPage] = useState(1);
  const [priorityLimit, setPriorityLimit] = useState(10);
  const viewedState = useViewedNotifications();
  const isPriorityPage = activePage === "priority";

  const query = useMemo(
    () => ({
      limit: isPriorityPage ? PRIORITY_FETCH_LIMIT : limit,
      page: isPriorityPage ? 1 : page,
      notificationType: isPriorityPage ? "All" : notificationType,
      pageCount: isPriorityPage ? PRIORITY_FETCH_PAGE_COUNT : 1,
    }),
    [isPriorityPage, limit, notificationType, page],
  );

  const { notifications, loading, error, refresh } = useNotifications(query);

  const visibleNotifications = useMemo(() => {
    if (!isPriorityPage) {
      return notifications;
    }

    return getTopPriorityNotifications(notifications, priorityLimit);
  }, [isPriorityPage, notifications, priorityLimit]);

  const summaryValues = useMemo(() => {
    const newCount = visibleNotifications.filter(
      (notification) => !viewedState.isViewed(notification),
    ).length;

    return {
      visible: visibleNotifications.length,
      new: newCount,
      viewed: visibleNotifications.length - newCount,
      priority: isPriorityPage ? visibleNotifications.length : "-",
    };
  }, [isPriorityPage, viewedState, visibleNotifications]);

  function handleNotificationTypeChange(nextType) {
    setNotificationType(nextType);
    setPage(1);
  }

  return (
    <AppShell activePage={activePage} onPageChange={setActivePage}>
      <Stack spacing={2.5}>
        <Box>
          <Typography variant="h1">
            {isPriorityPage ? "Priority Inbox" : "All Notifications"}
          </Typography>
          <Typography color="text.secondary" sx={{ maxWidth: 760 }}>
            {isPriorityPage
              ? "Top unread-worthy updates are ranked by placement, result, event, and recency."
              : "All campus updates with pagination, type filters, and viewed status."}
          </Typography>
        </Box>

        <DashboardSummary values={summaryValues} />

        <NotificationToolbar
          pageMode={activePage}
          notificationType={notificationType}
          onNotificationTypeChange={handleNotificationTypeChange}
          limit={limit}
          onLimitChange={(nextLimit) => {
            setLimit(nextLimit);
            setPage(1);
          }}
          page={page}
          onPageChange={setPage}
          priorityLimit={priorityLimit}
          onPriorityLimitChange={setPriorityLimit}
          onRefresh={refresh}
          onMarkVisibleViewed={() =>
            viewedState.markManyViewed(visibleNotifications)
          }
          loading={loading}
        />

        {error && (
          <Alert
            severity="error"
            action={
              <Button color="inherit" size="small" onClick={refresh}>
                Retry
              </Button>
            }
          >
            {error}
          </Alert>
        )}

        <NotificationList
          notifications={visibleNotifications}
          loading={loading}
          emptyMessage="No notifications found"
          isViewed={viewedState.isViewed}
          onMarkViewed={viewedState.markViewed}
        />
      </Stack>
    </AppShell>
  );
}

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
