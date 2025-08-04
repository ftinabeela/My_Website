import React, { useState } from "react";

function ColorPicker() {
    // [] is array destructuring, {} is object destructuring
  const [ color, setColor ] = useState("#FFFFFF");

  function handleColorChange(event) {
    setColor(event.target.value)
  }
  return (
    <div className="color-picker-container">
      <h1>Color Picker</h1>
      {/* if guna js, and nk change css property, must use double set of {} */}
      <div className="color-display" style={{ backgroundColor: color }}>
        <p>Selected Color: {color}</p>

      </div>
          <label >Select a color: </label>
          <input type="color" value={color} onChange={handleColorChange} />
        
      
    </div>
  );
}
export default ColorPicker;
