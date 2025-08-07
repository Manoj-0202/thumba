import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar";
import Dashboard from "./components/dashboard";
import "./App.css";
import ProjectConfiguration from "./components/projectconfiguration";
import ProjectSelction from "./components/projectselection";
import Scanning from "./components/scanning";
import DashboardThumba from "./components/dashboard";
import { FiMenu } from "react-icons/fi";
import GenerateUserStories from "./components/generateuserstories";

const App = () => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (!mobile) {
        // If we move to desktop, ensure sidebar is not in a mobile-only state
        setIsSidebarCollapsed(false);
      } else {
        // If we move to mobile, always start with a collapsed sidebar
        setIsSidebarCollapsed(true);
      }
    };

    window.addEventListener("resize", handleResize);
    handleResize(); // Initial check

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggleSidebar = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  return (
    <Router>
      <div
        className={`app-container ${
          isSidebarCollapsed ? "sidebar-collapsed" : ""
        }`}
      >
        {isMobile && (
          <button className="mobile-toggle-btn" onClick={toggleSidebar}>
            <FiMenu />
          </button>
        )}
        <Navbar
          isCollapsed={isSidebarCollapsed}
          toggleSidebar={toggleSidebar}
          isMobile={isMobile}
        />
        <div className="content-wrapper">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/project-config" element={<ProjectConfiguration />} />
            <Route path="/project-selection" element={<ProjectSelction />} />
            <Route path="/scanning" element={<Scanning />} />
            <Route path="/dashboard" element={<DashboardThumba />} />
            <Route path="/generate-user-story" element={<GenerateUserStories/>} />
          </Routes>
        </div>
      </div>
    </Router>
  );
};

export default App;
