import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import SchemeCard from "../components/SchemeCard";
import "../App.css";

// Tab component implementation
const Tab = ({ tabs, activeTab, onTabChange }) => {
  return (
    <div className="tabs">
      {tabs.map((tab) => (
        <button
          key={tab}
          className={`tab ${activeTab === tab ? "active" : ""}`}
          onClick={() => onTabChange(tab)}
        >
          {tab.charAt(0).toUpperCase() + tab.slice(1)}
        </button>
      ))}
    </div>
  );
};

const scholarshipData = {
  central: [
    {
      title: "Khelo India Scheme",
      description: "Financial support and training for young athletes",
      eligibility: "Age 12-25, demonstrated sports potential",
      benefits: "₹5-10 lakhs per year, training facilities",
      link: "https://kheloindia.gov.in"
    },
    {
      title: "National Sports Development Fund",
      description: "Support for elite athletes in international competitions",
      eligibility: "National level athletes",
      benefits: "Training, equipment, competition expenses",
      link: "https://nsdf.india.gov.in"
    },
    {
      title: "Arjuna Award",
      description: "Prestigious award for outstanding achievements in sports",
      eligibility: "Consistent outstanding performance for 4 years",
      benefits: "Bronze statue, certificate, and ₹15 lakhs",
      link: "https://yas.nic.in/sports-awards"
    }
  ],
  state: [
    {
      title: "Maharashtra Sports Scholarship",
      description: "For talented athletes from Maharashtra",
      eligibility: "State level players, Maharashtra domicile",
      benefits: "₹2-5 lakhs annually",
      link: "#"
    },
    {
      title: "Karnataka Sports Talent Support",
      description: "Support for emerging athletes in Karnataka",
      eligibility: "Karnataka residents, district level achievements",
      benefits: "Monthly stipend, training support",
      link: "#"
    },
    {
      title: "Tamil Nadu Athlete Support Scheme",
      description: "Financial assistance for athletes from Tamil Nadu",
      eligibility: "State level representation, Tamil Nadu residents",
      benefits: "Up to ₹3 lakhs per year",
      link: "#"
    }
  ],
  private: [
    {
      title: "Reliance Foundation Youth Sports",
      description: "Identifying and nurturing young sports talent",
      eligibility: "Age 13-18, school level achievements",
      benefits: "Scholarship, training, mentorship",
      link: "https://rfyouthsports.com"
    },
    {
      title: "JSW Sports Scholarship",
      description: "Comprehensive support for elite athletes",
      eligibility: "National/international level athletes",
      benefits: "Full financial support, training facilities",
      link: "https://jswsports.in"
    },
    {
      title: "Olympic Gold Quest",
      description: "Support for athletes with Olympic potential",
      eligibility: "Proven track record at national/international level",
      benefits: "Financial support, coaching, equipment",
      link: "https://olympicgoldquest.in"
    }
  ]
};

const trainingData = {
  facilities: [
    {
      title: "Netaji Subhas National Institute of Sports",
      description: "Premier sports institute with world-class facilities",
      location: "Patiala, Punjab",
      sports: "Multiple disciplines",
      link: "https://nsnis.org"
    },
    {
      title: "Sports Authority of India Training Centers",
      description: "Network of training centers across India",
      location: "Multiple cities",
      sports: "All Olympic sports",
      link: "https://sportsauthorityofindia.nic.in"
    },
    {
      title: "Lakshmibai National College of Physical Education",
      description: "Top institution for sports education and training",
      location: "Thiruvananthapuram, Kerala",
      sports: "Multiple disciplines",
      link: "https://lncpe.gov.in"
    }
  ],
  programs: [
    {
      title: "Target Olympic Podium Scheme",
      description: "Personalized training for Olympic prospects",
      eligibility: "Elite athletes with Olympic potential",
      benefits: "World-class coaching, equipment, support",
      link: "https://tops.gov.in"
    },
    {
      title: "Junior Athlete Development Program",
      description: "Specialized training for young athletes",
      eligibility: "Age 14-21, state/national level",
      benefits: "Coaching, nutrition, academic support",
      link: "#"
    },
    {
      title: "National Coaching Scheme",
      description: "Advanced coaching for competitive athletes",
      eligibility: "National level athletes",
      benefits: "Expert coaching, sports science support",
      link: "#"
    }
  ]
};

const equipmentData = {
  grants: [
    {
      title: "Sports Equipment Grant Scheme",
      description: "Financial assistance for purchasing sports equipment",
      eligibility: "Registered athletes, sports organizations",
      benefits: "Up to ₹50,000 for equipment",
      link: "https://yas.nic.in/sports-equipment-grant-scheme"
    },
    {
      title: "Elite Athlete Equipment Support",
      description: "High-quality equipment for national level athletes",
      eligibility: "National team members",
      benefits: "Professional-grade equipment",
      link: "#"
    }
  ],
  providers: [
    {
      title: "National Sports Equipment Distribution",
      description: "Free equipment for promising athletes",
      eligibility: "National/state level athletes",
      benefits: "Quality sports equipment",
      link: "#"
    },
    {
      title: "Sports Equipment Library",
      description: "Borrow equipment for training and competitions",
      eligibility: "Registered athletes",
      benefits: "Access to various sports equipment",
      link: "#"
    }
  ]
};

const Resources = () => {
  const [activeCategory, setActiveCategory] = useState("Scholarships");
  const [activeTab, setActiveTab] = useState("central");
  const navigate = useNavigate();

  const handleBack = () => {
    navigate("/athlete-profile");
  };

  const renderContent = () => {
    switch (activeCategory) {
      case "Scholarships":
        return (
          <div className="category-content">
            <Tab 
              tabs={["central", "state", "private"]} 
              activeTab={activeTab} 
              onTabChange={setActiveTab} 
            />
            <div className="cards-container">
              {scholarshipData[activeTab]?.map((scheme, index) => (
                <SchemeCard key={index} {...scheme} />
              ))}
            </div>
          </div>
        );
      
      case "Training":
        return (
          <div className="category-content">
            <Tab 
              tabs={["facilities", "programs"]} 
              activeTab={activeTab} 
              onTabChange={setActiveTab} 
            />
            <div className="cards-container">
              {trainingData[activeTab]?.map((item, index) => (
                <SchemeCard key={index} {...item} />
              ))}
            </div>
          </div>
        );
      
      case "Equipment":
        return (
          <div className="category-content">
            <Tab 
              tabs={["grants", "providers"]} 
              activeTab={activeTab} 
              onTabChange={setActiveTab} 
            />
            <div className="cards-container">
              {equipmentData[activeTab]?.map((item, index) => (
                <SchemeCard key={index} {...item} />
              ))}
            </div>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="resources-container">
      <div className="resources-header">
        <button onClick={handleBack} className="back-button">
          ← Back to Profile
        </button>
        <h1>Athlete Resources</h1>
        <p>Discover opportunities to support your athletic journey</p>
      </div>

      <div className="categories">
        {["Scholarships", "Training", "Equipment"].map((category) => (
          <button
            key={category}
            className={`category-btn ${activeCategory === category ? "active" : ""}`}
            onClick={() => {
              setActiveCategory(category);
              setActiveTab(category === "Scholarships" ? "central" : 
                          category === "Training" ? "facilities" : "grants");
            }}
          >
            {category}
          </button>
        ))}
      </div>

      {renderContent()}
    </div>
  );
};

export default Resources;