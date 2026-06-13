import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/JobCard.css";

const JobCard = ({ job }) => {
  const navigate = useNavigate();

  const typeColor = {
    "Full-time": "#16a34a",
    "Part-time": "#d97706",
    Remote: "#2563eb",
    Freelance: "#7c3aed",
  };

  return (
    <div className="job-card" onClick={() => navigate(`/jobs/${job.id}`)}>
      <div className="job-card-header">
        <div className="job-logo">{job.logo}</div>
        <div className="job-meta">
          <h3 className="job-title">{job.title}</h3>
          <p className="job-company">{job.company}</p>
        </div>
      </div>

      <div className="job-info">
        <span className="info-item">📍 {job.location}</span>
        <span className="info-item">💼 {job.experience}</span>
        <span className="info-item">💰 {job.salary}</span>
      </div>

      <div className="job-card-footer">
        <span
          className="job-type"
          style={{ backgroundColor: typeColor[job.type] || "#64748b" }}
        >
          {job.type}
        </span>
        <span className="job-posted">{job.posted}</span>
      </div>
    </div>
  );
};

export default JobCard;
