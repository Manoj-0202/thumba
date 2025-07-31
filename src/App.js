// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar";
import Dashboard from "./components/dashboard";
import "./App.css";
import ProjectConfiguration from "./components/projectconfiguration";
import ProjectSelction from "./components/projectselection";
import Scanning from "./components/scanning";
import DashboardThumba from "./components/dashboard";


const App = () => {
  return (
    <Router>
      <div className="app-layout">
        <Navbar />
        <div className="content-wrapper">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/project-config" element={<ProjectConfiguration />} />
            <Route path="/project-selection" element={<ProjectSelction />} />
            <Route path="scanning" element={<Scanning />} />
            <Route path="dashboard" element={<DashboardThumba/>} />
          </Routes>
        </div>
      </div>
    </Router>
  );
};

export default App;
