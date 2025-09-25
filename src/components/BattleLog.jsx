import React from "react";

export default function BattleLog({ log }) {
  return (
    <div className="log">
      <h3>Лог бою:</h3>
      <ul>
        {log.map((entry, index) => (
          <li key={index}>{entry}</li>
        ))}
      </ul>
    </div>
  );
}
