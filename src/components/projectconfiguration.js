import React from "react";
import '../styles/projectconfiguration.css';

const ProjectConfiguration = () => {
  return (
    <div className="project-selection-container">
      <div className="top-fix">
        <div className="top-left">
          <h1 className="top-heading">Project Settings</h1>
        </div>
        <div className="top-right">
          <button className="button-watch btn-purple">
            <i className="fa-solid fa-play"></i> Watch Tutorial
          </button>
        </div>
      </div>

      <div className="settings-container">
        <h2 className="section-title">Project Keystone - Thumba</h2>
        <div className="form-grid">
          <div className="form-group">
            <label>Email</label>
            <input type="email" placeholder="Enter your email" />
          </div>

          <div className="form-group">
            <label>Server</label>
            <input type="text" placeholder="https://yourserver.com" />
          </div>

          <div className="form-group">
            <label>Project Key</label>
            <input type="text" placeholder="Enter project key" />
          </div>

          <div className="form-group">
            <label>Zephyr Key</label>
            <input type="text" placeholder="Enter Zephyr key" />
          </div>

          <div className="form-group">
            <label>API Key</label>
            <input type="password" placeholder="**************" />
          </div>

          <div className="form-group">
            <label>Fetch Count</label>
            <input type="number" placeholder="10" />
          </div>
        </div>
      </div>
      <div className="checkbox-section">
        <h2>Select criteria for scanning user stories</h2>
        <div className="checkbox-inline-group">
          <label><input type="checkbox" /> All criteria</label>
          <label><input type="checkbox" /> Atomicity</label>
          <label><input type="checkbox" /> Unambigious</label>
          <label><input type="checkbox" /> Consistency</label>
          <label><input type="checkbox" /> Completeness</label>
          <label><input type="checkbox" /> Uniqueness</label>
          <label><input type="checkbox" /> Formation</label>
          <label><input type="checkbox" /> Problem-Oriented</label>
          <label><input type="checkbox" /> Uniformity</label>
        </div>
      </div>

    </div>
  );
};

export default ProjectConfiguration;
