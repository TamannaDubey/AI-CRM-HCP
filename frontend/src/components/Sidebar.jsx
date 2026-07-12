import { Link, useNavigate } from "react-router-dom";
import {
  Dashboard,
  People,
  Event,
  SmartToy,
  Assessment,
  Logout,
} from "@mui/icons-material";

import "./Sidebar.css";

const Sidebar = () => {

  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");

    alert("Logged Out Successfully");

    navigate("/login");
  };

  return (
    <div className="sidebar">

      <h2>AI CRM</h2>

      <ul>

        <Link
          to="/dashboard"
          style={{ textDecoration: "none", color: "inherit" }}
        >
          <li>
            <Dashboard /> Dashboard
          </li>
        </Link>

        <Link
          to="/hcp"
          style={{ textDecoration: "none", color: "inherit" }}
        >
          <li>
            <People /> HCPs
          </li>
        </Link>

        <Link
          to="/interactions"
          style={{ textDecoration: "none", color: "inherit" }}
        >
          <li>
            <Event /> Interactions
          </li>
        </Link>

        <Link
          to="/ai"
          style={{ textDecoration: "none", color: "inherit" }}
        >
          <li>
            <SmartToy /> AI Assistant
          </li>
        </Link>

        <Link
          to="/reports"
          style={{ textDecoration: "none", color: "inherit" }}
        >
          <li>
            📊 Reports
          </li>
        </Link>

        <Link
          to="/create-interaction"
          style={{ textDecoration: "none", color: "inherit" }}
        >
          <li>
            ➕ Create Interaction
          </li>
        </Link>

        <Link
          to="/followups"
          style={{ textDecoration: "none", color: "inherit" }}
        >
          <li>
            📅 Follow Ups
          </li>
        </Link>

      </ul>

      <div
        className="logout"
        onClick={handleLogout}
        style={{ cursor: "pointer" }}
      >
        <Logout /> Logout
      </div>

    </div>
  );
};

export default Sidebar;