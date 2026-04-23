import React, { useState } from 'react';
import './CareersPage.css';

const CareersPage = () => {
  const [formData, setFormData] = useState({ fullName: '', email: '', position: '', resume: '' });

  const handleApply = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/careers/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        alert("Application Successfully Transmitted to VIGASI.ai Cloud!");
        setFormData({ fullName: '', email: '', position: '', resume: '' });
      }
    } catch (err) { console.error(err); }
  };

  return (
    <div className="career-dark-bg">
      <div className="career-form-box">
        <div className="form-header">
          <h2>Apply for <span>Visionary Growth</span></h2>
          <p>Submit your credentials to our intelligence network.</p>
        </div>
        
        <form onSubmit={handleApply} className="career-form">
          <input className="glow-input" placeholder="Full Name" value={formData.fullName} onChange={e => setFormData({...formData, fullName: e.target.value})} required />
          <input className="glow-input" type="email" placeholder="Email Address" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} required />
          
          <select className="glow-input" value={formData.position} onChange={e => setFormData({...formData, position: e.target.value})} required>
            <option value="">Select Target Position</option>
            <option value="Frontend Developer">Frontend Developer</option>
            <option value="Backend Developer">Backend Developer</option>
            <option value="AI Researcher">AI Researcher</option>
          </select>

          <input className="glow-input" placeholder="Resume Drive Link" value={formData.resume} onChange={e => setFormData({...formData, resume: e.target.value})} required />
          
          <button type="submit" className="glow-btn">Initialize Application</button>
        </form>
      </div>
    </div>
  );
};

export default CareersPage;