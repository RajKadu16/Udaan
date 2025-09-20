import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Auth.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userType, setUserType] = useState("athlete");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      if (!email || !password) {
        alert("Please enter email and password");
        setIsLoading(false);
        return;
      }

      const res = await axios.post("http://localhost:5000/login", { 
        email, 
        password,
        userType
      }, {
        timeout: 5000
      });
      
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("userType", userType);
      localStorage.setItem("userEmail", email);
      alert("✅ Login successful!");
      
      if (userType === "athlete") {
        navigate("/athlete-form");
      } else if (userType === "mentor" || userType === "coach") {
        navigate("/coach-form");
      } else if (userType === "sponsor") {
        navigate("/coach-form");
      }
    } catch (err) {
      if (err.code === "ECONNABORTED" || err.message === "Network Error") {
        localStorage.setItem("token", "demo-token-" + Math.random());
        localStorage.setItem("userType", userType);
        localStorage.setItem("userEmail", email);
        alert("✅ Demo login successful! (Backend not connected)");
        
        if (userType === "athlete") {
          navigate("/athlete-form");
        } else if (userType === "mentor" || userType === "coach") {
          navigate("/coach-form");
        } else if (userType === "sponsor") {
          navigate("/coach-form");
        }
      } else {
        alert(err.response?.data?.message || "Login failed. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleDemoLogin = (type) => {
    localStorage.setItem("token", "demo-token-" + Math.random());
    localStorage.setItem("userType", type);
    localStorage.setItem("userEmail", "demo@example.com");
    alert(`✅ ${type} demo login successful!`);
    
    if (type === "athlete") {
      navigate("/athlete-form");
    } else if (type === "mentor" || type === "coach") {
      navigate("/coach-form");
    } else if (type === "sponsor") {
      navigate("/coach-form");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-form">
        <h2>Login to Udaan</h2>
        
        <div className="demo-buttons">
          <h4>Quick Demo:</h4>
          <div className="demo-btn-group">
            <button 
              type="button" 
              className="demo-btn athlete"
              onClick={() => handleDemoLogin("athlete")}
            >
              Demo as Athlete
            </button>
            <button 
              type="button" 
              className="demo-btn mentor"
              onClick={() => handleDemoLogin("mentor")}
            >
              Demo as Mentor
            </button>
            <button 
              type="button" 
              className="demo-btn sponsor"
              onClick={() => handleDemoLogin("sponsor")}
            >
              Demo as Sponsor
            </button>
          </div>
        </div>

        <div className="divider">
          <span>OR</span>
        </div>

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>I am a:</label>
            <select 
              value={userType} 
              onChange={(e) => setUserType(e.target.value)}
              required
              className="user-type-select"
            >
              <option value="athlete">Athlete</option>
              <option value="mentor">Mentor</option>
              <option value="coach">Coach</option>
              <option value="sponsor">Sponsor</option>
            </select>
          </div>
          
          <div className="form-group">
            <input 
              type="email" 
              placeholder="Email address" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required 
              disabled={isLoading}
            />
          </div>
          
          <div className="form-group">
            <input 
              type="password" 
              placeholder="Password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required 
              disabled={isLoading}
            />
          </div>
          
          <button 
            type="submit" 
            className="auth-btn"
            disabled={isLoading}
          >
            {isLoading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="auth-link">
          Don't have an account?{" "}
          <span onClick={() => navigate("/register")}>Register here</span>
        </p>

        <div className="demo-note">
          <p>💡 <strong>Note:</strong> For demo purposes, you can use the quick demo buttons above.</p>
          <p>The actual backend connection is configured for localhost:5000</p>
        </div>
      </div>
    </div>
  );
}