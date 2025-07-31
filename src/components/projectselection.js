import React from "react";
import "../styles/projectselection.css";

const ProjectSelection = () => {
  return (
    <div className="project-selection-container">
      <div className="top-fix">
        <div className="top-left">
          <h1 className="top-heading">Project Selection</h1>
        </div>
        <div className="top-right">
          <button className="button-watch btn-purple"> <i className="fa-solid fa-play"></i>  Watch Tutorial</button>
        </div>
      </div>

      <div className="cards-wrapper ">
        <div className="card-1">
          <div className="card-content">
            <div className="icon-section">
              <i className="fa-solid fa-plus"></i>
            </div>
            <div className="text-section">
              <h2 className="heading">Create New Project</h2>
              <p className="paragraph">Start a new Project</p>
            </div>
          </div>
          <button className="button-create">+ Create New</button>
        </div>
      </div>

      <div className="cards-wrapper ">
        <div className="card-1">
          <div className="card-content">
            <div className="icon-section">
              <i className="fa-solid fa-book-open"></i>
            </div>
            <div className="text-section">
              <h2 className="heading">PivotPoint</h2>
              <p className="paragraph">Source: Excel</p>
            </div>
          </div>
          <button className="button-create btn-blue">Select Project</button>
        </div>

        <div className="card-1">
          <div className="card-content">
            <div className="icon-section">
              <i className="fa-solid fa-tasks"></i>
            </div>
            <div className="text-section">
              <h2 className="heading">Project Keystone</h2>
              <p className="paragraph">Source: Jira</p>
            </div>
          </div>
          <button className="button-create btn-blue">Select Project</button>
        </div>

        <div className="card-1">
          <div className="card-content">
            <div className="icon-section">
              <i className="fa-solid fa-cloud"></i>
            </div>
            <div className="text-section">
              <h2 className="heading">MacroMinds</h2>
              <p className="paragraph">Source: Azure DevOps</p>
            </div>
          </div>
          <button className="button-create btn-blue">Select Project</button>
        </div>
      </div>
    </div>
  );
};

export default ProjectSelection;
