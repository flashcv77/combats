import { useState } from "react";

export const zones = ["Голова", "Груди", "Живіт", "Пояс", "Ноги"];

export function useCombat() {
  const [playerHp, setPlayerHp] = useState(100);
  const [enemyHp, setEnemyHp] = useState(100);
  const [log, setLog] = useState([]);

  const [selectedAttackZones, setSelectedAttackZones] = useState([]);
  const [selectedBlockZones, setSelectedBlockZones] = useState([]);

  const toggleSelection = (zone, selectedList, setSelectedList, max) => {
    if (selectedList.includes(zone)) {
      setSelectedList(selectedList.filter((z) => z !== zone));
    } else if (selectedList.length < max) {
      setSelectedList([...selectedList, zone]);
    }
  };

  const attack = () => {
    const shuffledZones = [...zones].sort(() => 0.5 - Math.random());
    const enemyAttackZones = shuffledZones.slice(0, 2);
    const enemyBlockZones = shuffledZones.slice(2, 4);

    let tempLog = [];

    selectedAttackZones.forEach((zone) => {
      if (!enemyBlockZones.includes(zone)) {
        const dmg = Math.floor(Math.random() * 10) + 5;
        setEnemyHp((prev) => Math.max(0, prev - dmg));
        tempLog.push(
          `Ти вдарив у ${zone} на ${dmg} HP (Суперник блокував: ${enemyBlockZones.join(", ")})`
        );
      } else {
        tempLog.push(
          `Твій удар у ${zone} заблокований! (Суперник блокував: ${enemyBlockZones.join(", ")})`
        );
      }
    });

    setTimeout(() => {
      enemyAttackZones.forEach((zone) => {
        if (!selectedBlockZones.includes(zone)) {
          const dmg = Math.floor(Math.random() * 8) + 3;
          setPlayerHp((prev) => Math.max(0, prev - dmg));
          tempLog.unshift(
            `Суперник вдарив у ${zone} на ${dmg} HP (Ти блокував: ${selectedBlockZones.join(", ")})`
          );
        } else {
          tempLog.unshift(
            `Ти заблокував удар суперника у ${zone}! (Ти блокував: ${selectedBlockZones.join(", ")})`
          );
        }
      });
      setSelectedAttackZones([]);
      setSelectedBlockZones([]);
      setLog((prev) => [...tempLog, ...prev]);
    }, 500);
  };

  const restart = () => {
    setPlayerHp(100);
    setEnemyHp(100);
    setLog([]);
    setSelectedAttackZones([]);
    setSelectedBlockZones([]);
  };

  return {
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
  };
}
