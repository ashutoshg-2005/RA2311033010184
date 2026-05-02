import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";
import StarRoundedIcon from "@mui/icons-material/StarRounded";
import ViewListRoundedIcon from "@mui/icons-material/ViewListRounded";
import {
  AppBar,
  Box,
  Button,
  Container,
  Stack,
  Toolbar,
  Typography,
  useMediaQuery,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";

const PAGES = [
  {
    id: "all",
    label: "All Notifications",
    icon: <ViewListRoundedIcon />,
  },
  {
    id: "priority",
    label: "Priority Inbox",
    icon: <StarRoundedIcon />,
  },
];

export function AppShell({ activePage, onPageChange, children }) {
  const theme = useTheme();
  const compact = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default" }}>
      <AppBar
        position="sticky"
        color="inherit"
        elevation={0}
        sx={{ borderBottom: 1, borderColor: "divider" }}
      >
        <Toolbar
          sx={{
            alignItems: { xs: "stretch", md: "center" },
            flexDirection: { xs: "column", md: "row" },
            gap: 2,
            py: { xs: 1.5, md: 1 },
          }}
        >
          <Stack
            direction="row"
            spacing={1.5}
            sx={{ alignItems: "center", flex: 1 }}
          >
            <Box
              sx={{
                width: 42,
                height: 42,
                borderRadius: 2,
                bgcolor: "primary.main",
                color: "primary.contrastText",
                display: "grid",
                placeItems: "center",
              }}
            >
              <NotificationsActiveIcon />
            </Box>
            <Box>
              <Typography variant="h1" sx={{ fontSize: { xs: 22, md: 26 } }}>
                Campus Notifications
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Placements, results, and events
              </Typography>
            </Box>
          </Stack>

          <Stack
            direction="row"
            spacing={1}
            sx={{
              width: { xs: "100%", md: "auto" },
              overflowX: "auto",
              pb: { xs: 0.5, md: 0 },
            }}
          >
            {PAGES.map((page) => (
              <Button
                key={page.id}
                variant={activePage === page.id ? "contained" : "outlined"}
                startIcon={compact ? null : page.icon}
                onClick={() => onPageChange(page.id)}
                sx={{ flexShrink: 0, minWidth: compact ? 0 : 168 }}
              >
                {compact ? page.icon : page.label}
              </Button>
            ))}
          </Stack>
        </Toolbar>
      </AppBar>

      <Container maxWidth="xl" sx={{ py: { xs: 2, md: 4 } }}>
        {children}
      </Container>
    </Box>
  );
}
