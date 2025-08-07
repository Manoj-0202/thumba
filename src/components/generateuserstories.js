import React, { useState, useRef } from "react";
import "../styles/generateuserstories.css";
import {
  FiUploadCloud,
  FiFileText,
  FiXCircle,
  FiCheckCircle,
  FiLoader,
} from "react-icons/fi";

const GenerateUserStories = () => {
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadStatus, setUploadStatus] = useState(null); // null, 'uploading', 'success', 'error'
  const fileInputRef = useRef(null);

  const handleFileChange = (event) => {
    const files = Array.from(event.target.files);
    setSelectedFiles((prevFiles) => [...prevFiles, ...files]);
    setUploadStatus(null);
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
    const files = Array.from(event.dataTransfer.files);
    setSelectedFiles((prevFiles) => [...prevFiles, ...files]);
    setUploadStatus(null);
  };

  const handleRemoveFile = (index) => {
    setSelectedFiles((prevFiles) => prevFiles.filter((_, i) => i !== index));
    setUploadStatus(null);
  };

  const handleUpload = async () => {
    if (selectedFiles.length === 0) {
      setUploadStatus("error");
      return;
    }

    setUploadStatus("uploading");
    setUploadProgress(0);

    const formData = new FormData();
    selectedFiles.forEach((file) => {
      formData.append("files", file); // 'files' should match the backend's expected field name
    });

    try {
      const response = await fetch("http://localhost:8000/upload-file", {
        method: "POST",
        body: formData,
        // No 'Content-Type' header needed for FormData; browser sets it automatically
      });

      if (response.ok) {
        // Simulate progress for demonstration, as fetch doesn't provide it directly
        let progress = 0;
        const interval = setInterval(() => {
          progress += 20;
          setUploadProgress(Math.min(progress, 100));
          if (progress >= 100) {
            clearInterval(interval);
            setUploadStatus("success");
            // Optionally clear files after successful upload
            // setSelectedFiles([]);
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
          Upload your documents to automatically generate user stories.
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
          multiple
          accept=".pdf, .txt, .jpeg, .zip, image/*"
          className="hidden-file-input"
          onChange={handleFileChange}
          ref={fileInputRef}
        />
        <FiUploadCloud className="upload-icon" />
        <p>Drag & Drop your files here or click to browse</p>
        <span>Supported formats: PDF, TXT, JPEG, ZIP, Images</span>
      </div>

      {selectedFiles.length > 0 && (
        <div className="file-list-section">
          <h3>Selected Files ({selectedFiles.length})</h3>
          <ul className="file-list">
            {selectedFiles.map((file, index) => (
              <li key={index} className="file-item">
                <FiFileText className="file-icon" />
                <span className="file-name">
                  {file.name} - {formatFileSize(file.size)}
                </span>
                <button
                  className="remove-file-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleRemoveFile(index);
                  }}
                >
                  <FiXCircle />
                </button>
              </li>
            ))}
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
                  <FiUploadCloud /> Generate Stories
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
    </div>
  );
};

export default GenerateUserStories;
