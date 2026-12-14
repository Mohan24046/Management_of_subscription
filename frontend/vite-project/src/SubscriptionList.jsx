
import { useState, useEffect } from "react";

import {
  Container,
  Typography,
  Paper,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  CircularProgress,
  Box,
  Chip,
  Alert
} from "@mui/material";

import { getSubscriptions } from "./service/subscriptionservice.js";


function SubscriptionList() {

  const [subscriptions, setSubscriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {

    const fetchData = async () => {
      try {
        const data = await getSubscriptions();
        setSubscriptions(data);

      } catch (err) {
        console.error(err);
        setError(err.message);

      } finally {
        setLoading(false);
      }
    };

    fetchData();

  }, []);

  // Convert total months into readable Year / Month format
  const formatValidity = (months) => {
    const years = Math.floor(months / 12);
    const remainingMonths = months % 12;

    if (years > 0 && remainingMonths > 0) {
      return `${years} Year(s) ${remainingMonths} Month(s)`;
    }

    if (years > 0) {
      return `${years} Year(s)`;
    }

    return `${months} Month(s)`;
  };

  // Get expiry colour and status
  const getExpiryInfo = (days) => {

    if (days < 0) {
      return {
        label: "Expired",
        color: "#757575",
        background: "#eeeeee"
      };
    }

    if (days === 0) {
      return {
        label: "Expires Today",
        color: "#d32f2f",
        background: "#ffebee"
      };
    }

    if (days <= 1) {
      return {
        label: "Critical",
        color: "#b71c1c",
        background: "#ffebee"
      };
    }

    if (days <= 5) {
      return {
        label: "Urgent",
        color: "#d32f2f",
        background: "#ffebee"
      };
    }

    if (days <= 10) {
      return {
        label: "Warning",
        color: "#ed6c02",
        background: "#fff3e0"
      };
    }

    if (days <= 15) {
      return {
        label: "Upcoming",
        color: "#b7791f",
        background: "#fff8e1"
      };
    }

    return {
      label: "Active",
      color: "#2e7d32",
      background: "#e8f5e9"
    };
  };

  const expiringSubscriptions = subscriptions.filter((item) => {
    const days = Number(item.remaining_days);
    return days >= 0 && days <= 5;
  });

  if (loading) {
    return (
      <Container sx={{ mt: 5, textAlign: "center" }}>
        <CircularProgress />
        <Typography sx={{ mt: 2 }}>
          Loading subscriptions...
        </Typography>
      </Container>
    );
  }

  if (error) {
    return (
      <Container sx={{ mt: 4 }}>
        <Alert severity="error">
          {error}
        </Alert>
      </Container>
    );
  }

  return (
    <Box sx={{ minHeight: "calc(100vh - 64px)", backgroundColor: "#f7f7f8" }}>
      <Box sx={{ px: { xs: 2.5, md: 5 }, py: { xs: 3, md: 4 }, borderBottom: "1px solid #dddddf", backgroundColor: "#ffffff" }}>
        <Typography sx={{ fontSize: 11, color: "#707070", textTransform: "uppercase", letterSpacing: "0.14em", mb: 1 }}>Register</Typography>
        <Typography component="h1" sx={{ m: 0, fontSize: { xs: 38, md: 58 }, lineHeight: 0.95, fontWeight: 800, letterSpacing: "-0.065em" }}>
          Subscription List
        </Typography>
      </Box>

      <Container maxWidth={false} sx={{ px: { xs: 2, md: 4 } , pt: 4, pb: 5 }}>
      {expiringSubscriptions.length > 0 && (
        <Box sx={{ mb: 3 }}>
          {expiringSubscriptions.map((item) => {
            const days = Number(item.remaining_days);

            return (
              <Alert
                key={item.id}
                severity={days === 0 ? "error" : "warning"}
                sx={{ mb: 1 }}
              >
                <b>{item.subscription_name}</b>

                {days === 0
                  ? " subscription expires today!"
                  : ` subscription expires in ${days} day(s)!`}
              </Alert>
            );
          })}
        </Box>
      )}

      <Paper elevation={0} sx={{ overflowX: "auto", border: "1px solid #dddddf", borderRadius: 0 }}>

        <Table sx={{ minWidth: 1000 }}>

          <TableHead>
            <TableRow sx={{ backgroundColor: "#f7f7f8" }}>
              {["S.No.", "Subscription Name", "Amount", "Starting Date", "Validity", "End Date", "Remaining Days", "Expiry Status"].map((label) => (
                <TableCell key={label} sx={{ borderBottom: "1px solid #dddddf", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.08em", color: "#707070" }}>{label}</TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>

            {subscriptions.map((item, index) => {

              const days = Number(item.remaining_days);
              const expiry = getExpiryInfo(days);

              return (

                <TableRow
                  key={item.id}
                  hover
                >

                  <TableCell>{index + 1}</TableCell>

                  <TableCell>
                    <Typography fontWeight="medium">
                      {item.subscription_name}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    ₹{item.amount}
                  </TableCell>

                  <TableCell>
                    {item.starting_date}
                  </TableCell>

                  <TableCell>
                    {formatValidity(Number(item.validity_months))}
                  </TableCell>

                  <TableCell>
                    {item.end_date}
                  </TableCell>

                  <TableCell>
                    {Number.isNaN(days)
                      ? "Not available"
                      : days < 0
                        ? `${Math.abs(days)} days ago`
                        : `${days} days`}
                  </TableCell>

                  <TableCell>

                    {!Number.isNaN(days) && (
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 1
                        }}
                      >

                        <Box
                          sx={{
                            width: 11,
                            height: 11,
                            borderRadius: "50%",
                            backgroundColor: expiry.color,
                            flexShrink: 0
                          }}
                        />

                        <Chip
                          label={expiry.label}
                          size="small"
                          sx={{
                            color: expiry.color,
                            backgroundColor: expiry.background,
                            fontWeight: "bold"
                          }}
                        />

                      </Box>
                    )}

                  </TableCell>

                </TableRow>
              );
            })}

            {subscriptions.length === 0 && (
              <TableRow>
                <TableCell colSpan={8} align="center">
                  No subscriptions found
                </TableCell>
              </TableRow>
            )}

          </TableBody>

        </Table>
      </Paper>
      </Container>
    </Box>
  );
}

export default SubscriptionList;
