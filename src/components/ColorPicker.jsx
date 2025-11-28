import React, { useState } from 'react';

function ColorPicker() {
  // Step 1: Set up state for selected color
  const [selectedColor, setSelectedColor] = useState('Red');

  // Step 2: Handle dropdown change
  const handleChange = (event) => {
    setSelectedColor(event.target.value);
  };

  return (
    <div>
      {/* Step 3: Dropdown menu */}
      <select value={selectedColor} onChange={handleChange}>
        <option value="Red">Red</option>
        <option value="Green">Green</option>
        <option value="Yellow">Yellow</option>
      </select>

      {/* Step 4: Heading with dynamic color */}
      <h2 style={{ color: selectedColor }}>
        Your favorite color is: {selectedColor}
      </h2>
    </div>
  );
}

export default ColorPicker;