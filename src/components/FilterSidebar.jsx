import React from 'react';

function FilterSidebar({ filters, onFilterChange }) {
  // Define options for all filters
  const noiseOptions = ['All', 'Quiet', 'Moderate', 'Loud'];
  const capacityOptions = ['All', '6-20', '>20']; 
  const statusOptions = ['All', 'Open', 'Closed'];
  const locationOptions = ['All', 'Library 2nd floor', 'University crossing', 'Cumnock Hall marketplace'];

  // Universal handler for radio button groups
  const createRadioHandler = (filterName) => (event) => {
    onFilterChange(filterName, event.target.value);
  };
  
  // Handlers for each group
  const handleNoiseChange = createRadioHandler('noise');
  const handleCapacityChange = createRadioHandler('capacity');
  const handleStatusChange = createRadioHandler('status');
  const handleLocationChange = createRadioHandler('location');

  // Simple style for the labels (since we haven't touched the CSS for inputs)
  const labelStyle = { marginLeft: '5px' };

  // Helper function to render a single filter group
  const renderFilterGroup = (title, options, filterName, handler) => (
    <div className="filter-group" style={{ marginBottom: '15px' }}>
      <h4>{title}</h4>
      {options.map(option => (
        <div key={option} className="filter-option">
          <input
            type="radio"
            id={`${filterName}-${option.replace(/\s/g, '-')}`}
            name={filterName}
            value={option}
            checked={filters[filterName] === option}
            onChange={handler}
          />
          <label htmlFor={`${filterName}-${option.replace(/\s/g, '-')}`} style={labelStyle}>{option}</label>
        </div>
      ))}
    </div>
  );

  return (
    <div className="filter-controls">
      <h3>Filter</h3>
      
      {/* 1. NOISE LEVEL FILTER */}
      {renderFilterGroup("Noise Level", noiseOptions, 'noise', handleNoiseChange)}
      <hr style={{ margin: '15px 0' }} />
      
      {/* 2. CAPACITY FILTER */}
      {renderFilterGroup("Capacity", capacityOptions, 'capacity', handleCapacityChange)}
      <hr style={{ margin: '15px 0' }} />
      
      {/* 3. STATUS FILTER */}
      {renderFilterGroup("Status", statusOptions, 'status', handleStatusChange)}
      <hr style={{ margin: '15px 0' }} />

      {/* 4. LOCATION FILTER */}
      {renderFilterGroup("Location", locationOptions, 'location', handleLocationChange)}
      
      {/* Display current filters for debugging/user info */}
      <p style={{ marginTop: '20px', fontSize: '0.8em', color: '#ccc' }}>
        Current Filters: {JSON.stringify(filters)}
      </p>

    </div>
  );
}

export default FilterSidebar;