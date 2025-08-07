import React, { useState } from "react";
import "../styles/scanning.css";
import { FiDownloadCloud, FiInbox, FiLoader } from "react-icons/fi";

const Scanning = () => {
  const [userStories, setUserStories] = useState([]);
  const [selectedCount, setSelectedCount] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const totalStories = userStories.length;

  const handleFetchStories = () => {
    setIsLoading(true);
    setError(null);
    // Simulate API call
    setTimeout(() => {
      // To test the empty state, comment out the next line
      // setUserStories([{ id: 1, description: "As a user, I want to log in so that I can access my account." }]);
      setIsLoading(false);
      // To test an error state, uncomment the following line
      // setError("Failed to fetch stories. Please try again.");
    }, 2000);
  };

  return (
    <div className="scanning-wrapper">
      <div className="scanning-input-section">
        <input
          type="search"
          placeholder="User Story Description or ID"
          className="search-box"
        />
        <button className="fetch-button" onClick={handleFetchStories} disabled={isLoading}>
          {isLoading ? (
            <><FiLoader className="spinner" /> Fetching...</>
          ) : (
            <><FiDownloadCloud /> Fetch User Story</>
          )}
        </button>
      </div>

      <div className="selection-bar">
        <label className="select-all">
          <input type="checkbox" disabled={totalStories === 0} /> Select All
        </label>
        <span className="story-count">
          {selectedCount} out of {totalStories} stories selected
        </span>
      </div>

      <div className="story-result-wrapper">
        {isLoading ? (
          <div className="loading-state">
            <FiLoader className="spinner" />
            <p>Loading Stories...</p>
          </div>
        ) : error ? (
          <div className="empty-state">
            <FiInbox className="empty-state-icon" />
            <h3 className="empty-state-title">An Error Occurred</h3>
            <p className="empty-state-text">{error}</p>
          </div>
        ) : totalStories === 0 ? (
          <div className="empty-state">
            <FiInbox className="empty-state-icon" />
            <h3 className="empty-state-title">No User Stories Found</h3>
            <p className="empty-state-text">
              Click the "Fetch User Story" button to get started.
            </p>
          </div>
        ) : (
          <div className="story-list">
            {/* Render user stories here */}
          </div>
        )}
      </div>
    </div>
  );
};

export default Scanning;

