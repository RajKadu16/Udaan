import React from "react";
import { useNavigate } from "react-router-dom";
import Chatbot from "../components/Chatbot";
import "../UdaanHome.css";

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="homepage">
      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar-logo">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            alt="logo"
            className="logo-img"
          />
          <span>Udaan</span>
        </div>
        <div className="navbar-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <button className="login-btn" onClick={() => navigate("/login")}>
            Login
          </button>
          <button className="register-btn" onClick={() => navigate("/register")}>
            Register
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="hero">
        <h1>One Nation, One Athlete Platform– Udaan</h1>
        <p>
          Empowering every athlete across India with AI-driven resources,
          inclusive opportunities, and comprehensive support for sporting
          excellence.
        </p>
        <div className="hero-buttons">
          <button className="primary-btn" onClick={() => navigate("/register")}>
            Join as Athlete/Coach
          </button>
          
        </div>
      </header>

      {/* Challenge & Solution */}
      <section className="challenge-solution">
        <div className="challenge">
          <h2>The Challenge</h2>
          <ul>
            <li>⚠️ Limited access to quality training and resources in rural areas</li>
            <li>⚠️ Lack of inclusive opportunities for women and differently-abled athletes</li>
            <li>⚠️ Inefficient resource allocation and mentorship matching</li>
          </ul>
        </div>
        <div className="solution">
          <h2>Our Solution</h2>
          <ul>
            <li>✅ AI-powered resource allocation and personalized training plans</li>
            <li>✅ Inclusive platform with accessibility features and multilingual support</li>
            <li>✅ Smart mentor-athlete matching and comprehensive support ecosystem</li>
          </ul>
        </div>
      </section>

      {/* Platform Features */}
      <section className="features">
        <h2>Platform Features</h2>
        <div className="features-grid">
          <div className="feature-card">
            <img
              src="https://c8.alamy.com/comp/M314PK/artificial-intelligence-logo-artificial-intelligence-and-machine-learning-M314PK.jpg"
              alt="Training"
            />
            <h3>AI-Powered Training</h3>
            <p>Personalized training plans tailored to every athlete's needs.</p>
          </div>

          <div className="feature-card">
            <img
              src="https://cdn-icons-png.flaticon.com/512/1828/1828919.png"
              alt="Mentorship"
            />
            <h3>Smart Mentorship</h3>
            <p>Connects athletes with experienced mentors for guidance and growth.</p>
          </div>

          <div className="feature-card">
            <img
              src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
              alt="Community"
            />
            <h3>Inclusive Community</h3>
            <p>Safe and inclusive space for women and differently-abled athletes.</p>
          </div>

          <div className="feature-card">
            <img
              src="https://cdn-icons-png.flaticon.com/512/3447/3447696.png"
              alt="Resources"
            />
            <h3>Resource Access</h3>
            <p>Scholarships, equipment, and financial aid to support your journey.</p>
          </div>
        </div>
      </section>
      
      {/* Add Chatbot component at the end */}
      <Chatbot />
    </div>
  );
}