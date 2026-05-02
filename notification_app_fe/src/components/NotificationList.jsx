import DoneRoundedIcon from "@mui/icons-material/DoneRounded";
import MarkEmailReadRoundedIcon from "@mui/icons-material/MarkEmailReadRounded";
import {
  Box,
  Chip,
  IconButton,
  Paper,
  Skeleton,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  Typography,
  useMediaQuery,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import {
  formatNotificationTime,
  getNotificationId,
  getNotificationMessage,
  getNotificationTimestamp,
  getNotificationType,
} from "../utils/notification";

const TYPE_COLORS = {
  Placement: "success",
  Result: "primary",
  Event: "warning",
};

function NotificationTypeChip({ type }) {
  return (
    <Chip
      label={type}
      size="small"
      color={TYPE_COLORS[type] ?? "default"}
      variant="outlined"
    />
  );
}

function ViewedChip({ viewed }) {
  return (
    <Chip
      icon={viewed ? <DoneRoundedIcon /> : undefined}
      label={viewed ? "Viewed" : "New"}
      size="small"
      color={viewed ? "success" : "warning"}
      variant={viewed ? "outlined" : "filled"}
    />
  );
}

function LoadingRows() {
  return Array.from({ length: 6 }, (_, index) => (
    <TableRow key={index}>
      <TableCell>
        <Skeleton width="70%" />
      </TableCell>
      <TableCell>
        <Skeleton width={92} />
      </TableCell>
      <TableCell>
        <Skeleton width={150} />
      </TableCell>
      <TableCell>
        <Skeleton width={82} />
      </TableCell>
      <TableCell align="right">
        <Skeleton width={42} />
      </TableCell>
    </TableRow>
  ));
}

function MobileNotificationList({ notifications, isViewed, onMarkViewed }) {
  return (
    <Stack spacing={1.5}>
      {notifications.map((notification) => {
        const type = getNotificationType(notification);
        const viewed = isViewed(notification);

        return (
          <Paper
            key={getNotificationId(notification)}
            variant="outlined"
            sx={{
              p: 2,
              borderLeft: 4,
              borderLeftColor: viewed ? "divider" : "warning.main",
            }}
          >
            <Stack spacing={1.2}>
              <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                <NotificationTypeChip type={type} />
                <ViewedChip viewed={viewed} />
              </Stack>
              <Typography variant="subtitle1" fontWeight={700}>
                {getNotificationMessage(notification)}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {formatNotificationTime(getNotificationTimestamp(notification))}
              </Typography>
              <Box>
                <Tooltip title="Mark as viewed">
                  <span>
                    <IconButton
                      aria-label="Mark notification as viewed"
                      disabled={viewed}
                      onClick={() => onMarkViewed(notification)}
                    >
                      <MarkEmailReadRoundedIcon />
                    </IconButton>
                  </span>
                </Tooltip>
              </Box>
            </Stack>
          </Paper>
        );
      })}
    </Stack>
  );
}

export function NotificationList({
  notifications,
  loading,
  emptyMessage,
  isViewed,
  onMarkViewed,
}) {
  const theme = useTheme();
  const compact = useMediaQuery(theme.breakpoints.down("md"));

  if (loading) {
    return (
      <TableContainer component={Paper} variant="outlined">
        <Table aria-label="Loading notifications">
          <TableBody>
            <LoadingRows />
          </TableBody>
        </Table>
      </TableContainer>
    );
  }

  if (notifications.length === 0) {
    return (
      <Paper
        variant="outlined"
        sx={{
          p: 4,
          textAlign: "center",
        }}
      >
        <Typography variant="h2" sx={{ fontSize: 20 }}>
          {emptyMessage}
        </Typography>
      </Paper>
    );
  }

  if (compact) {
    return (
      <MobileNotificationList
        notifications={notifications}
        isViewed={isViewed}
        onMarkViewed={onMarkViewed}
      />
    );
  }

  return (
    <TableContainer component={Paper} variant="outlined">
      <Table aria-label="Notifications table">
        <TableHead>
          <TableRow>
            <TableCell>Message</TableCell>
            <TableCell>Type</TableCell>
            <TableCell>Timestamp</TableCell>
            <TableCell>Status</TableCell>
            <TableCell align="right">Action</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {notifications.map((notification) => {
            const type = getNotificationType(notification);
            const viewed = isViewed(notification);

            return (
              <TableRow
                key={getNotificationId(notification)}
                hover
                sx={{
                  "& td:first-of-type": {
                    borderLeft: 4,
                    borderLeftColor: viewed ? "transparent" : "warning.main",
                  },
                }}
              >
                <TableCell>
                  <Typography fontWeight={700}>
                    {getNotificationMessage(notification)}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {getNotificationId(notification)}
                  </Typography>
                </TableCell>
                <TableCell>
                  <NotificationTypeChip type={type} />
                </TableCell>
                <TableCell>
                  {formatNotificationTime(getNotificationTimestamp(notification))}
                </TableCell>
                <TableCell>
                  <ViewedChip viewed={viewed} />
                </TableCell>
                <TableCell align="right">
                  <Tooltip title="Mark as viewed">
                    <span>
                      <IconButton
                        aria-label="Mark notification as viewed"
                        disabled={viewed}
                        onClick={() => onMarkViewed(notification)}
                      >
                        <MarkEmailReadRoundedIcon />
                      </IconButton>
                    </span>
                  </Tooltip>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
