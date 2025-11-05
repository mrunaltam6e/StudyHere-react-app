import React from 'react';

function StudySpaceCard(props) {
  const { space } = props;
  
  const cardStyle = {
    border: '1px solid #ccc',
    padding: '10px',
    margin: '10px 0',
    borderRadius: '5px'
  };

  const openStatus = space.openNow ? "✅ Open Now" : "❌ Closed";

  return (
    <div style={cardStyle}>
      <h3>{space.name}</h3>
      <p><strong>Location:</strong> {space.location}</p>
      <p><strong>Noise Level:</strong> {space.noise}</p>
      <p><strong>Capacity:</strong> {space.capacity} people</p>
      <p><strong>Status:</strong> {openStatus}</p>
    </div>
  );
}

export default StudySpaceCard;