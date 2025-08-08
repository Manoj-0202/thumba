import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/generateuserstories.css";
import {
  FiUploadCloud,
  FiFileText,
  FiXCircle,
  FiCheckCircle,
  FiLoader,
} from "react-icons/fi";

const GenerateUserStories = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadStatus, setUploadStatus] = useState(null); // null, 'uploading', 'success', 'error'
  const [generatedStories, setGeneratedStories] = useState([]); // New state
  const [generatedTestCases, setGeneratedTestCases] = useState([]); // New state
  const [generationStatus, setGenerationStatus] = useState(null); // New state: 'idle', 'generating', 'success', 'error'
  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedFile(file);
      setUploadStatus(null);
    }
  };

  const handleDragEnter = (event) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (event) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (event) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(true);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(false);
    const file = event.dataTransfer.files[0];
    if (file) {
      setSelectedFile(file);
      setUploadStatus(null);
    }
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
    setUploadStatus(null);
    setGeneratedStories([]); // Clear generated stories
    setGeneratedTestCases([]); // Clear generated test cases
    setGenerationStatus(null); // Reset generation status
  };

  const fetchGeneratedContent = async (documentId) => {
    setGenerationStatus("generating");
    try {
      // Fetch user stories
      const storiesResponse = await fetch(`http://localhost:8000/user_story/get-user-stories/${documentId}`);
      if (storiesResponse.ok) {
        const storiesData = await storiesResponse.json();
        console.log("Fetched user stories data:", storiesData);
        setGeneratedStories(storiesData.user_stories);
      } else {
        const errorText = await storiesResponse.text();
        console.error("Failed to fetch user stories. Status:", storiesResponse.status, "Error:", errorText);
        setGenerationStatus("error");
        return;
      }

      // Fetch test cases
      const testCasesResponse = await fetch(`http://localhost:8000/testcase/get-test-cases/${documentId}`);
      if (testCasesResponse.ok) {
        const testCasesData = await testCasesResponse.json();
        console.log("Fetched test cases data:", testCasesData);
        setGeneratedTestCases(testCasesData.test_cases);
        setGenerationStatus("success"); // Generation complete
      } else {
        const errorText = await testCasesResponse.text();
        console.error("Failed to fetch test cases. Status:", testCasesResponse.status, "Error:", errorText);
        setGenerationStatus("error");
      }
    } catch (error) {
      console.error("Network error during content generation:", error);
      setGenerationStatus("error");
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      setUploadStatus("error");
      return;
    }

    setUploadStatus("uploading");
    setUploadProgress(0);

    const formData = new FormData();
    formData.append("file", selectedFile); // Corrected field name to "file"

    try {
      const response = await fetch("http://localhost:8000/upload/upload-file", {
        method: "POST",
        body: formData,
      });

      if (response.ok) {
        const result = await response.json();
        // Simulate progress for better UX
        let progress = 0;
        const interval = setInterval(() => {
          progress += 20;
          setUploadProgress(Math.min(progress, 100));
          if (progress >= 100) {
            clearInterval(interval);
            setUploadStatus("success");
            setGenerationStatus("generating"); // Start generation status

            fetchGeneratedContent(result.document_id);
          }
        }, 100);
      } else {
        const errorData = await response.json();
        setUploadStatus("error");
        console.error("Upload failed:", errorData);
      }
    } catch (error) {
      setUploadStatus("error");
      console.error("Network error during upload:", error);
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB", "TB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  return (
    <div className="upload-container">
      <div className="upload-header">
        <h1 className="header-title">Generate User Stories</h1>
        <p className="header-subtitle">
          Upload your document to automatically generate user stories and test cases.
        </p>
      </div>

      <div
        className={`drop-zone ${isDragging ? "dragging" : ""}`}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current.click()}
      >
        <input
          type="file"
          id="fileUpload"
          accept=".pdf,.docx,.doc,.txt,.zip,.jpg,.jpeg,.png"
          className="hidden-file-input"
          onChange={handleFileChange}
          ref={fileInputRef}
        />
        <FiUploadCloud className="upload-icon" />
        <p>Drag & Drop your file here or click to browse</p>
        <span>Supported formats: PDF, DOCX, DOC, TXT, ZIP, Images</span>
      </div>

      {selectedFile && (
        <div className="file-list-section">
          <h3>Selected File</h3>
          <ul className="file-list">
            <li className="file-item">
              <FiFileText className="file-icon" />
              <span className="file-name">
                {selectedFile.name} - {formatFileSize(selectedFile.size)}
              </span>
              <button
                className="remove-file-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  handleRemoveFile();
                }}
              >
                  <FiXCircle />
                </button>
              </li>
            </ul>
          <div className="upload-actions">
            <button
              className="upload-button"
              onClick={handleUpload}
              disabled={uploadStatus === "uploading"}
            >
              {uploadStatus === "uploading" ? (
                <>
                  <FiLoader className="spinner" /> Uploading ({uploadProgress}%)
                </>
              ) : uploadStatus === "success" ? (
                <>
                  <FiCheckCircle /> Upload Complete
                </>
              ) : uploadStatus === "error" ? (
                <>
                  <FiXCircle /> Upload Failed
                </>
              ) : (
                <>
                  <FiUploadCloud /> Generate Stories & Test Cases
                </>
              )}
            </button>
            {uploadStatus === "uploading" && (
              <div className="progress-bar-container">
                <div
                  className="progress-bar"
                  style={{ width: `${uploadProgress}%` }}
                ></div>
              </div>
            )}
          </div>
        </div>
      )}

      {generationStatus === "generating" && (
        <div className="generation-status">
          <FiLoader className="spinner" /> Generating Stories and Test Cases...
        </div>
      )}

      {generationStatus === "success" && (
        <div className="generated-content-section">
          {console.log("Rendering generated content. Stories:", generatedStories, "Test Cases:", generatedTestCases)}
          {Object.keys(generatedStories).length > 0 && (
            <div className="user-stories-section">
              <h3>Generated User Stories</h3>
              {Object.entries(generatedStories).map(([section, stories]) => (
                <div key={section}>
                  <h4>{section}</h4>
                  <ul className="generated-list">
                    {stories.map((story) => (
                      <li key={story.number} className="generated-item">
                        <strong>{story.number}. {story.title}</strong>
                        <ul>
                          {story.acceptance_criteria.map((criteria, idx) => (
                            <li key={idx}>{criteria}</li>
                          ))}
                        </ul>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {Object.keys(generatedTestCases).length > 0 && (
            <div className="test-cases-section">
              <h3>Generated Test Cases</h3>
              {Object.entries(generatedTestCases).map(([section, userStoryBlocks]) => (
                <div key={section}>
                  <h4>{section}</h4>
                  {Object.values(userStoryBlocks).map((userStoryBlock, usIndex) => (
                    <div key={usIndex}>
                      <h5>User Story: {userStoryBlock.user_story}</h5>
                      <ul className="generated-list">
                        {userStoryBlock.test_cases.map((testCase, tcIndex) => (
                          <li key={tcIndex} className="generated-item">
                            <strong>Test Case ID: {testCase.id}</strong><br />
                            Title: {testCase.title}<br />
                            Steps:
                            <ol>
                              {testCase.steps.map((step, stepIndex) => (
                                <li key={stepIndex}>{step}</li>
                              ))}
                            </ol>
                            Expected Result: {testCase.expected_result}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {generationStatus === "error" && (
        <div className="generation-error">
          <FiXCircle /> Error generating stories and test cases. Please try again.
        </div>
      )}
    </div>
  );
};


export default GenerateUserStories;