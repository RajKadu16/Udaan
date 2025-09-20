import React, { useState, useEffect } from "react";
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend 
} from "recharts";
import { useNavigate } from "react-router-dom";
import "./AthleteProfile.css";

// API service function
const fetchTournaments = async (sport) => {
  try {
    // Replace with your actual API endpoint
    const API_KEY = 123; // Get from environment variables
    const response = await fetch(
      `https://api.sportradar.com/${sport}/tournaments?api_key=${API_KEY}`
    );
    
    if (!response.ok) {
      throw new Error("Failed to fetch tournaments");
    }
    
    const data = await response.json();
    return data.tournaments || [];
  } catch (error) {
    console.error("Error fetching tournaments:", error);
    return getMockTournaments(sport);
  }
};

// Mock data fallback (remove when using real API)
const getMockTournaments = (sport) => {
  const mockData = {
    cricket: [
      {
        id: 1,
        name: "ICC World Cup 2023",
        startDate: "2023-10-05",
        endDate: "2023-11-19",
        location: "India",
        status: "upcoming",
        type: "International",
        category: "Tournament"
      },
      {
        id: 2,
        name: "Indian Premier League 2023",
        startDate: "2023-03-31",
        endDate: "2023-05-28",
        location: "India",
        status: "completed",
        type: "Domestic",
        category: "League"
      },
      {
        id: 3,
        name: "Asia Cup 2023",
        startDate: "2023-08-30",
        endDate: "2023-09-17",
        location: "Pakistan & Sri Lanka",
        status: "ongoing",
        type: "International",
        category: "Tournament"
      }
    ],
    football: [
      {
        id: 1,
        name: "FIFA World Cup 2026",
        startDate: "2026-06-08",
        endDate: "2026-07-03",
        location: "USA, Canada, Mexico",
        status: "upcoming",
        type: "International",
        category: "Tournament"
      },
      {
        id: 2,
        name: "UEFA Champions League 2023-24",
        startDate: "2023-09-19",
        endDate: "2024-06-01",
        location: "Europe",
        status: "ongoing",
        type: "International",
        category: "League"
      }
    ],
    tennis: [
      {
        id: 1,
        name: "Wimbledon 2023",
        startDate: "2023-07-03",
        endDate: "2023-07-16",
        location: "London, UK",
        status: "completed",
        type: "International",
        category: "Grand Slam"
      },
      {
        id: 2,
        name: "US Open 2023",
        startDate: "2023-08-28",
        endDate: "2023-09-10",
        location: "New York, USA",
        status: "upcoming",
        type: "International",
        category: "Grand Slam"
      }
    ]
  };

  return mockData[sport.toLowerCase()] || [];
};

// Default coaches data
const getDefaultCoaches = () => [
  {
    _id: "1",
    name: "John Doe",
    sport: "Cricket",
    experience: 10,
    specialization: ["Batting", "Strategy"],
    coachingStyle: "Aggressive",
    successRate: 85,
    philosophy: "Train hard, play smart",
    certifications: ["Level 1 Coach", "Level 2 Coach"]
  },
  {
    _id: "2",
    name: "Jane Smith",
    sport: "Football",
    experience: 8,
    specialization: ["Defense", "Tactics"],
    coachingStyle: "Motivational",
    successRate: 90,
    philosophy: "Teamwork above all",
    certifications: ["UEFA B License", "Advanced Coaching"]
  },
  {
    _id: "3",
    name: "Michael Johnson",
    sport: "Tennis",
    experience: 12,
    specialization: ["Serve", "Footwork"],
    coachingStyle: "Discipline-focused",
    successRate: 88,
    philosophy: "Consistency is key",
    certifications: ["ITF Level 1", "ITF Level 2"]
  }
];

export default function AthleteProfile() {
  const [photo, setPhoto] = useState(null);
  const [activeTab, setActiveTab] = useState("Profile");
  const [athleteInfo, setAthleteInfo] = useState(null);
  const [realTimeTournaments, setRealTimeTournaments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [coaches, setCoaches] = useState([]);
  const [selectedCoach, setSelectedCoach] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const data = localStorage.getItem('athleteData');
    if (data) {
      setAthleteInfo(JSON.parse(data));
    } else {
      navigate("/athlete-form");
    }
  }, [navigate]);

  useEffect(() => {
    if (activeTab === "Tournaments" && athleteInfo?.sport) {
      fetchRealTimeTournaments();
    }
  }, [activeTab, athleteInfo]);

  useEffect(() => {
    if (activeTab === "Coaches") {
      fetchCoaches();
    }
  }, [activeTab]);

  const fetchRealTimeTournaments = async () => {
    setLoading(true);
    setError(null);
    try {
      const tournaments = await fetchTournaments(athleteInfo.sport);
      setRealTimeTournaments(tournaments);
    } catch (err) {
      setError("Failed to fetch tournament data. Please try again later.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchCoaches = async () => {
    try {
      const response = await fetch('/api/coaches', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      
      if (response.ok) {
        const coachesData = await response.json();
        setCoaches(coachesData.length > 0 ? coachesData : getDefaultCoaches());
      } else {
        setCoaches(getDefaultCoaches());
      }
    } catch (error) {
      console.error(error);
      setCoaches(getDefaultCoaches());
    }
  };

  const requestMentorship = async (coachId) => {
    try {
      const athleteData = JSON.parse(localStorage.getItem('athleteData'));
      
      const response = await fetch('/api/mentorship', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({
          athleteId: athleteData._id,
          coachId: coachId,
          message: `I would like to request mentorship with you.`
        })
      });
      
      if (response.ok) {
        alert('Mentorship request sent successfully!');
      } else {
        alert('Failed to send mentorship request');
      }
    } catch (error) {
      console.error('Error sending mentorship request:', error);
    }
  };

  const handlePhotoUpload = (e) => {
    if (e.target.files && e.target.files[0]) {
      setPhoto(URL.createObjectURL(e.target.files[0]));
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('athleteData');
    localStorage.removeItem('token');
    navigate("/");
  };

  const handleNutritionClick = () => {
    navigate("/diet-recommendation");
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'ongoing': return '#10b981';
      case 'upcoming': return '#3b82f6';
      case 'completed': return '#6b7280';
      default: return '#6b7280';
    }
  };

  if (!athleteInfo) {
    return <div>Loading...</div>;
  }

  // Chart data
  const tournamentsData = athleteInfo.tournaments.map(tournament => {
    const yearMatch = tournament.match(/(\d{4})/);
    return { name: tournament, year: yearMatch ? parseInt(yearMatch[1]) : new Date().getFullYear() };
  });

  const tournamentsPerYear = tournamentsData.reduce((acc, t) => {
    acc[t.year] = (acc[t.year] || 0) + 1;
    return acc;
  }, {});

  const barData = Object.keys(tournamentsPerYear).map((year) => ({
    year,
    tournaments: tournamentsPerYear[year],
  }));

  const nutritionData = [
    { name: "Protein", value: 40 },
    { name: "Carbs", value: 35 },
    { name: "Fats", value: 25 },
  ];
  const COLORS = ["#3b82f6", "#60a5fa", "#93c5fd"];

  const renderMainContent = () => {
    switch (activeTab) {
      case "Profile":
        return (
          <>
            <div className="card">
              <h4>Athlete Profile</h4>
              <p><strong>Name:</strong> {athleteInfo.name}</p>
              <p><strong>Age:</strong> {athleteInfo.age}</p>
              <p><strong>Weight:</strong> {athleteInfo.weight}</p>
              <p><strong>Sport:</strong> {athleteInfo.sport}</p>
              <p><strong>Tournaments Played:</strong> {athleteInfo.tournaments.length}</p>
              <p style={{ marginTop: "12px", color: "#555" }}>
                {athleteInfo.name} is a dedicated athlete with excellent performance in {athleteInfo.sport}. 
                Participated in several tournaments.
              </p>
              <h5 style={{ marginTop: "16px", color: "#3b82f6" }}>Recent Tournaments</h5>
              <ul>
                {athleteInfo.tournaments.slice(0, 3).map((t, idx) => (
                  <li key={idx}>🏆 {t}</li>
                ))}
              </ul>
            </div>

            <div className="card">
              <h4>Nutrition Distribution</h4>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={nutritionData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    fill="#8884d8"
                    label
                  >
                    {nutritionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="card">
              <h4>Tournaments per Year</h4>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={barData}>
                  <XAxis dataKey="year" />
                  <YAxis allowDecimals={false} />
                  <Tooltip />
                  <Bar dataKey="tournaments" fill="#3b82f6" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </>
        );

      case "Tournaments":
        return (
          <div className="card">
            <h4>Real-Time Tournaments for {athleteInfo.sport}</h4>
            {loading && <div className="loading">Loading tournaments...</div>}
            {error && <div className="error">{error}</div>}
            {!loading && !error && (
              <>
                <div className="tournament-filters">
                  <button className="filter-btn active">All</button>
                  <button className="filter-btn">Ongoing</button>
                  <button className="filter-btn">Upcoming</button>
                  <button className="filter-btn">Completed</button>
                </div>
                <div className="tournaments-grid">
                  {realTimeTournaments.map((tournament) => (
                    <div key={tournament.id} className="tournament-card">
                      <div className="tournament-header">
                        <h5>{tournament.name}</h5>
                        <span 
                          className="status-badge"
                          style={{ backgroundColor: getStatusColor(tournament.status) }}
                        >
                          {tournament.status}
                        </span>
                      </div>
                      <div className="tournament-details">
                        <p><strong>Type:</strong> {tournament.type}</p>
                        <p><strong>Category:</strong> {tournament.category}</p>
                        <p><strong>Location:</strong> {tournament.location}</p>
                        <p><strong>Dates:</strong> {formatDate(tournament.startDate)} - {formatDate(tournament.endDate)}</p>
                      </div>
                      <button className="register-btn">Register Interest</button>
                    </div>
                  ))}
                </div>
                {realTimeTournaments.length === 0 && (
                  <div className="no-tournaments">
                    <p>No tournaments found for {athleteInfo.sport}. Check back later!</p>
                  </div>
                )}
              </>
            )}
          </div>
        );

      case "Resources":
        return (
          <div className="card">
            <h4>Resources</h4>
            <ul>
              {athleteInfo.resources.map((r, idx) => (
                <li key={idx}>📦 {r}</li>
              ))}
            </ul>
          </div>
        );

      case "Nutrition":
        return (
          <div className="card">
            <h4>Nutrition & Training</h4>
            <div style={{ textAlign: 'center', padding: '2rem' }}>
              <h3>🍎 Get Personalized Diet Recommendations</h3>
              <p>Click the button below to get AI-powered diet recommendations based on your profile</p>
              <button 
                onClick={handleNutritionClick}
                style={{
                  background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
                  color: 'white',
                  border: 'none',
                  padding: '1rem 2rem',
                  borderRadius: '8px',
                  fontSize: '1.1rem',
                  cursor: 'pointer',
                  marginTop: '1rem'
                }}
              >
                🍽 Get Diet Recommendations
              </button>
            </div>
            <h5>Current Nutrition Plan:</h5>
            <ul>
              {athleteInfo.nutrition.map((n, idx) => (
                <li key={idx}>🥗 {n}</li>
              ))}
            </ul>
            <h5>Training Plan:</h5>
            <ul>
              {athleteInfo.training.map((t, idx) => (
                <li key={idx}>🏋️ {t}</li>
              ))}
            </ul>
          </div>
        );

      case "Coaches":
        return (
          <div className="card">
            <h4>Available Coaches</h4>
            <div className="coaches-grid">
              {coaches.map(coach => (
                <div key={coach._id} className="coach-card">
                  <div className="coach-card-header">
                    <h5>{coach.name}</h5>
                    <span className="sport-badge">{coach.sport}</span>
                  </div>
                  <div className="coach-details">
                    <p><strong>Experience:</strong> {coach.experience} years</p>
                    <p><strong>Specialization:</strong> {coach.specialization.join(', ')}</p>
                    <p><strong>Coaching Style:</strong> {coach.coachingStyle}</p>
                    <p><strong>Success Rate:</strong> {coach.successRate}%</p>
                  </div>
                  <div className="coach-actions">
                    <button 
                      className="btn-primary"
                      onClick={() => requestMentorship(coach._id)}
                    >
                      Request Mentorship
                    </button>
                    <button 
                      className="btn-secondary"
                      onClick={() => setSelectedCoach(coach)}
                    >
                      View Profile
                    </button>
                  </div>
                </div>
              ))}
            </div>
            {selectedCoach && (
              <div className="coach-modal">
                <div className="modal-content">
                  <h3>{selectedCoach.name}'s Profile</h3>
                  <p><strong>Sport:</strong> {selectedCoach.sport}</p>
                  <p><strong>Experience:</strong> {selectedCoach.experience} years</p>
                  <p><strong>Specializations:</strong> {selectedCoach.specialization.join(', ')}</p>
                  <p><strong>Coaching Philosophy:</strong> {selectedCoach.philosophy}</p>
                  <p><strong>Certifications:</strong> {selectedCoach.certifications.join(', ')}</p>
                  <button 
                    className="btn-close"
                    onClick={() => setSelectedCoach(null)}
                  >
                    Close
                  </button>
                </div>
              </div>
            )}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="profile-container">
      <div className="top-navbar">
        <div className="navbar-logo"><span>Udaan</span></div>
        <div className="navbar-links">
          {["Profile", "Tournaments", "Resources", "Nutrition", "Coaches"].map((tab) => (
            <button
              key={tab}
              className={`nav-btn ${activeTab === tab ? "active" : ""}`}
              onClick={() => {
                if (tab === "Resources") navigate("/resources");
                else setActiveTab(tab);
              }}
            >
              {tab}
            </button>
          ))}
          <button className="nav-btn logout-btn" onClick={handleLogout}>Logout</button>
        </div>
      </div>

      <div className="dashboard">
        <div className="sidebar-card">
          <label htmlFor="photoInput" className="photo-label">
            {photo ? (
              <img src={photo} alt="Athlete" className="avatar" />
            ) : (
              <div className="avatar upload">Upload Photo</div>
            )}
          </label>
          <input
            id="photoInput"
            type="file"
            accept="image/*"
            onChange={handlePhotoUpload}
            className="hidden-input"
          />
          <h3 className="athlete-name">{athleteInfo.name}</h3>
          <p className="athlete-info">Age: {athleteInfo.age}</p>
          <p className="athlete-info">Weight: {athleteInfo.weight}</p>
          <p className="athlete-info">Sport: {athleteInfo.sport}</p>
        </div>

        <div className="main-section">{renderMainContent()}</div>
      </div>
    </div>
  );
}
