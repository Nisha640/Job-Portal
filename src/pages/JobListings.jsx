import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import JobCard from "../components/JobCard";
import jobs from "../data/jobs";
import "../styles/JobListings.css";

const JobListings = () => {
  const location = useLocation();
  const params = new URLSearchParams(location.search);

  const [searchTerm, setSearchTerm] = useState(params.get("search") || "");
  const [locationFilter, setLocationFilter] = useState(params.get("location") || "");
  const [categoryFilter, setCategoryFilter] = useState(params.get("category") || "");
  const [typeFilter, setTypeFilter] = useState("");
  const [filtered, setFiltered] = useState(jobs);

  const categories = ["All", "Technology", "Design", "Marketing", "Management", "Data", "HR", "Sales"];
  const types = ["All", "Full-time", "Part-time", "Remote", "Freelance"];

  useEffect(() => {
    let result = jobs;

    if (searchTerm) {
      result = result.filter(
        (job) =>
          job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          job.company.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (locationFilter) {
      result = result.filter((job) =>
        job.location.toLowerCase().includes(locationFilter.toLowerCase())
      );
    }

    if (categoryFilter && categoryFilter !== "All") {
      result = result.filter((job) => job.category === categoryFilter);
    }

    if (typeFilter && typeFilter !== "All") {
      result = result.filter((job) => job.type === typeFilter);
    }

    setFiltered(result);
  }, [searchTerm, locationFilter, categoryFilter, typeFilter]);

  const clearFilters = () => {
    setSearchTerm("");
    setLocationFilter("");
    setCategoryFilter("");
    setTypeFilter("");
  };

  return (
    <div className="listings-page">
      {/* Search Bar */}
      <div className="listings-hero">
        <h1>Find Your Perfect Job</h1>
        <div className="listings-search">
          <input
            type="text"
            placeholder="Job title or company..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <input
            type="text"
            placeholder="Location..."
            value={locationFilter}
            onChange={(e) => setLocationFilter(e.target.value)}
          />
        </div>
      </div>

      <div className="listings-body">
        {/* Filters Sidebar */}
        <aside className="filters-sidebar">
          <div className="filter-header">
            <h3>Filters</h3>
            <button className="clear-btn" onClick={clearFilters}>Clear All</button>
          </div>

          <div className="filter-group">
            <h4>Category</h4>
            {categories.map((cat) => (
              <label key={cat} className="filter-option">
                <input
                  type="radio"
                  name="category"
                  checked={categoryFilter === cat || (cat === "All" && !categoryFilter)}
                  onChange={() => setCategoryFilter(cat === "All" ? "" : cat)}
                />
                {cat}
              </label>
            ))}
          </div>

          <div className="filter-group">
            <h4>Job Type</h4>
            {types.map((type) => (
              <label key={type} className="filter-option">
                <input
                  type="radio"
                  name="type"
                  checked={typeFilter === type || (type === "All" && !typeFilter)}
                  onChange={() => setTypeFilter(type === "All" ? "" : type)}
                />
                {type}
              </label>
            ))}
          </div>
        </aside>

        {/* Job Results */}
        <div className="listings-results">
          <div className="results-header">
            <p><strong>{filtered.length}</strong> jobs found</p>
          </div>

          {filtered.length > 0 ? (
            <div className="results-grid">
              {filtered.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
          ) : (
            <div className="no-results">
              <h3>No jobs found</h3>
              <p>Try adjusting your search or filters</p>
              <button onClick={clearFilters}>Clear Filters</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default JobListings;
