import React from "react";

const SchemeCard = ({ title, description, eligibility, benefits, link, location, sports }) => {
  return (
    <div className="scheme-card">
      <h3>{title}</h3>
      <p className="description">{description}</p>
      
      {eligibility && (
        <p className="detail">
          <strong>Eligibility:</strong> {eligibility}
        </p>
      )}
      
      {benefits && (
        <p className="detail">
          <strong>Benefits:</strong> {benefits}
        </p>
      )}
      
      {location && (
        <p className="detail">
          <strong>Location:</strong> {location}
        </p>
      )}
      
      {sports && (
        <p className="detail">
          <strong>Sports:</strong> {sports}
        </p>
      )}
      
      {link && (
        <a href={link} target="_blank" rel="noopener noreferrer" className="link">
          Learn More →
        </a>
      )}
    </div>
  );
};

export default SchemeCard;