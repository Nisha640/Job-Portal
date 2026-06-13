import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import JobCard from "../components/JobCard";
import jobs from "../data/jobs";
import "../styles/Home.css";

const Home = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [location, setLocation] = useState("");
  const navigate = useNavigate();

  const featuredJobs = jobs.slice(0, 6);

  const handleSearch = () => {
    navigate(`/jobs?search=${searchTerm}&location=${location}`);
  };

  const categories = [
    { name: "Technology", icon: "💻", count: 5 },
    { name: "Design", icon: "🎨", count: 2 },
    { name: "Marketing", icon: "📢", count: 2 },
    { name: "Management", icon: "📊", count: 1 },
    { name: "Data", icon: "📈", count: 1 },
    { name: "HR", icon: "👥", count: 1 },
  ];

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Find Your <span>Dream Job</span> Today</h1>
          <p>Search from thousands of jobs across India. Connect with top companies and start your career journey.</p>

          <div className="hero-search">
            <input
              type="text"
              placeholder="Job title, keywords..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSearch()}
            />
            <input
              type="text"
              placeholder="Location (e.g. Bangalore)"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSearch()}
            />
            <button onClick={handleSearch}>🔍 Search Jobs</button>
          </div>

          <div className="hero-stats">
            <div className="stat">
              <strong>12,000+</strong>
              <span>Jobs Posted</span>
            </div>
            <div className="stat">
              <strong>5,000+</strong>
              <span>Companies</span>
            </div>
            <div className="stat">
              <strong>1,00,000+</strong>
              <span>Job Seekers</span>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories-section">
        <div className="section-header">
          <h2>Browse by Category</h2>
          <p>Find jobs in your field of expertise</p>
        </div>
        <div className="categories-grid">
          {categories.map((cat) => (
            <div
              className="category-card"
              key={cat.name}
              onClick={() => navigate(`/jobs?category=${cat.name}`)}
            >
              <span className="cat-icon">{cat.icon}</span>
              <h3>{cat.name}</h3>
              <p>{cat.count} jobs</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Jobs Section */}
      <section className="featured-section">
        <div className="section-header">
          <h2>Featured Jobs</h2>
          <p>Latest opportunities from top companies</p>
        </div>
        <div className="jobs-grid">
          {featuredJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
        <div className="view-all">
          <button onClick={() => navigate("/jobs")}>View All Jobs →</button>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2>Are You an Employer?</h2>
          <p>Post your job openings and reach thousands of qualified candidates.</p>
          <button onClick={() => navigate("/post-job")}>Post a Job Now</button>
        </div>
      </section>
    </div>
  );
};

export default Home;
