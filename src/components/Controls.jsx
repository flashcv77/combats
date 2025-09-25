import React from "react";

export default function Controls({ onAttack, onRestart, disabled }) {
  return (
    <div className="controls">
      <button onClick={onAttack} disabled={disabled}>Атакувати</button>
      <button onClick={onRestart}>Почати заново</button>
    </div>
  );
}
