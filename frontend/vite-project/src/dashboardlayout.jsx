
import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import {
  AppBar, Box, Drawer, IconButton, List, ListItemButton,
  ListItemIcon, ListItemText, Toolbar, Typography, useMediaQuery
} from "@mui/material";
import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import AddCardOutlinedIcon from "@mui/icons-material/AddCardOutlined";
import SubscriptionsOutlinedIcon from "@mui/icons-material/SubscriptionsOutlined";
import BarChartOutlinedIcon from "@mui/icons-material/BarChartOutlined";
import MenuIcon from "@mui/icons-material/Menu";

const menuItems = [
  { name: "Dashboard", path: "/dashboard", icon: DashboardOutlinedIcon },
  { name: "Add Subscription", path: "/Tempsublist", icon: AddCardOutlinedIcon },
  { name: "Subscription List", path: "/subscriptionlist", icon: SubscriptionsOutlinedIcon },
  { name: "Reports", path: "/reports", icon: BarChartOutlinedIcon }
];

function DashboardLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const isMobile = useMediaQuery("(max-width: 900px)");
  const drawerWidth = 248;

  const drawer = (
    <Box sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <Box sx={{ height: 112, px: 3, display: "flex", alignItems: "center", borderBottom: "1px solid #dddddf" }}>
        <Box>
          <Typography sx={{ fontSize: 19, lineHeight: 1, fontWeight: 800, letterSpacing: "-0.04em" }}>WE GROW</Typography>
          <Typography sx={{ mt: 0.75, fontSize: 11, color: "#707070", letterSpacing: "0.08em" }}>SUBSCRIPTION DESK</Typography>
        </Box>
      </Box>

      <List sx={{ p: 0, flex: 1 }}>
        {menuItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <ListItemButton
              key={item.path}
              component={NavLink}
              to={item.path}
              onClick={() => setMobileOpen(false)}
              sx={{
                height: 72,
                px: 3,
                borderBottom: "1px solid #dddddf",
                color: "#111",
                position: "relative",
                "&.active": {
                  backgroundColor: "#ffffff",
                  "&::before": { content: '""', position: "absolute", left: 0, top: 0, bottom: 0, width: 5, backgroundColor: "#ff4f00" }
                }
              }}
            >
              <ListItemIcon sx={{ minWidth: 36, color: "inherit" }}><Icon sx={{ fontSize: 20 }} /></ListItemIcon>
              <ListItemText
                primary={item.name}
                primaryTypographyProps={{ fontSize: 14, fontWeight: 700 }}
              />
              <Typography sx={{ fontSize: 11, color: "#707070" }}>{String(index + 1).padStart(2, "0")}</Typography>
            </ListItemButton>
          );
        })}
      </List>

      <Box sx={{ height: 64, px: 3, display: "flex", alignItems: "center", borderTop: "1px solid #dddddf" }}>
        <Typography sx={{ fontSize: 12, color: "#707070" }}>WE GROW / 2026</Typography>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", backgroundColor: "#f7f7f8" }}>
      {isMobile ? (
        <>
          <AppBar position="fixed" elevation={0} sx={{ backgroundColor: "#f7f7f8", color: "#111", borderBottom: "1px solid #dddddf" }}>
            <Toolbar>
              <IconButton color="inherit" edge="start" onClick={() => setMobileOpen(true)} sx={{ mr: 2 }}>
                <MenuIcon />
              </IconButton>
              <Typography sx={{ fontWeight: 800, letterSpacing: "-0.03em" }}>WE GROW</Typography>
            </Toolbar>
          </AppBar>
          <Drawer open={mobileOpen} onClose={() => setMobileOpen(false)} sx={{ "& .MuiDrawer-paper": { width: drawerWidth, borderRight: "1px solid #dddddf", backgroundColor: "#f7f7f8" } }}>
            {drawer}
          </Drawer>
        </>
      ) : (
        <Drawer variant="permanent" sx={{ width: drawerWidth, flexShrink: 0, "& .MuiDrawer-paper": { width: drawerWidth, borderRight: "1px solid #dddddf", backgroundColor: "#f7f7f8" } }}>
          {drawer}
        </Drawer>
      )}

      <Box component="main" sx={{ flexGrow: 1, minWidth: 0, pt: isMobile ? "64px" : 0 }}>
        <Outlet />
      </Box>
    </Box>
  );
}

export default DashboardLayout;


