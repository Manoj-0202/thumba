// src/components/Navbar.js
import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import "../styles/navbar.css";
import { FiChevronDown, FiChevronRight } from "react-icons/fi";

const navItems = [
  {
    title: "Admin Console",
    path: "/",
    subItems: [
      { title: "Sub Admin 1", path: "/admin-1" },
      { title: "Sub Admin 2", path: "/admin-2" },
    ],
  },
  {
    title: "User Story Scanner",
    path: "/userstory-scanner",
    subItems: [
      { title: "Scanning", path: "/scanning" },
      { title: "Dashboard", path: "/dashboard" },
    ],
  },
  {
    title: "Generation From Requirements",
    path: "/generation-from-requirements",
    subItems: [
      { title: "Req Gen 1", path: "/req-gen-1" },
      { title: "Req Gen 2", path: "/req-gen-2" },
    ],
  },
  {
    title: "Generation From User Stories",
    path: "/generation-from-user-stories",
    subItems: [
      { title: "Story Gen 1", path: "/story-gen-1" },
      { title: "Story Gen 2", path: "/story-gen-2" },
    ],
  },
  {
    title: "Generation From Images",
    path: "/generation-from-images",
    subItems: [
      { title: "Image Gen 1", path: "/image-gen-1" },
      { title: "Image Gen 2", path: "/image-gen-2" },
    ],
  },
  {
    title: "AI Automation",
    path: "/automation",
    subItems: [
      { title: "Image Gen 1", path: "/image-gen-1" },
    ],
  },
  {
    title: "Project Configuration",
    path: "/project-configuration",
    subItems: [
      { title: "Project Selection", path: "/project-selection" },
      { title: "Project Configuration", path: "/project-config" },
    ],
  },
];

const Navbar = () => {
  const [openDropdownIndex, setOpenDropdownIndex] = useState(null);

  const toggleDropdown = (index) => {
    setOpenDropdownIndex(openDropdownIndex === index ? null : index);
  };

  return (
    <div className="sidebar">
      <h2 className="logo"> Automation </h2>
      <nav className="nav-links">
        {navItems.map((item, index) => (
          <div
            className={`nav-section ${openDropdownIndex === index ? "open" : ""}`}
            key={index}
          >
            <div className="nav-main" onClick={() => toggleDropdown(index)}>
              <NavLink to={item.path} className="nav-link" end>
                {item.title}
              </NavLink>
              <span className="dropdown-icon">
                {openDropdownIndex === index ? <FiChevronDown /> : <FiChevronRight />}
              </span>
            </div>

            {openDropdownIndex === index && (
              <div className="dropdown-links">
                {item.subItems.map((subItem, subIndex) => (
                  <NavLink to={subItem.path} className="sub-link" key={subIndex}>
                    {subItem.title}
                  </NavLink>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>
    </div>
  );
};

export default Navbar;
