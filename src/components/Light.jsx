import React, { useState } from "react";
import "./Light.css";

const Light = () => {
  const [isOn, setIsOn] = useState(false);

  const toggleLight = () => {
    setIsOn(!isOn);
  };

  return (
    <div className={`light-container ${isOn ? "on" : "off"}`}>
      <h2>Light Toggle App</h2>

      <div className="light-status">
        {isOn ? "💡 Light ON" : "🔌 Light OFF"}
      </div>

      <button className="toggle-btn" onClick={toggleLight}>
        {isOn ? "Turn OFF" : "Turn ON"}
      </button>
    </div>
  );
};

export default Light;
