import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import jobs from "../data/jobs";
import "../styles/JobDetail.css";

const JobDetail = ({ user }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const job = jobs.find((j) => j.id === parseInt(id));
  const [applied, setApplied] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", cover: "" });

  if (!job) {
    return (
      <div className="not-found">
        <h2>Job not found</h2>
        <button onClick={() => navigate("/jobs")}>Back to Jobs</button>
      </div>
    );
  }

  const handleApply = () => {
    if (!user) {
      navigate("/login");
      return;
    }
    setShowModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setApplied(true);
    setShowModal(false);
  };

  const typeColor = {
    "Full-time": "#16a34a",
    "Part-time": "#d97706",
    Remote: "#2563eb",
    Freelance: "#7c3aed",
  };

  return (
    <div className="job-detail-page">
      <button className="back-btn" onClick={() => navigate("/jobs")}>
        ← Back to Jobs
      </button>

      <div className="detail-container">
        {/* Left - Job Info */}
        <div className="detail-main">
          <div className="detail-header">
            <div className="detail-logo">{job.logo}</div>
            <div>
              <h1>{job.title}</h1>
              <h2>{job.company}</h2>
            </div>
          </div>

          <div className="detail-tags">
            <span className="tag">📍 {job.location}</span>
            <span className="tag">💼 {job.experience}</span>
            <span className="tag">💰 {job.salary}</span>
            <span className="tag" style={{ backgroundColor: typeColor[job.type] || "#64748b", color: "#fff" }}>
              {job.type}
            </span>
          </div>

          <div className="detail-section">
            <h3>Job Description</h3>
            <p>{job.description}</p>
          </div>

          <div className="detail-section">
            <h3>Requirements</h3>
            <ul>
              {job.requirements.map((req, i) => (
                <li key={i}>✅ {req}</li>
              ))}
            </ul>
          </div>

          <div className="detail-section">
            <h3>Responsibilities</h3>
            <ul>
              {job.responsibilities.map((res, i) => (
                <li key={i}>🔹 {res}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right - Apply Card */}
        <div className="detail-sidebar">
          <div className="apply-card">
            <h3>{job.title}</h3>
            <p>{job.company}</p>
            <hr />
            <div className="apply-info">
              <p>📍 {job.location}</p>
              <p>💰 {job.salary}</p>
              <p>🕐 Posted: {job.posted}</p>
              <p>📂 Category: {job.category}</p>
            </div>
            {applied ? (
              <div className="applied-badge">✅ Application Submitted!</div>
            ) : (
              <button className="apply-btn" onClick={handleApply}>
                Apply Now
              </button>
            )}
            {!user && (
              <p className="login-hint">* Login required to apply</p>
            )}
          </div>
        </div>
      </div>

      {/* Apply Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>Apply for {job.title}</h2>
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Full Name"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
              <input
                type="email"
                placeholder="Email Address"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
              <input
                type="tel"
                placeholder="Phone Number"
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
              <textarea
                placeholder="Cover Letter (optional)"
                rows={4}
                value={form.cover}
                onChange={(e) => setForm({ ...form, cover: e.target.value })}
              />
              <div className="modal-actions">
                <button type="button" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit">Submit Application</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default JobDetail;
