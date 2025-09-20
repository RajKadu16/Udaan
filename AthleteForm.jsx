import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Auth.css";

export default function AthleteForm() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    weight: "",
    sport: "",
    tournaments: "",
    nutritionPlan: "",
    trainingPlan: "",
    resources: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Convert comma-separated strings to arrays
    const athleteData = {
      ...formData,
      tournaments: formData.tournaments.split(',').map(t => t.trim()).filter(t => t),
      nutrition: formData.nutritionPlan.split(',').map(n => n.trim()).filter(n => n),
      training: formData.trainingPlan.split(',').map(t => t.trim()).filter(t => t),
      resources: formData.resources.split(',').map(r => r.trim()).filter(r => r)
    };

    // Store in localStorage
    localStorage.setItem('athleteData', JSON.stringify(athleteData));
    
    alert("✅ Profile created successfully!");
    navigate("/dashboard");
  };

  return (
    <div className="auth-container">
      <div className="auth-form">
        <h2>Complete Your Athlete Profile</h2>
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
            />
          </div>

          <div className="form-group">
            <input 
              type="text" 
              name="weight"
              placeholder="Weight (e.g., 58 kg)" 
              value={formData.weight} 
              onChange={handleChange} 
              required 
            />
          </div>

          <div className="form-group">
            <input 
              type="text" 
              name="sport"
              placeholder="Sport (e.g., Track & Field)" 
              value={formData.sport} 
              onChange={handleChange} 
              required 
            />
          </div>

          <div className="form-group">
            <textarea 
              name="tournaments"
              placeholder="Tournaments (comma separated)
Example: National Athletics 2025, State Championship 2024"
              value={formData.tournaments} 
              onChange={handleChange} 
              rows="3"
              required 
            />
          </div>

          <div className="form-group">
            <textarea 
              name="nutritionPlan"
              placeholder="Nutrition Plan (comma separated)
Example: High protein diet, 3L water daily, Vitamin supplements"
              value={formData.nutritionPlan} 
              onChange={handleChange} 
              rows="3"
              required 
            />
          </div>

          <div className="form-group">
            <textarea 
              name="trainingPlan"
              placeholder="Training Plan (comma separated)
Example: 2 hours strength training, Yoga sessions, Cardio daily"
              value={formData.trainingPlan} 
              onChange={handleChange} 
              rows="3"
              required 
            />
          </div>

          <div className="form-group">
            <textarea 
              name="resources"
              placeholder="Resources (comma separated)
Example: Scholarship Grant, Running Shoes, Resistance Bands"
              value={formData.resources} 
              onChange={handleChange} 
              rows="3"
              required 
            />
          </div>

          <button type="submit" className="auth-btn">Create Profile</button>
        </form>
      </div>
    </div>
  );
}