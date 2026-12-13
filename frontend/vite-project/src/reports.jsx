
import { useState, useEffect } from "react";

import {
  Box,
  Card,
  CardContent,
  Typography,
  CircularProgress,
  Alert,
  Paper,
  Divider
} from "@mui/material";

import { BarChart } from "@mui/x-charts/BarChart";
import { PieChart } from "@mui/x-charts/PieChart";
import { LineChart } from "@mui/x-charts/LineChart";

import { getSubscriptions } from "./service/subscriptionservice.js";


// Summary Card Component
function SummaryCard({ title, value, color, description }) {
  return (
    <Card
      elevation={2}
      sx={{
        height: "100%",
        borderRadius: 3,
        borderLeft: `5px solid ${color}`
      }}
    >
      <CardContent>
        <Typography
          color="text.secondary"
          variant="body2"
          fontWeight="medium"
        >
          {title}
        </Typography>

        <Typography
          variant="h4"
          fontWeight="bold"
          sx={{ color, mt: 1 }}
        >
          {value}
        </Typography>

        <Typography
          variant="caption"
          color="text.secondary"
        >
          {description}
        </Typography>
      </CardContent>
    </Card>
  );
}


function Reports() {

  const [subscriptions, setSubscriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");


  // Fetch PostgreSQL data through Django API
  useEffect(() => {

    const fetchReports = async () => {
      try {
        const data = await getSubscriptions();
        setSubscriptions(data);

      } catch (err) {
        console.error("Reports API Error:", err);
        setError(err.message);

      } finally {
        setLoading(false);
      }
    };

    fetchReports();

  }, []);


  // Loading
  if (loading) {
    return (
      <Box sx={{ textAlign: "center", mt: 8 }}>
        <CircularProgress />

        <Typography sx={{ mt: 2 }}>
          Loading Reports...
        </Typography>
      </Box>
    );
  }


  // Error
  if (error) {
    return (
      <Box sx={{ p: 3 }}>
        <Alert severity="error">
          Unable to load reports: {error}
        </Alert>
      </Box>
    );
  }


  // Today's date
  const today = new Date();
  today.setHours(0, 0, 0, 0);


  // Subscription Statistics
  const totalSubscriptions = subscriptions.length;

  const totalRevenue = subscriptions.reduce(
    (total, item) => total + Number(item.amount || 0),
    0
  );


  const activeSubscriptions = subscriptions.filter(
    (item) => Number(item.remaining_days) > 15
  ).length;


  const expiredSubscriptions = subscriptions.filter(
    (item) => Number(item.remaining_days) < 0
  ).length;


  const expiringSubscriptions = subscriptions.filter(
    (item) =>
      Number(item.remaining_days) >= 0 &&
      Number(item.remaining_days) <= 15
  ).length;


  // Monthly Revenue - Last 6 Months
  const monthlyRevenue = [];

  for (let i = 5; i >= 0; i--) {

    const monthDate = new Date(
      today.getFullYear(),
      today.getMonth() - i,
      1
    );

    const monthName = monthDate.toLocaleString("en-IN", {
      month: "short"
    });

    const monthRevenue = subscriptions.reduce(
      (total, item) => {

        if (!item.created_at) return total;

        const createdDate = new Date(item.created_at);

        if (
          createdDate.getFullYear() === monthDate.getFullYear() &&
          createdDate.getMonth() === monthDate.getMonth()
        ) {
          return total + Number(item.amount || 0);
        }

        return total;
      },
      0
    );

    monthlyRevenue.push({
      month: monthName,
      revenue: monthRevenue
    });
  }


  // Subscription Status Chart
  const statusData = [
    {
      id: 0,
      value: activeSubscriptions,
      label: "Active",
      color: "#2e7d32"
    },
    {
      id: 1,
      value: expiringSubscriptions,
      label: "Expiring Soon",
      color: "#ed6c02"
    },
    {
      id: 2,
      value: expiredSubscriptions,
      label: "Expired",
      color: "#d32f2f"
    }
  ];


  // Validity Analysis
  const validityData = [
    { label: "1-3 Months", count: 0 },
    { label: "4-6 Months", count: 0 },
    { label: "7-11 Months", count: 0 },
    { label: "1 Year", count: 0 },
    { label: "2+ Years", count: 0 }
  ];


  subscriptions.forEach((item) => {

    const months = Number(item.validity_months);

    if (months >= 1 && months <= 3) {
      validityData[0].count++;

    } else if (months >= 4 && months <= 6) {
      validityData[1].count++;

    } else if (months >= 7 && months <= 11) {
      validityData[2].count++;

    } else if (months === 12) {
      validityData[3].count++;

    } else if (months > 12) {
      validityData[4].count++;
    }

  });


  // Expiry Analytics
  const expiryData = [5, 10, 15, 30].map((days) => {

    const count = subscriptions.filter((item) => {

      const remaining = Number(item.remaining_days);

      return remaining >= 0 && remaining <= days;

    }).length;

    return {
      period: `${days} Days`,
      count
    };

  });


  // Currency Formatting
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0
    }).format(amount);
  };


  // Upcoming Expiry List
  const upcomingSubscriptions = subscriptions
    .filter(
      (item) =>
        Number(item.remaining_days) >= 0 &&
        Number(item.remaining_days) <= 30
    )
    .sort(
      (a, b) =>
        Number(a.remaining_days) - Number(b.remaining_days)
    );


  return (

    <Box
      sx={{
        px: { xs: 2, md: 4 },
        py: { xs: 3, md: 4 },
        backgroundColor: "#f7f7f8",
        minHeight: "100vh"
      }}
    >

      {/* Page Heading */}

      <Box sx={{ mb: 4 }}>

        <Typography variant="h4" fontWeight="bold">
          Reports & Analytics
        </Typography>

        <Typography color="text.secondary" sx={{ mt: 1 }}>
          Subscription performance and revenue overview
        </Typography>

      </Box>


      {/* Summary Cards */}

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            lg: "repeat(4, 1fr)"
          },
          gap: 2,
          mb: 4
        }}
      >

        <SummaryCard
          title="Total Subscriptions"
          value={totalSubscriptions}
          color="#1976d2"
          description="All registered subscriptions"
        />

        <SummaryCard
          title="Active Subscriptions"
          value={activeSubscriptions}
          color="#2e7d32"
          description="More than 15 days remaining"
        />

        <SummaryCard
          title="Expiring Soon"
          value={expiringSubscriptions}
          color="#ed6c02"
          description="Within the next 15 days"
        />

        <SummaryCard
          title="Expired Subscriptions"
          value={expiredSubscriptions}
          color="#d32f2f"
          description="Subscriptions already expired"
        />

      </Box>


      {/* Revenue Summary */}

      <Card elevation={2} sx={{ borderRadius: 3, mb: 4 }}>

        <CardContent>

          <Typography variant="subtitle1" color="text.secondary">
            Total Recorded Subscription Revenue
          </Typography>

          <Typography
            variant="h3"
            fontWeight="bold"
            color="success.main"
            sx={{ mt: 1 }}
          >
            {formatCurrency(totalRevenue)}
          </Typography>

          <Typography variant="caption" color="text.secondary">
            Sum of all subscription purchase amounts
          </Typography>

        </CardContent>

      </Card>


      {/* Charts Row 1 */}

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            lg: "1.5fr 1fr"
          },
          gap: 3,
          mb: 3
        }}
      >

        {/* Monthly Revenue */}

        <Paper elevation={2} sx={{ p: 3, borderRadius: 3 }}>

          <Typography variant="h6" fontWeight="bold">
            Monthly Revenue Analytics
          </Typography>

          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Revenue generated from subscription purchases
          </Typography>

          <BarChart
            height={320}
            xAxis={[
              {
                scaleType: "band",
                data: monthlyRevenue.map((item) => item.month),
                label: "Month"
              }
            ]}
            yAxis={[
              {
                label: "Revenue (₹)"
              }
            ]}
            series={[
              {
                data: monthlyRevenue.map((item) => item.revenue),
                label: "Revenue",
                color: "#1976d2",
                valueFormatter: (value) => formatCurrency(value)
              }
            ]}
            grid={{ horizontal: true }}
          />

        </Paper>


        {/* Subscription Status */}

        <Paper elevation={2} sx={{ p: 3, borderRadius: 3 }}>

          <Typography variant="h6" fontWeight="bold">
            Subscription Status
          </Typography>

          <Typography variant="body2" color="text.secondary">
            Current subscription distribution
          </Typography>

          <PieChart
            height={320}
            series={[
              {
                data: statusData,
                innerRadius: 55,
                outerRadius: 110,
                paddingAngle: 3,
                cornerRadius: 5,
                arcLabel: "value"
              }
            ]}
          />

        </Paper>

      </Box>


      {/* Charts Row 2 */}

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            lg: "1fr 1fr"
          },
          gap: 3,
          mb: 3
        }}
      >

        {/* Validity Analysis */}

        <Paper elevation={2} sx={{ p: 3, borderRadius: 3 }}>

          <Typography variant="h6" fontWeight="bold">
            Subscription Validity Analysis
          </Typography>

          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Monthly and yearly subscription comparison
          </Typography>

          <BarChart
            height={320}
            xAxis={[
              {
                scaleType: "band",
                data: validityData.map((item) => item.label),
                label: "Validity Period"
              }
            ]}
            series={[
              {
                data: validityData.map((item) => item.count),
                label: "Subscriptions",
                color: "#7b1fa2"
              }
            ]}
            yAxis={[
              {
                min: 0
              }
            ]}
            grid={{ horizontal: true }}
          />

        </Paper>


        {/* Expiry Analytics */}

        <Paper elevation={2} sx={{ p: 3, borderRadius: 3 }}>

          <Typography variant="h6" fontWeight="bold">
            Expiry Analytics
          </Typography>

          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Subscriptions expiring within each period
          </Typography>

          <LineChart
            height={320}
            xAxis={[
              {
                scaleType: "point",
                data: expiryData.map((item) => item.period),
                label: "Expiry Period"
              }
            ]}
            series={[
              {
                data: expiryData.map((item) => item.count),
                label: "Expiring Subscriptions",
                color: "#ed6c02",
                curve: "linear",
                area: true
              }
            ]}
            yAxis={[
              {
                min: 0
              }
            ]}
            grid={{ horizontal: true }}
          />

        </Paper>

      </Box>


      {/* Upcoming Expiry Details */}

      <Paper elevation={2} sx={{ p: 3, borderRadius: 3 }}>

        <Typography variant="h6" fontWeight="bold" mb={2}>
          Upcoming Expiry Details
        </Typography>

        {upcomingSubscriptions.length === 0 ? (

          <Alert severity="success">
            No subscriptions are expiring within the next 30 days.
          </Alert>

        ) : (

          upcomingSubscriptions.map((item) => (

            <Box key={item.id} sx={{ py: 1 }}>

              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 2,
                  flexWrap: "wrap"
                }}
              >

                <Box>

                  <Typography fontWeight="bold">
                    {item.subscription_name}
                  </Typography>

                  <Typography variant="caption" color="text.secondary">
                    End Date: {item.end_date}
                  </Typography>

                </Box>

                <Typography
                  fontWeight="bold"
                  color={
                    Number(item.remaining_days) <= 5
                      ? "error.main"
                      : Number(item.remaining_days) <= 15
                        ? "warning.main"
                        : "success.main"
                  }
                >

                  {Number(item.remaining_days) === 0
                    ? "Expires Today"
                    : `${item.remaining_days} Days Left`}

                </Typography>

              </Box>

              <Divider sx={{ mt: 1 }} />

            </Box>

          ))

        )}

      </Paper>

    </Box>
  );
}

export default Reports;
