import React from "react";

export default function HealthBar({ label, hp }) {
  const getColor = () => {
    if (hp > 70) return "#4caf50";
    if (hp > 40) return "#ffeb3b";
    return "#f44336";
  };

  return (
    <div className="health-bar-container">
      <span className="label">{label}</span>
      <div className="health-bar">
        <div
          className="health-fill"
          style={{
            width: `${hp}%`,
            backgroundColor: getColor(),
          }}
        />
      </div>
      <span className="hp-text">{hp} / 100</span>
    </div>
  );
}
