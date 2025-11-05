import React, { useState } from 'react';
import './App.css';
import StudySpaceList from './components/StudySpaceList'; 
import FilterSidebar from './components/FilterSidebar';

// Example of updated data structure
const initialStudySpaces = [
  { id: 1, name: "Room 201", location: "Library 2nd floor", roomNumber: 201, noise: "Quiet", capacity: 15, openNow: true },
  { id: 2, name: "Room 205", location: "Library 2nd floor", roomNumber: 205, noise: "Quiet", capacity: 8, openNow: true },
  { id: 3, name: "The Buzz", location: "Cumnock Hall marketplace", roomNumber: null, noise: "Loud", capacity: 80, openNow: true },
  { id: 4, name: "UC-215", location: "University crossing", roomNumber: 215, noise: "Moderate", capacity: 10, openNow: false },
  { id: 5, name: "UC-201", location: "University crossing", roomNumber: 201, noise: "Quiet", capacity: 8, openNow: true },
  { id: 6, name: "Quiet Cube A", location: "Library 2nd floor", roomNumber: null, noise: "Moderate", capacity: 25, openNow: true },
  { id: 7, name: "Cumnock Cafe Corner", location: "Cumnock Hall marketplace", roomNumber: null, noise: "Moderate", capacity: 18, openNow: false },
];
// NOTE: Make sure your StudySpaceCard component can handle 'roomNumber' being null (e.g., if you display the room number).

function App() 
{
  const [filters, setFilters] = useState({
    noise: 'All', // 'All', 'Quiet', 'Moderate', 'Loud'
    capacity: 'All', // 'All', '6-20', '>20'
    status: 'All', // 'All', 'Open', 'Closed'
    location: 'All' // Specific location (e.g., 'Library 2nd floor')
  });
  const handleFilterChange = (filterName, value) => {
      setFilters(prevFilters => ({
          ...prevFilters,
          [filterName]: value
      }));
  }
  // *** NEW: Multi-Criteria Filtering Logic ***
  const spacesToDisplay = initialStudySpaces.filter(space => {
    let passesFilter = true; // Assume it passes until proven otherwise
    // --- 1. Noise Filter Check ---
    if (filters.noise !== 'All') {
      if (space.noise !== filters.noise) {
        passesFilter = false;
      }
    }
    // --- 2. Capacity Filter Check ---
    if (filters.capacity !== 'All' && passesFilter) {
      const capacity = space.capacity;
      if (filters.capacity === '6-20') {
        if (capacity < 6 || capacity > 20) {
          passesFilter = false;
        }
      } else if (filters.capacity === '>20') {
        if (capacity <= 20) {
          passesFilter = false;
        }
      }
    }
    // --- 3. Status Filter Check ---
    if (filters.status !== 'All' && passesFilter) {
      const isOpen = space.openNow; // true or false
      if (filters.status === 'Open') {
        if (!isOpen) { // If filter is 'Open', but space is not open
          passesFilter = false;
        }
      } else if (filters.status === 'Closed') {
        if (isOpen) { // If filter is 'Closed', but space is open
          passesFilter = false;
        }
      }
    }
    // --- 4. Location Filter Check ---
    if (filters.location !== 'All' && passesFilter) {
      if (space.location !== filters.location) {
        passesFilter = false;
      }
    }
    return passesFilter;
  });

  return (
    <div className="App">
      <header>
        <h1>StudyHere: Find Your Focus</h1>
      </header>
      
      <div className="app-container">
          {/* 1. The Filter Sidebar Column */}
          <div className="filter-sidebar">
            <FilterSidebar filters={filters} onFilterChange={handleFilterChange}/>
          </div>

          {/* 2. The Main Content Column (Study Spaces List) */}
          <div className="main-content">
              
              <h2 style={{ fontSize: '2em', textAlign: 'left' }}>
                  Available Study Spaces: ({spacesToDisplay.length})
              </h2> 

              <StudySpaceList spaces={spacesToDisplay} />
          </div>
      </div>
    </div>
  );
}

export default App;