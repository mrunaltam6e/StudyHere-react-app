import React from 'react';
import StudySpaceCard from './StudySpaceCard'; 

function StudySpaceList({ spaces }) {
  return (
    <div className="study-space-list">
      
      {spaces.map(space => (
        <StudySpaceCard 
          key={space.id} 
          space={space} 
        />
      ))}
    </div>
  );
}

export default StudySpaceList;