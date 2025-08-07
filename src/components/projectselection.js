import React from "react";
import "../styles/projectselection.css";
import { FiPlus, FiBookOpen, FiBriefcase, FiCloud } from "react-icons/fi";

const projects = [
  {
    icon: <FiBookOpen />,
    name: "PivotPoint",
    source: "Excel",
    description: "A tool for analyzing and visualizing sales data.",
    lastUpdated: "2 days ago",
  },
  {
    icon: <FiBriefcase />,
    name: "Project Keystone",
    source: "Jira",
    description: "Manages agile development sprints and tracks issues.",
    lastUpdated: "5 hours ago",
  },
  {
    icon: <FiCloud />,
    name: "MacroMinds",
    source: "Azure DevOps",
    description: "CI/CD pipelines for cloud infrastructure deployment.",
    lastUpdated: "1 week ago",
  },
];

const ProjectSelection = () => {
  return (
    <div className="project-selection-container">
      <div className="project-selection-header">
        <h1 className="header-title">Select a Project</h1>
        <p className="header-subtitle">
          Choose an existing project or create a new one to get started.
        </p>
      </div>

      <div className="projects-grid">
        {/* Create New Project Card */}
        <div className="project-card create-new-card">
          <div className="create-new-icon">
            <FiPlus />
          </div>
          <h2 className="create-new-title">Create New Project</h2>
        </div>

        {/* Existing Project Cards */}
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <div className="project-card-header">
              <div className="project-icon">{project.icon}</div>
              <h2 className="project-name">{project.name}</h2>
            </div>
            <p className="project-description">{project.description}</p>
            <div className="project-card-footer">
              <span className="project-source">Source: {project.source}</span>
              <span className="project-updated">{project.lastUpdated}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectSelection;
