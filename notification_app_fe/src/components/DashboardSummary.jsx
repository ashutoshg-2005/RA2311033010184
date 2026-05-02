import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import FiberNewRoundedIcon from "@mui/icons-material/FiberNewRounded";
import Inventory2RoundedIcon from "@mui/icons-material/Inventory2Rounded";
import StarRoundedIcon from "@mui/icons-material/StarRounded";
import { Card, CardContent, Stack, Typography } from "@mui/material";

const SUMMARY_ITEMS = [
  {
    id: "visible",
    label: "Visible",
    icon: <Inventory2RoundedIcon color="primary" />,
  },
  {
    id: "new",
    label: "New",
    icon: <FiberNewRoundedIcon color="warning" />,
  },
  {
    id: "viewed",
    label: "Viewed",
    icon: <CheckCircleRoundedIcon color="success" />,
  },
  {
    id: "priority",
    label: "Priority",
    icon: <StarRoundedIcon color="secondary" />,
  },
];

export function DashboardSummary({ values }) {
  return (
    <Stack
      direction={{ xs: "column", sm: "row" }}
      spacing={1.5}
      sx={{ width: "100%" }}
    >
      {SUMMARY_ITEMS.map((item) => (
        <Card
          key={item.id}
          variant="outlined"
          sx={{ flex: 1, minWidth: { sm: 0 } }}
        >
          <CardContent sx={{ p: 2, "&:last-child": { pb: 2 } }}>
            <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
              {item.icon}
              <Stack spacing={0.2}>
                <Typography variant="body2" color="text.secondary">
                  {item.label}
                </Typography>
                <Typography variant="h2" sx={{ fontSize: 24 }}>
                  {values[item.id]}
                </Typography>
              </Stack>
            </Stack>
          </CardContent>
        </Card>
      ))}
    </Stack>
  );
}
