import React from 'react';
import './jobPage.css';

const JobsPage = () => {
  const jobs = [
    { id: 'V-101', title: "MERN Stack Developer", loc: "Remote / Hyderabad", type: "Full-Time", salary: "₹12L - ₹18L" },
    { id: 'V-102', title: "AI/ML Engineer", loc: "Bangalore", type: "Full-Time", salary: "₹15L - ₹22L" },
    { id: 'V-103', title: "UI/UX Designer", loc: "Remote", type: "Contract", salary: "₹8L - ₹12L" }
  ];

  return (
    <div className="jobs-dark-bg">
      <div className="jobs-container">
        <header className="jobs-header">
          <h1>Current <span>Openings</span></h1>
          <p>Join the VIGASI intelligence revolution.</p>
        </header>

        <div className="jobs-grid">
          {jobs.map((job) => (
            <div key={job.id} className="job-glass-card">
              <span className="job-id">{job.id}</span>
              <h3>{job.title}</h3>
              <div className="job-meta">
                <span>📍 {job.loc}</span>
                <span>💼 {job.type}</span>
              </div>
              <p className="salary-tag">{job.salary}</p>
              <button className="apply-now-btn">View Details</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default JobsPage;