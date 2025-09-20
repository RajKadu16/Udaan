import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Auth.css";

export default function CoachForm() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    experience: "",
    specialization: "",
    certifications: "",
    coachingStyle: "",
    achievements: "",
    philosophy: "",
    contactInfo: "",
    athletesTrained: "",
    successRate: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const coachData = {
      ...formData,
      certifications: formData.certifications.split(',').map(c => c.trim()).filter(c => c),
      specialization: formData.specialization.split(',').map(s => s.trim()).filter(s => s),
      achievements: formData.achievements.split(',').map(a => a.trim()).filter(a => a),
      athletesTrained: parseInt(formData.athletesTrained) || 0,
      successRate: formData.successRate + "%"
    };

    localStorage.setItem('coachData', JSON.stringify(coachData));
    
    alert("✅ Coach profile created successfully!");
    navigate("/coach-dashboard");
  };

  return (
    <div className="auth-container">
      <div className="auth-form" style={{ maxWidth: '650px' }}>
        <h2>Complete Your Coaching Profile</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <input 
              type="text" 
              name="name"
              placeholder="Full Name" 
              value={formData.name} 
              onChange={handleChange} 
              required 
            />
          </div>

          <div className="form-group">
            <input 
              type="number" 
              name="age"
              placeholder="Age" 
              value={formData.age} 
              onChange={handleChange} 
              required 
              min="18"
              max="70"
            />
          </div>

          <div className="form-group">
            <input 
              type="number" 
              name="experience"
              placeholder="Years of Coaching Experience" 
              value={formData.experience} 
              onChange={handleChange} 
              required 
              min="0"
              max="50"
            />
          </div>

          <div className="form-group">
            <input 
              type="number" 
              name="athletesTrained"
              placeholder="Number of Athletes Trained" 
              value={formData.athletesTrained} 
              onChange={handleChange} 
              required 
              min="0"
            />
          </div>

          <div className="form-group">
            <input 
              type="number" 
              name="successRate"
              placeholder="Success Rate (%)" 
              value={formData.successRate} 
              onChange={handleChange} 
              required 
              min="0"
              max="100"
            />
          </div>

          <div className="form-group">
            <textarea 
              name="specialization"
              placeholder="Sports Specialization (comma separated)
Example: Football, Basketball, Athletics, Swimming, Tennis"
              value={formData.specialization} 
              onChange={handleChange} 
              rows="3"
              required 
            />
          </div>

          <div className="form-group">
            <textarea 
              name="certifications"
              placeholder="Certifications & Qualifications (comma separated)
Example: FIFA Certified Coach, Level 3 Athletics, Sports Science Degree, CPR Certified"
              value={formData.certifications} 
              onChange={handleChange} 
              rows="3"
              required 
            />
          </div>

          <div className="form-group">
            <select 
              name="coachingStyle"
              value={formData.coachingStyle} 
              onChange={handleChange}
              required
            >
              <option value="">Select Your Coaching Style</option>
              <option value="Technical">Technical Skills Focus</option>
              <option value="Strategic">Strategic/Tactical Approach</option>
              <option value="Mental">Mental Conditioning</option>
              <option value="Holistic">Holistic Development</option>
              <option value="Youth">Youth Development Specialist</option>
              <option value="Performance">High Performance Training</option>
              <option value="Fitness">Fitness & Conditioning</option>
            </select>
          </div>

          <div className="form-group">
            <textarea 
              name="achievements"
              placeholder="Notable Achievements (comma separated)
Example: National Championship Winner 2023, Coach of the Year Award, Trained Olympic Athletes, State Level Champions"
              value={formData.achievements} 
              onChange={handleChange} 
              rows="3"
              required 
            />
          </div>

          <div className="form-group">
            <textarea 
              name="philosophy"
              placeholder="Coaching Philosophy & Methodology
Example: I believe in developing well-rounded athletes through discipline, technical excellence, and mental toughness. My approach focuses on..."
              value={formData.philosophy} 
              onChange={handleChange} 
              rows="4"
              required 
            />
          </div>

          <div className="form-group">
            <input 
              type="text" 
              name="contactInfo"
              placeholder="Contact Information (Email/Phone)" 
              value={formData.contactInfo} 
              onChange={handleChange} 
              required 
            />
          </div>

          <button type="submit" className="auth-btn">Create Coach Profile</button>
        </form>
      </div>
    </div>
  );
}