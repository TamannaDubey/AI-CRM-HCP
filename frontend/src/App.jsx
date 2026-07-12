import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import HCP from "./pages/HCP";
import HCPDetails from "./pages/HCPDetails";
import AIChat from "./pages/AIChat";
import Interaction from "./pages/Interaction";
import CreateInteraction from "./pages/CreateInteraction";
import EditInteraction from "./pages/EditInteraction";
import FollowUps from "./pages/FollowUps";
import CreateFollowUp from "./pages/CreateFollowUp";
import EditFollowUp from "./pages/EditFollowUp";
import Reports from "./pages/Reports";
import Login from "./pages/Login";
import Register from "./pages/Register";

import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Default Route */}
        <Route
          path="/"
          element={<Navigate to="/login" replace />}
        />

        {/* Authentication */}
        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        {/* Dashboard */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        {/* HCP */}
        <Route
          path="/hcp"
          element={
            <ProtectedRoute>
              <HCP />
            </ProtectedRoute>
          }
        />

        <Route
          path="/hcp/:id"
          element={
            <ProtectedRoute>
              <HCPDetails />
            </ProtectedRoute>
          }
        />

        {/* Interaction */}
        <Route
          path="/interactions"
          element={
            <ProtectedRoute>
              <Interaction />
            </ProtectedRoute>
          }
        />

        <Route
          path="/create-interaction"
          element={
            <ProtectedRoute>
              <CreateInteraction />
            </ProtectedRoute>
          }
        />

        <Route
          path="/edit-interaction/:id"
          element={
            <ProtectedRoute>
              <EditInteraction />
            </ProtectedRoute>
          }
        />

        {/* Follow Ups */}
        <Route
          path="/followups"
          element={
            <ProtectedRoute>
              <FollowUps />
            </ProtectedRoute>
          }
        />

        <Route
          path="/create-followup"
          element={
            <ProtectedRoute>
              <CreateFollowUp />
            </ProtectedRoute>
          }
        />

        <Route
          path="/edit-followup/:id"
          element={
            <ProtectedRoute>
              <EditFollowUp />
            </ProtectedRoute>
          }
        />

        {/* AI */}
        <Route
          path="/ai"
          element={
            <ProtectedRoute>
              <AIChat />
            </ProtectedRoute>
          }
        />

        {/* Reports */}
        <Route
          path="/reports"
          element={
            <ProtectedRoute>
              <Reports />
            </ProtectedRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;