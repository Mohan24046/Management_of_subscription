
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Checkbox,
  FormControlLabel,
  InputAdornment,
} from "@mui/material";

import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();

    // Temporary navigation to Dashboard
    navigate("/dashboard");
  };

  return (
    <Box
      sx={{
        minHeight: { xs: "100svh", md: "100vh" },
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        background: "#f7f7f8",
        p: { xs: 2, md: 0 }
      }}
    >
      <Box sx={{ width: { xs: "100%", md: "44%" }, minHeight: { xs: "auto", md: "100vh" }, display: "flex", flexDirection: "column", justifyContent: { xs: "flex-start", md: "space-between" }, p: { xs: 1, md: 5 }, borderRight: { md: "1px solid #dddddf" } }}>
        <Typography sx={{ fontSize: 20, fontWeight: 800, letterSpacing: "-0.04em" }}>WE GROW</Typography>
        <Box sx={{ my: { xs: 3, md: 0 } }}>
          <Typography sx={{ fontSize: { xs: 38, sm: 46, md: 76 }, lineHeight: 0.98, fontWeight: 800, letterSpacing: "-0.07em" }}>
            Subscription<br />management
          </Typography>
        </Box>
        <Typography sx={{ fontSize: 11, color: "#707070", letterSpacing: "0.08em" }}>WE GROW / 2026</Typography>
      </Box>

      <Box sx={{ width: { xs: "100%", md: "56%" }, minHeight: { xs: "auto", md: "100vh" }, display: "flex", alignItems: "center", justifyContent: "center", px: { xs: 0, md: 4 }, py: { xs: 2, md: 0 } }}>
      <Card
        elevation={0}
        sx={{
          width: "100%",
          maxWidth: 480,
          borderRadius: 0,
          border: "1px solid #dddddf",
          backgroundColor: "#ffffff"
        }}
      >
        <CardContent sx={{ p: { xs: 2.5, sm: 5 } }}>

          {/* Heading */}
          <Typography sx={{ mb: 1, fontSize: 34, fontWeight: 800, letterSpacing: "-0.05em" }}>
            Sign in
          </Typography>

          <Typography variant="body2" color="#707070" sx={{ mb: 4 }}>
            Enter your account details.
          </Typography>

          {/* Login Form */}
          <Box component="form" onSubmit={handleLogin}>

            <Typography variant="body2" fontWeight="600" sx={{ mb: 1 }}>
              Email Address
            </Typography>

            <TextField
              fullWidth
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              sx={{ mb: 2.5 }}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <EmailOutlinedIcon color="action" />
                    </InputAdornment>
                  )
                }
              }}
            />

            <Typography variant="body2" fontWeight="600" sx={{ mb: 1 }}>
              Password
            </Typography>

            <TextField
              fullWidth
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              sx={{ mb: 1 }}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockOutlinedIcon color="action" />
                    </InputAdornment>
                  )
                }
              }}
            />

            {/* Remember Me */}
            <FormControlLabel
              control={
                <Checkbox
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  color="primary"
                />
              }
              label={
                <Typography variant="body2">
                  Remember Me
                </Typography>
              }
              sx={{ mb: 2 }}
            />

            {/* Login Button */}
            <Button
              type="submit"
              fullWidth
              variant="contained"
              size="large"
              sx={{
                py: 1.5,
                borderRadius: 0,
                textTransform: "none",
                fontSize: 16,
                fontWeight: "bold",
                backgroundColor: "#ff4f00",
                "&:hover": {
                  backgroundColor: "#d94300"
                }
              }}
            >
              Login
            </Button>

          </Box>

          <Typography
            variant="caption"
            color="text.secondary"
            display="block"
            sx={{ mt: 4, textAlign: "center" }}
          >
            © 2026 We Grow
          </Typography>

        </CardContent>
      </Card>
      </Box>
    </Box>
  );
}

export default Login;
