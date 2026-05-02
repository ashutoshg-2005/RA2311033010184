import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";
import DoneAllRoundedIcon from "@mui/icons-material/DoneAllRounded";
import RefreshRoundedIcon from "@mui/icons-material/RefreshRounded";
import {
  Button,
  Divider,
  FormControl,
  IconButton,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import { NOTIFICATION_TYPES } from "../utils/notification";

const LIMIT_OPTIONS = [10, 15, 20];
const PRIORITY_LIMIT_OPTIONS = [10, 15, 20];

export function NotificationToolbar({
  pageMode,
  notificationType,
  onNotificationTypeChange,
  limit,
  onLimitChange,
  page,
  onPageChange,
  priorityLimit,
  onPriorityLimitChange,
  onRefresh,
  onMarkVisibleViewed,
  loading,
}) {
  const isPriorityPage = pageMode === "priority";

  return (
    <Paper
      variant="outlined"
      sx={{
        p: 2,
        display: "flex",
        flexDirection: { xs: "column", lg: "row" },
        alignItems: { xs: "stretch", lg: "center" },
        justifyContent: "space-between",
        gap: 2,
      }}
    >
      <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
        {!isPriorityPage && (
          <FormControl size="small" sx={{ minWidth: { xs: "100%", sm: 180 } }}>
            <InputLabel id="notification-type-label">Type</InputLabel>
            <Select
              labelId="notification-type-label"
              label="Type"
              value={notificationType}
              onChange={(event) => onNotificationTypeChange(event.target.value)}
            >
              {NOTIFICATION_TYPES.map((type) => (
                <MenuItem key={type} value={type}>
                  {type}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        )}

        {isPriorityPage ? (
          <FormControl size="small" sx={{ minWidth: { xs: "100%", sm: 180 } }}>
            <InputLabel id="priority-limit-label">Top</InputLabel>
            <Select
              labelId="priority-limit-label"
              label="Top"
              value={priorityLimit}
              onChange={(event) => onPriorityLimitChange(event.target.value)}
            >
              {PRIORITY_LIMIT_OPTIONS.map((value) => (
                <MenuItem key={value} value={value}>
                  Top {value}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        ) : (
          <FormControl size="small" sx={{ minWidth: { xs: "100%", sm: 180 } }}>
            <InputLabel id="limit-label">Rows</InputLabel>
            <Select
              labelId="limit-label"
              label="Rows"
              value={limit}
              onChange={(event) => onLimitChange(event.target.value)}
            >
              {LIMIT_OPTIONS.map((value) => (
                <MenuItem key={value} value={value}>
                  {value} per page
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        )}
      </Stack>

      <Stack
        direction="row"
        spacing={1}
        sx={{
          alignItems: "center",
          justifyContent: { xs: "space-between", sm: "flex-end" },
        }}
      >
        {!isPriorityPage && (
          <>
            <Stack direction="row" spacing={0.5} sx={{ alignItems: "center" }}>
              <Tooltip title="Previous page">
                <span>
                  <IconButton
                    aria-label="Previous page"
                    disabled={page <= 1 || loading}
                    onClick={() => onPageChange(page - 1)}
                  >
                    <ChevronLeftRoundedIcon />
                  </IconButton>
                </span>
              </Tooltip>
              <Typography variant="body2" color="text.secondary">
                Page {page}
              </Typography>
              <Tooltip title="Next page">
                <span>
                  <IconButton
                    aria-label="Next page"
                    disabled={loading}
                    onClick={() => onPageChange(page + 1)}
                  >
                    <ChevronRightRoundedIcon />
                  </IconButton>
                </span>
              </Tooltip>
            </Stack>
            <Divider orientation="vertical" flexItem />
          </>
        )}

        <Tooltip title="Refresh notifications">
          <span>
            <IconButton aria-label="Refresh notifications" onClick={onRefresh}>
              <RefreshRoundedIcon />
            </IconButton>
          </span>
        </Tooltip>
        <Button
          startIcon={<DoneAllRoundedIcon />}
          onClick={onMarkVisibleViewed}
          disabled={loading}
          variant="outlined"
        >
          Mark Viewed
        </Button>
      </Stack>
    </Paper>
  );
}
