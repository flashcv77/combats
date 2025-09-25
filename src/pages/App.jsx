import React from "react";
import { useCombat, zones } from "../hooks/useCombat";
import ZoneSelector from "../components/ZoneSelector";
import HealthBar from "../components/HealthBar";
import BattleLog from "../components/BattleLog";
import Controls from "../components/Controls";
import "../styles/App.css";

export default function App() {
  const {
    playerHp,
    enemyHp,
    log,
    selectedAttackZones,
    selectedBlockZones,
    setSelectedAttackZones,
    setSelectedBlockZones,
    toggleSelection,
    attack,
    restart,
  } = useCombat();

  const attackDisabled =
    playerHp === 0 ||
    enemyHp === 0 ||
    selectedAttackZones.length !== 2 ||
    selectedBlockZones.length !== 2;

  return (
    <div className="arena">
      <h1>⚔️ Сombats</h1>

      <div className="status">
        <HealthBar label="Ти" hp={playerHp} />
        <HealthBar label="Суперник" hp={enemyHp} />
      </div>

      <div className="selectors">
        <ZoneSelector
          title="Вибери 2 зони для удару:"
          zones={zones}
          selectedZones={selectedAttackZones}
          onToggle={(zone) =>
            toggleSelection(zone, selectedAttackZones, setSelectedAttackZones, 2)
          }
        />
        <ZoneSelector
          title="Вибери 2 зони для блоку:"
          zones={zones}
          selectedZones={selectedBlockZones}
          onToggle={(zone) =>
            toggleSelection(zone, selectedBlockZones, setSelectedBlockZones, 2)
          }
        />
      </div>

      <Controls onAttack={attack} onRestart={restart} disabled={attackDisabled} />

      <BattleLog log={log} />

      {(playerHp === 0 || enemyHp === 0) && (
        <h2>{playerHp === 0 ? "Ти програв 😢" : "Ти переміг! 🎉"}</h2>
      )}
    </div>
  );
}
