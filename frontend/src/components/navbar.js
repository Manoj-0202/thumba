import React from "react";
import { NavLink } from "react-router-dom";
import "../styles/navbar.css";
import {
  FiHome,
  FiBox,
  FiFileText,
  FiUsers,
  FiSettings,
  FiMenu,
  FiX,
} from "react-icons/fi";

const navItems = [
  {
    title: "Dashboard",
    path: "/dashboard",
    icon: <FiHome />,
  },
  {
    title: "Scanning",
    path: "/scanning",
    icon: <FiBox />,
  },
  {
    title: "Generate User Stories",
    path: "/generate-user-story",
    icon: <FiBox />,
  },
  {
    title: "Project Selection",
    path: "/project-selection",
    icon: <FiFileText />,
  },
  {
    title: "Project Configuration",
    path: "/project-config",
    icon: <FiSettings />,
  },
];

const Navbar = ({ isCollapsed, toggleSidebar, isMobile }) => {
  return (
    <div className={`sidebar ${isCollapsed ? "collapsed" : ""}`}>
      <div className="sidebar-header">
        {!isCollapsed && <h2 className="logo">Automation</h2>}
        <button className="toggle-btn" onClick={toggleSidebar}>
          {isCollapsed ? <FiMenu /> : <FiX />}
        </button>
      </div>
      <nav className="nav-links">
        {navItems.map((item, index) => (
          <NavLink
            to={item.path}
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
            key={index}
            onClick={isMobile ? toggleSidebar : undefined}
          >
            <span className="nav-icon">{item.icon}</span>
            {!isCollapsed && <span className="nav-title">{item.title}</span>}
          </NavLink>
        ))}
      </nav>
    </div>
  );
};

export default Navbar;