import React, { useState } from "react";
import '../styles/scanning.css';

const Scanning = () => {
  const [userStories, setUserStories] = useState([]);
  const [selectedCount, setSelectedCount] = useState(0);
  const totalStories = userStories.length;

  return (
    <div className="scanning-wrapper">
      {/* Top Bar */}
      <div className="top-fix">
        <div className="top-left">
          <h1 className="top-heading">User Story Scanner - Project Keystone</h1>
        </div>
        <div className="top-right">
          <button className="button-watch">
            <i className="fa-solid fa-play"></i> Watch Tutorial
          </button>
        </div>
      </div>

      {/* Input Section */}
      <div className="scanning-input-section">
        <input
          type="search"
          placeholder="User Story Description or ID"
          className="search-box"
        />
        <button className="fetch-button">
          <i className="fa-solid fa-cloud-download"></i> Fetch User Story
        </button>
      </div>

      {/* Selection Info */}
      <div className="selection-bar">
        <label className="select-all">
          <input type="checkbox" disabled /> Select All
        </label>
        <span className="story-count">{selectedCount} out of {totalStories} stories selected</span>
      </div>

      {/* User Stories Section */}
      <div className="story-result">
        <p>No User Stories Found!<br />Please Fetch to Continue</p>
      </div>
    </div>
  );
};

export default Scanning;
