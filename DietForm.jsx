import React, { useState } from "react";
import "./DietForm.css";

export default function DietForm() {
  const [formData, setFormData] = useState({
    age: "",
    gender: "",
    height: "",
    weight: "",
    activity: "",
    goal: "",
    preference: "",
  });

  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResults(null);
    setError(null);

    try {
      // Validate inputs
      if (!formData.age || !formData.height || !formData.weight) {
        throw new Error("Please fill in all required fields");
      }

      // Convert numbers explicitly before sending to backend
      const payload = {
        age: parseInt(formData.age),
        gender: formData.gender,
        height: parseFloat(formData.height),
        weight: parseFloat(formData.weight),
        activity: formData.activity,
        goal: formData.goal,
        preference: formData.preference,
      };

      // Validate numeric values
      if (isNaN(payload.age) || isNaN(payload.height) || isNaN(payload.weight)) {
        throw new Error("Please enter valid numeric values for age, height, and weight");
      }

      const response = await fetch("http://localhost:5000/recommend", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(payload),
      });

      // Handle non-JSON responses (like connection errors)
      if (!response.ok) {
        let errorMessage = `Server error: ${response.status}`;
        try {
          const errorData = await response.json();
          errorMessage = errorData.error || errorData.message || errorMessage;
        } catch (parseError) {
          // If response is not JSON, use status text
          errorMessage = response.statusText || errorMessage;
        }
        throw new Error(errorMessage);
      }

      const data = await response.json();

      const transformedResults = {
        calories: data.Calories || data.calories,
        protein: data["Protein (g)"] || data.protein,
        carbs: data["Carbs (g)"] || data.carbs,
        fat: data["Fat (g)"] || data.fat,
        breakfast: data["Breakfast Suggestion"] || data.breakfast,
        lunch: data["Lunch Suggestion"] || data.lunch,
        dinner: data["Dinner Suggestion"] || data.dinner,
        snack: data["Snack Suggestion"] || data.snack,
      };

      setResults(transformedResults);

      // Scroll to results
      setTimeout(() => {
        const resultsElement = document.getElementById("results");
        if (resultsElement) {
          resultsElement.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    } catch (err) {
      setError(err.message);
      console.error("API Error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="header">
        <h1>🍎 Diet Recommendation System</h1>
        <p>Get personalized nutrition and meal recommendations based on your profile</p>
      </div>

      <div className="form-container">
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="age">👤 Age</label>
              <input
                type="number"
                id="age"
                name="age"
                value={formData.age}
                onChange={handleChange}
                required
                min="1"
                max="120"
                placeholder="Enter your age"
              />
            </div>

            <div className="form-group">
              <label htmlFor="gender">⚥ Gender</label>
              <select
                id="gender"
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                required
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Transgender">Transgender</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="height">📏 Height (cm)</label>
              <input
                type="number"
                id="height"
                name="height"
                value={formData.height}
                onChange={handleChange}
                required
                min="50"
                max="300"
                step="0.1"
                placeholder="Enter height in cm"
              />
            </div>

            <div className="form-group">
              <label htmlFor="weight">⚖ Weight (kg)</label>
              <input
                type="number"
                id="weight"
                name="weight"
                value={formData.weight}
                onChange={handleChange}
                required
                min="20"
                max="500"
                step="0.1"
                placeholder="Enter weight in kg"
              />
            </div>

            <div className="form-group">
              <label htmlFor="activity">🏃 Activity Level</label>
              <select
                id="activity"
                name="activity"
                value={formData.activity}
                onChange={handleChange}
                required
              >
                <option value="">Select Activity Level</option>
                <option value="Sedentary">Sedentary (little or no exercise)</option>
                <option value="Lightly Active">Lightly Active (light exercise 1-3 days/week)</option>
                <option value="Moderately Active">Moderately Active (moderate exercise 3-5 days/week)</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="goal">🎯 Fitness Goal</label>
              <select
                id="goal"
                name="goal"
                value={formData.goal}
                onChange={handleChange}
                required
              >
                <option value="">Select Fitness Goal</option>
                <option value="Weight Loss">Weight Loss</option>
                <option value="Muscle Gain">Muscle Gain</option>
                <option value="Maintenance">Maintenance</option>
              </select>
            </div>

            <div className="form-group full-width">
              <label htmlFor="preference">🥗 Dietary Preference</label>
              <select
                id="preference"
                name="preference"
                value={formData.preference}
                onChange={handleChange}
                required
              >
                <option value="">Select Dietary Preference</option>
                <option value="Vegetarian">Vegetarian</option>
                <option value="Vegan">Vegan</option>
                <option value="Non-Vegetarian">Non-Vegetarian</option>
              </select>
            </div>
          </div>

          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? "⏳ Processing..." : "✨ Get My Diet Recommendation"}
          </button>
        </form>

        {error && (
          <div className="error-message">
            <p>❌ {error}</p>
            <p>
              Make sure your Flask backend is running on port 5000 with <code>python app.py</code>
            </p>
            <p>Check the browser console for more details.</p>
          </div>
        )}

        {loading && (
          <div className="loading">
            <div className="spinner"></div>
            <p>Analyzing your profile and generating recommendations...</p>
          </div>
        )}

        {results && (
          <div className="results" id="results">
            <h2>🎉 Your Personalized Diet Plan</h2>
            <p className="api-source">Powered by AI Recommendations</p>

            <div className="nutrition-grid">
              <div className="nutrition-card calorie-card">
                <h3>Daily Calories</h3>
                <div className="value">{results.calories}</div>
                <small>kcal</small>
              </div>
              <div className="nutrition-card protein-card">
                <h3>Protein</h3>
                <div className="value">{results.protein}g</div>
              </div>
              <div className="nutrition-card carbs-card">
                <h3>Carbohydrates</h3>
                <div className="value">{results.carbs}g</div>
              </div>
              <div className="nutrition-card fat-card">
                <h3>Fat</h3>
                <div className="value">{results.fat}g</div>
              </div>
            </div>

            <div className="meals-section">
              <h3>🍽 Recommended Meals</h3>
              {["breakfast", "lunch", "dinner", "snack"].map((meal) => (
                <div className="meal-item" key={meal}>
                  <span className="meal-icon">🍴</span>
                  <div className="meal-content">
                    <span className="meal-label">
                      {meal.charAt(0).toUpperCase() + meal.slice(1)}:
                    </span>
                    <span className="meal-value">{results[meal]}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="tips-section">
              <h3>💡 Nutrition Tips</h3>
              <ul>
                <li>Stay hydrated by drinking at least 8 glasses of water daily</li>
                <li>Include a variety of colorful fruits and vegetables in your diet</li>
                <li>Choose whole grains over refined carbohydrates</li>
                <li>Limit processed foods and added sugars</li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}