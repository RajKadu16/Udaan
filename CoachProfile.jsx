import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./CoachProfile.css";

export default function CoachProfile() {
  const [photo, setPhoto] = useState(null);
  const [activeTab, setActiveTab] = useState("Profile");
  const [coachInfo, setCoachInfo] = useState(null);
  const [athletes, setAthletes] = useState([]);
  const [selectedAthlete, setSelectedAthlete] = useState(null);
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const navigate = useNavigate();

  // Mock athletes data (replace with API call)
  const mockAthletes = [
    {
      _id: "1",
      name: "Sarah Johnson",
      sport: "Tennis",
      age: 22,
      achievements: ["State Champion 2022", "Regional Finalist 2023"]
    },
    {
      _id: "2",
      name: "Michael Chen",
      sport: "Basketball",
      age: 19,
      achievements: ["MVP College Tournament", "All-Star Team 2023"]
    },
    {
      _id: "3",
      name: "Emma Rodriguez",
      sport: "Soccer",
      age: 21,
      achievements: ["National Team U20", "Top Scorer League 2023"]
    }
  ];

  // Mock messages data (replace with API call)
  const mockMessages = {
    "1": [
      { id: 1, sender: "athlete", text: "Hi Coach, when can we schedule our next session?", time: "10:30 AM" },
      { id: 2, sender: "coach", text: "How about Thursday at 4 PM?", time: "10:35 AM" },
      { id: 3, sender: "athlete", text: "That works for me. See you then!", time: "10:40 AM" }
    ],
    "2": [
      { id: 1, sender: "coach", text: "Great practice today Michael!", time: "Yesterday" },
      { id: 2, sender: "athlete", text: "Thanks Coach! I'm working on my shooting form.", time: "Yesterday" }
    ],
    "3": [
      { id: 1, sender: "athlete", text: "Coach, I need advice on improving my stamina.", time: "2 days ago" }
    ]
  };

  useEffect(() => {
    const data = localStorage.getItem('coachData');
    if (data) {
      setCoachInfo(JSON.parse(data));
    } else {
      navigate("/coach-form");
    }
  }, [navigate]);

  useEffect(() => {
    if (activeTab === "Athletes") {
      // Fetch athletes from API (using mock data for now)
      setAthletes(mockAthletes);
    }
  }, [activeTab]);

  const handlePhotoUpload = (e) => {
    if (e.target.files && e.target.files[0]) {
      setPhoto(URL.createObjectURL(e.target.files[0]));
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userType');
    localStorage.removeItem('coachData');
    navigate("/");
  };

  const openChat = (athlete) => {
    setSelectedAthlete(athlete);
    setMessages(mockMessages[athlete._id] || []);
    setChatOpen(true);
  };

  const sendMessage = () => {
    if (newMessage.trim() === "") return;
    
    const newMsg = {
      id: messages.length + 1,
      sender: "coach",
      text: newMessage,
      time: "Just now"
    };
    
    setMessages([...messages, newMsg]);
    setNewMessage("");
    
    // Here you would typically send the message to your backend API
  };

  if (!coachInfo) {
    return <div className="coach-loading">Loading coach profile...</div>;
  }

  const renderMainContent = () => {
    switch (activeTab) {
      case "Profile":
        return (
          <>
            <div className="coach-card">
              <h4>Coach Profile</h4>
              <div className="coach-stats-grid">
                <div className="coach-stat-item">
                  <div className="coach-stat-number">{coachInfo.experience}</div>
                  <div className="coach-stat-label">Years Experience</div>
                </div>
                <div className="coach-stat-item">
                  <div className="coach-stat-number">{coachInfo.athletesTrained}</div>
                  <div className="coach-stat-label">Athletes Trained</div>
                </div>
                <div className="coach-stat-item">
                  <div className="coach-stat-number">{coachInfo.successRate}</div>
                  <div className="coach-stat-label">Success Rate</div>
                </div>
                <div className="coach-stat-item">
                  <div className="coach-stat-number">{coachInfo.specialization.length}</div>
                  <div className="coach-stat-label">Specializations</div>
                </div>
              </div>
              
              <p><strong>Name:</strong> {coachInfo.name}</p>
              <p><strong>Age:</strong> {coachInfo.age} years</p>
              <p><strong>Coaching Style:</strong> {coachInfo.coachingStyle}</p>
              <p><strong>Contact:</strong> {coachInfo.contactInfo}</p>
              
              <p className="coach-description">
                {coachInfo.philosophy}
              </p>
            </div>

            <div className="coach-card">
              <h4>Certifications & Qualifications</h4>
              <ul>
                {coachInfo.certifications.map((cert, idx) => (
                  <li key={idx}>📜 {cert}</li>
                ))}
              </ul>
            </div>

            <div className="coach-card">
              <h4>Sports Specializations</h4>
              <ul>
                {coachInfo.specialization.map((sport, idx) => (
                  <li key={idx}>⚡ {sport}</li>
                ))}
              </ul>
            </div>
          </>
        );

      case "Awards":
        return (
          <div className="coach-card">
            <h4>🏆 Achievements & Awards</h4>
            <ul>
              {coachInfo.achievements.map((award, idx) => (
                <li key={idx} style={{ padding: '1rem', margin: '0.5rem 0', background: 'linear-gradient(135deg, #f0fdf4, #dcfce7)', borderRadius: '8px', borderLeft: '4px solid #16a34a' }}>
                  {award}
                </li>
              ))}
            </ul>
          </div>
        );

      case "Methodology":
        return (
          <div className="coach-card">
            <h4>🎯 Coaching Methodology</h4>
            <div style={{ padding: '1.5rem', background: 'linear-gradient(135deg, #f0fdf4, #dcfce7)', borderRadius: '12px', border: '2px solid #bbf7d0' }}>
              <h5 style={{ margin: '0 0 1rem 0', color: '#15803d' }}>Training Approach</h5>
              <p style={{ margin: '0.5rem 0', color: '#475569', lineHeight: '1.6' }}>
                <strong>Coaching Style:</strong> {coachInfo.coachingStyle}<br/>
                <strong>Experience:</strong> {coachInfo.experience} years<br/>
                <strong>Success Rate:</strong> {coachInfo.successRate}
              </p>
              
              <h5 style={{ margin: '1.5rem 0 1rem 0', color: '#15803d' }}>Philosophy</h5>
              <p style={{ margin: '0.5rem 0', color: '#475569', fontStyle: 'italic', lineHeight: '1.6' }}>
                "{coachInfo.philosophy}"
              </p>
            </div>
          </div>
        );

      case "Athletes":
        return (
          <div className="coach-card">
            <h4>👥 Athlete Management</h4>
            <p>Total Athletes Trained: <strong>{coachInfo.athletesTrained}</strong></p>
            
            <div className="athletes-grid">
              {athletes.map(athlete => (
                <div key={athlete._id} className="athlete-card">
                  <div className="athlete-card-header">
                    <h5>{athlete.name}</h5>
                    <span className="sport-badge">{athlete.sport}</span>
                  </div>
                  <div className="athlete-details">
                    <p><strong>Age:</strong> {athlete.age}</p>
                    <p><strong>Achievements:</strong></p>
                    <ul>
                      {athlete.achievements.map((achievement, idx) => (
                        <li key={idx}>🏅 {achievement}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="athlete-actions">
                    <button 
                      className="coach-btn-primary"
                      onClick={() => openChat(athlete)}
                    >
                      💬 Message
                    </button>
                    <button className="coach-btn-secondary">
                      View Profile
                    </button>
                  </div>
                </div>
              ))}
            </div>
            
            <div style={{ background: 'linear-gradient(135deg, #f0fdf4, #dcfce7)', padding: '1.5rem', borderRadius: '12px', marginTop: '1rem' }}>
              <strong>🏆 Track Record:</strong> 
              <p style={{ margin: '0.5rem 0', color: '#475569' }}>
                • {coachInfo.athletesTrained} athletes trained successfully<br/>
                • {coachInfo.successRate} overall success rate<br/>
                • Multiple championship winners<br/>
                • Professional and amateur athletes
              </p>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="coach-profile-container">
      <div className="coach-top-navbar">
        <div className="coach-navbar-logo">
          <span>Udaan Coach</span>
        </div>
        <div className="coach-navbar-links">
          {["Profile", "Awards", "Methodology", "Athletes"].map((tab) => (
            <button
              key={tab}
              className={`coach-nav-btn ${activeTab === tab ? "active" : ""}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
          <button className="coach-nav-btn logout" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>

      <div className="coach-dashboard">
        <div className="coach-sidebar-card">
          <label htmlFor="photoInput" className="coach-photo-label">
            {photo ? (
              <img src={photo} alt="Coach" className="coach-avatar" />
            ) : (
              <div className="coach-avatar upload">📸 Upload Photo</div>
            )}
          </label>
          <input
            id="photoInput"
            type="file"
            accept="image/*"
            onChange={handlePhotoUpload}
            className="coach-hidden-input"
          />
          <h3 className="coach-name">{coachInfo.name}</h3>
          <p className="coach-info"><strong>Age:</strong> {coachInfo.age}</p>
          <p className="coach-info"><strong>Experience:</strong> {coachInfo.experience} years</p>
          <p className="coach-info"><strong>Athletes:</strong> {coachInfo.athletesTrained}</p>
          <p className="coach-info"><strong>Success Rate:</strong> {coachInfo.successRate}</p>
          <p className="coach-info"><strong>Style:</strong> {coachInfo.coachingStyle}</p>
          
          <div style={{ marginTop: '1.5rem', padding: '1rem', background: 'linear-gradient(135deg, #f0fdf4, #dcfce7)', borderRadius: '10px', border: '2px solid #bbf7d0' }}>
            <p style={{ margin: '0', fontSize: '0.9rem', color: '#15803d', fontWeight: '600' }}>
              🎯 Professional Coach
            </p>
          </div>
        </div>

        <div className="coach-main-section">{renderMainContent()}</div>
      </div>

      {/* Chat Modal */}
      {chatOpen && selectedAthlete && (
        <div className="chat-modal">
          <div className="chat-modal-content">
            <div className="chat-header">
              <h3>Chat with {selectedAthlete.name}</h3>
              <button onClick={() => setChatOpen(false)}>✕</button>
            </div>
            <div className="chat-messages">
              {messages.map(message => (
                <div key={message.id} className={`message ${message.sender === 'coach' ? 'coach-message' : 'athlete-message'}`}>
                  <p>{message.text}</p>
                  <span className="message-time">{message.time}</span>
                </div>
              ))}
            </div>
            <div className="chat-input">
              <input
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Type a message..."
                onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
              />
              <button onClick={sendMessage}>Send</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

