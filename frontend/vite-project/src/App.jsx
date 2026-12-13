
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import "./App.css";

import Login from "./login.jsx";

import SubscriptionList from "./SubscriptionList.jsx";
import Tempsublist from "./Tempsublist.jsx";
import Reports from "./reports.jsx";

import DashboardLayout from "./dashboardlayout.jsx";
import DashboardHome from "./dashboardhome.jsx";

import "./Tempsublist.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Login Page */}
        <Route path="/" element={<Login />} />

        {/* Dashboard Layout */}
        <Route element={<DashboardLayout />}>

          <Route
            path="/dashboard"
            element={<DashboardHome />}
          />

          <Route
            path="/Tempsublist"
            element={<Tempsublist />}
          />

          <Route
            path="/subscriptionlist"
            element={<SubscriptionList />}
          />

          <Route
            path="/reports"
            element={<Reports />}
          />

        </Route>

        {/* Invalid URL */}
        <Route
          path="*"
          element={<Navigate to="/dashboard" replace />}
        />

      </Routes>
    </BrowserRouter>
  );
}
export default App;
