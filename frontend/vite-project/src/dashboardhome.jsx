
import { useEffect, useState } from "react";
import { Link as RouterLink } from "react-router-dom";
import {
  Box,
  Button,
  Chip,
  CircularProgress,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography
} from "@mui/material";
import AddOutlinedIcon from "@mui/icons-material/AddOutlined";
import ArrowForwardOutlinedIcon from "@mui/icons-material/ArrowForwardOutlined";
import { getSubscriptions } from "./service/subscriptionservice.js";

function DashboardHome() {
  const [subscriptions, setSubscriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadSubscriptions = () => {
    setLoading(true);
    setError("");
    getSubscriptions()
      .then(setSubscriptions)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    let active = true;

    getSubscriptions()
      .then((data) => {
        if (active) setSubscriptions(data);
      })
      .catch((err) => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const total = subscriptions.length;
  const active = subscriptions.filter((item) => Number(item.remaining_days) > 15).length;
  const expired = subscriptions.filter((item) => Number(item.remaining_days) < 0).length;
  const soon = subscriptions.filter((item) => {
    const days = Number(item.remaining_days);
    return days >= 0 && days <= 15;
  }).length;
  const totalAmount = subscriptions.reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const upcoming = subscriptions
    .filter((item) => Number(item.remaining_days) >= 0)
    .sort((a, b) => Number(a.remaining_days) - Number(b.remaining_days))
    .slice(0, 5);

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0
    }).format(amount);

  const getStatus = (daysValue) => {
    const days = Number(daysValue);
    if (days < 0) return { label: "Expired", color: "#757575", background: "#eeeeee" };
    if (days === 0) return { label: "Today", color: "#b71c1c", background: "#ffebee" };
    if (days <= 15) return { label: "Expiring", color: "#b7791f", background: "#fff8e1" };
    return { label: "Active", color: "#2e7d32", background: "#e8f5e9" };
  };

  const stats = [
    { label: "Total", value: total, note: "Registered subscriptions" },
    { label: "Active", value: active, note: "More than 15 days remaining" },
    { label: "Expiring", value: soon, note: "Within 15 days" },
    { label: "Expired", value: expired, note: "Past end date" }
  ];

  return (
    <Box sx={{ minHeight: "calc(100vh - 64px)", backgroundColor: "#f7f7f8" }}>
      <Box sx={{ px: { xs: 2.5, md: 5 }, pt: { xs: 3, md: 5 }, pb: 3, borderBottom: "1px solid #dddddf", display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 2 }}>
        <Box>
          <Typography sx={{ fontSize: 11, color: "#707070", textTransform: "uppercase", letterSpacing: "0.14em", mb: 1 }}>Overview</Typography>
          <Typography component="h1" sx={{ m: 0, fontSize: { xs: 38, md: 64 }, lineHeight: 0.92, fontWeight: 800, letterSpacing: "-0.065em" }}>
            Dashboard
          </Typography>
        </Box>
        <Button
          component={RouterLink}
          to="/Tempsublist"
          variant="contained"
          startIcon={<AddOutlinedIcon />}
          sx={{
            display: { xs: "none", sm: "inline-flex" },
            minHeight: 48,
            px: 2.5,
            borderRadius: 0,
            backgroundColor: "#ff4f00",
            boxShadow: "none",
            textTransform: "none",
            fontWeight: 800,
            "&:hover": { backgroundColor: "#d94300", boxShadow: "none" }
          }}
        >
          Add subscription
        </Button>
      </Box>

      {loading ? (
        <Box sx={{ display: "flex", alignItems: "center", gap: 2, p: 5 }}>
          <CircularProgress size={22} sx={{ color: "#ff4f00" }} />
          <Typography>Loading subscriptions...</Typography>
        </Box>
      ) : error ? (
        <Box sx={{ m: { xs: 2.5, md: 5 }, minHeight: 260, p: 4, border: "1px solid #dddddf", backgroundColor: "#ffffff", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "flex-start" }}>
          <Typography sx={{ fontSize: 28, fontWeight: 800, letterSpacing: "-0.04em" }}>Unable to load subscriptions</Typography>
          <Typography sx={{ mt: 1, mb: 3, color: "#707070", fontSize: 13 }}>{error}</Typography>
          <Button onClick={loadSubscriptions} variant="contained" sx={{ borderRadius: 0, backgroundColor: "#111", boxShadow: "none", textTransform: "none", "&:hover": { backgroundColor: "#333", boxShadow: "none" } }}>
            Try again
          </Button>
        </Box>
      ) : (
        <>
          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", lg: "repeat(4, 1fr)" }, borderBottom: "1px solid #dddddf" }}>
            {stats.map((stat, index) => (
              <Box
                key={stat.label}
                sx={{
                  minHeight: 190,
                  p: { xs: 3, md: 4 },
                  borderRight: { lg: index === stats.length - 1 ? "none" : "1px solid #dddddf", sm: index % 2 === 1 ? "none" : "1px solid #dddddf" },
                  borderBottom: { xs: "1px solid #dddddf", sm: index < 2 ? "1px solid #dddddf" : "none" },
                  backgroundColor: "#ffffff"
                }}
              >
                <Typography sx={{ fontSize: 13, fontWeight: 700, borderBottom: "1px solid #dddddf", pb: 2 }}>{stat.label}</Typography>
                <Typography sx={{ mt: 2.5, fontSize: { xs: 56, md: 72 }, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.07em", color: index === 3 ? "#ff4f00" : "#111" }}>
                  {String(stat.value).padStart(2, "0")}
                </Typography>
                <Typography sx={{ mt: 2.5, fontSize: 12, color: "#707070" }}>{stat.note}</Typography>
              </Box>
            ))}
          </Box>

          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", lg: "1.4fr 0.6fr" }, minHeight: 340 }}>
            <Box sx={{ borderRight: { lg: "1px solid #dddddf" }, backgroundColor: "#ffffff" }}>
              <Box sx={{ px: { xs: 2.5, md: 4 }, py: 3, borderBottom: "1px solid #dddddf", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <Typography sx={{ fontSize: 14, fontWeight: 800 }}>Upcoming expiries</Typography>
                <Button component={RouterLink} to="/subscriptionlist" endIcon={<ArrowForwardOutlinedIcon />} sx={{ color: "#111", textTransform: "none", fontWeight: 800, px: 0 }}>
                  View all
                </Button>
              </Box>

              {upcoming.length === 0 ? (
                <Box sx={{ minHeight: 250, px: 4, py: 5, display: "flex", flexDirection: "column", alignItems: "flex-start", justifyContent: "center" }}>
                  <Typography sx={{ fontSize: 24, fontWeight: 800, letterSpacing: "-0.04em" }}>No subscriptions due soon</Typography>
                  <Typography sx={{ mt: 1, mb: 3, color: "#707070", fontSize: 13 }}>
                    {total === 0 ? "Add your first subscription to start tracking expiry dates." : "No active subscriptions expire within the next 30 days."}
                  </Typography>
                  <Button component={RouterLink} to={total === 0 ? "/Tempsublist" : "/subscriptionlist"} sx={{ px: 0, color: "#111", textTransform: "none", fontWeight: 800 }}>
                    {total === 0 ? "Add subscription" : "View subscription list"}
                  </Button>
                </Box>
              ) : (
                <Table sx={{ tableLayout: "fixed" }}>
                  <TableHead>
                    <TableRow>
                      <TableCell sx={{ width: "48%", borderBottom: "1px solid #dddddf", color: "#707070", fontSize: 11, textTransform: "uppercase" }}>Subscription</TableCell>
                      <TableCell sx={{ borderBottom: "1px solid #dddddf", color: "#707070", fontSize: 11, textTransform: "uppercase" }}>End date</TableCell>
                      <TableCell sx={{ borderBottom: "1px solid #dddddf", color: "#707070", fontSize: 11, textTransform: "uppercase" }}>Remaining</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {upcoming.map((item) => {
                      const status = getStatus(item.remaining_days);
                      return (
                        <TableRow key={item.id}>
                          <TableCell sx={{ borderBottom: "1px solid #eeeeef" }}>
                            <Typography sx={{ fontSize: 13, fontWeight: 800, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{item.subscription_name}</Typography>
                          </TableCell>
                          <TableCell sx={{ borderBottom: "1px solid #eeeeef", fontSize: 13 }}>{item.end_date}</TableCell>
                          <TableCell sx={{ borderBottom: "1px solid #eeeeef" }}>
                            <Chip
                              label={status.label === "Today" ? "Today" : `${item.remaining_days} days`}
                              size="small"
                              sx={{ borderRadius: 0, backgroundColor: status.background, color: status.color, fontWeight: 800 }}
                            />
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              )}
            </Box>

            <Box sx={{ backgroundColor: "#111111", color: "#ffffff" }}>
              <Box sx={{ p: { xs: 3, md: 4 }, borderBottom: "1px solid #3a3a3a" }}>
                <Typography sx={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.14em", color: "#bdbdbd" }}>Recorded value</Typography>
                <Typography sx={{ mt: 2, fontSize: { xs: 34, md: 44 }, lineHeight: 1, fontWeight: 800, letterSpacing: "-0.055em" }}>{formatCurrency(totalAmount)}</Typography>
              </Box>
              <Box sx={{ p: { xs: 3, md: 4 } }}>
                <Typography sx={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.14em", color: "#bdbdbd" }}>Status</Typography>
                {[
                  { label: "Active", value: active, color: "#8bc34a" },
                  { label: "Expiring", value: soon, color: "#ffb000" },
                  { label: "Expired", value: expired, color: "#ff4f00" }
                ].map((item) => {
                  const width = total > 0 ? `${Math.max((item.value / total) * 100, item.value > 0 ? 6 : 0)}%` : "0%";
                  return (
                    <Box key={item.label} sx={{ mt: 2.5 }}>
                      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1, fontSize: 12 }}>
                        <span>{item.label}</span>
                        <span>{item.value}</span>
                      </Box>
                      <Box sx={{ height: 6, backgroundColor: "#3a3a3a" }}>
                        <Box sx={{ height: "100%", width, backgroundColor: item.color }} />
                      </Box>
                    </Box>
                  );
                })}
              </Box>
            </Box>
          </Box>
        </>
      )}
    </Box>
  );
}

export default DashboardHome;
