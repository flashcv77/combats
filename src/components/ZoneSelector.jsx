import React from "react";

export default function ZoneSelector({ title, zones, selectedZones, onToggle }) {
  return (
    <div>
      <h3>{title}</h3>
      {zones.map((zone) => (
        <label key={zone} style={{ display: "block" }}>
          <input
            type="checkbox"
            checked={selectedZones.includes(zone)}
            onChange={() => onToggle(zone)}
          />
          {zone}
        </label>
      ))}
    </div>
  );
}
