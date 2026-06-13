import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/PostJob.css";

const PostJob = ({ user }) => {
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    title: "",
    company: "",
    location: "",
    type: "Full-time",
    category: "Technology",
    salary: "",
    experience: "",
    description: "",
    requirements: "",
  });

  if (!user) {
    return (
      <div className="post-login-required">
        <div className="post-login-card">
          <h2>🔒 Login Required</h2>
          <p>You need to login as an employer to post a job.</p>
          <button onClick={() => navigate("/login")}>Login Now</button>
        </div>
      </div>
    );
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="post-success">
        <div className="success-card">
          <div className="success-icon">🎉</div>
          <h2>Job Posted Successfully!</h2>
          <p>Your job listing for <strong>{form.title}</strong> at <strong>{form.company}</strong> has been submitted.</p>
          <div className="success-actions">
            <button onClick={() => navigate("/jobs")}>View All Jobs</button>
            <button className="btn-outline" onClick={() => { setSubmitted(false); setForm({ title: "", company: "", location: "", type: "Full-time", category: "Technology", salary: "", experience: "", description: "", requirements: "" }); }}>
              Post Another Job
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="post-job-page">
      <div className="post-job-container">
        <div className="post-job-header">
          <h1>Post a Job</h1>
          <p>Fill in the details below to post your job opening</p>
        </div>

        <form className="post-job-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Job Title *</label>
              <input
                type="text"
                name="title"
                placeholder="e.g. Frontend Developer"
                value={form.title}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Company Name *</label>
              <input
                type="text"
                name="company"
                placeholder="e.g. TechCorp India"
                value={form.company}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Location *</label>
              <input
                type="text"
                name="location"
                placeholder="e.g. Bangalore, Karnataka"
                value={form.location}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Job Type *</label>
              <select name="type" value={form.type} onChange={handleChange}>
                <option>Full-time</option>
                <option>Part-time</option>
                <option>Remote</option>
                <option>Freelance</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Category *</label>
              <select name="category" value={form.category} onChange={handleChange}>
                <option>Technology</option>
                <option>Design</option>
                <option>Marketing</option>
                <option>Management</option>
                <option>Data</option>
                <option>HR</option>
                <option>Sales</option>
                <option>Finance</option>
              </select>
            </div>
            <div className="form-group">
              <label>Salary Range</label>
              <input
                type="text"
                name="salary"
                placeholder="e.g. ₹6,00,000 - ₹10,00,000/yr"
                value={form.salary}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Experience Required</label>
              <input
                type="text"
                name="experience"
                placeholder="e.g. 1-3 years"
                value={form.experience}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-group full-width">
            <label>Job Description *</label>
            <textarea
              name="description"
              placeholder="Describe the role, responsibilities, and what makes this job great..."
              rows={5}
              value={form.description}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group full-width">
            <label>Requirements</label>
            <textarea
              name="requirements"
              placeholder="List key requirements, one per line..."
              rows={4}
              value={form.requirements}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="post-submit-btn">
            🚀 Post Job
          </button>
        </form>
      </div>
    </div>
  );
};

export default PostJob;
