import React, { useState } from "react";
import { PlotEvent, Person, DecisionContext } from "../types";
import { plotEvents, characters } from "../data/characters";
import { CharacterModel } from "../models/CharacterModel";

interface PlotAnalysisProps {
  onCharacterSelect: (characterId: string) => void;
}

export const PlotAnalysis: React.FC<PlotAnalysisProps> = ({ onCharacterSelect }) => {
  const [selectedEpisode, setSelectedEpisode] = useState<number | null>(null);
  const [simulationResult, setSimulationResult] = useState<{ character: Person; result: any }[] | null>(null);

  const handleSimulateEpisode = (episode: number) => {
    setSelectedEpisode(episode);
    const event = plotEvents.find((e) => e.episode === episode);
    if (!event) return;

    const context: DecisionContext = {
      currentEpisode: episode,
      recentEvents: [event.title, event.description],
      currentAllies: [],
      currentEnemies: [],
      stakes: episode > 20 ? "生死" : "利益",
      availableStrategies: ["正面对抗", "迂回", "联盟", "观望"],
    };

    const results = characters.slice(0, 6).map((char) => {
      const model = new CharacterModel(char);
      const evaluation = model.evaluateSituation(context);
      return { character: char, result: evaluation };
    });

    setSimulationResult(results);
  };

  const renderPlotTimeline = () => {
    const episodes = Array.from(new Set(plotEvents.map((e) => e.episode))).sort((a, b) => a - b);

    return (
      <div style={{ marginBottom: 24 }}>
        <h3 style={{ fontSize: 16, color: "#333", marginBottom: 12 }}>剧情时间线</h3>
        <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 8 }}>
          {episodes.map((ep) => (
            <button
              key={ep}
              onClick={() => handleSimulateEpisode(ep)}
              style={{
                padding: "8px 16px",
                borderRadius: 20,
                border: selectedEpisode === ep ? "2px solid #1E90FF" : "1px solid #ddd",
                background: selectedEpisode === ep ? "#E3F2FD" : "#FFF",
                cursor: "pointer",
                fontSize: 13,
                whiteSpace: "nowrap",
                color: "#333",
              }}
            >
              第{ep}集
            </button>
          ))}
        </div>
      </div>
    );
  };

  const renderEventDetail = () => {
    if (!selectedEpisode) return null;
    const event = plotEvents.find((e) => e.episode === selectedEpisode);
    if (!event) return null;

    return (
      <div style={{ background: "#f8f8f8", borderRadius: 8, padding: 16, marginBottom: 20 }}>
        <h4 style={{ fontSize: 16, margin: "0 0 8px 0" }}>
          第{event.episode}集: {event.title}
        </h4>
        <p style={{ fontSize: 14, color: "#555", margin: "0 0 12px 0" }}>{event.description}</p>
        <div style={{ fontSize: 13, color: "#666" }}>
          <strong>涉及人物:</strong>{" "}
          {event.participants.map((pId) => {
            const char = characters.find((c) => c.id === pId);
            return (
              <span
                key={pId}
                onClick={() => onCharacterSelect(pId)}
                style={{ color: "#1E90FF", cursor: "pointer", marginRight: 8 }}
              >
                {char?.name || pId}
              </span>
            );
          })}
        </div>
        <div style={{ fontSize: 13, color: "#666", marginTop: 8 }}>
          <strong>结果:</strong> {event.outcome}
        </div>
      </div>
    );
  };

  const renderSimulation = () => {
    if (!simulationResult) return null;

    return (
      <div style={{ marginTop: 20 }}>
        <h3 style={{ fontSize: 16, color: "#333", marginBottom: 12 }}>决策模拟分析</h3>
        <div style={{ display: "grid", gap: 12 }}>
          {simulationResult.map(({ character, result }) => (
            <div
              key={character.id}
              style={{
                background: "#FFF",
                border: "1px solid #e0e0e0",
                borderRadius: 8,
                padding: 12,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                <span
                  onClick={() => onCharacterSelect(character.id)}
                  style={{ fontSize: 15, fontWeight: 600, color: "#1E90FF", cursor: "pointer" }}
                >
                  {character.name}
                </span>
                <span style={{ fontSize: 12, color: "#888" }}>{character.role}</span>
              </div>
              <div style={{ fontSize: 13, color: "#555", marginBottom: 6 }}>
                <strong>行动倾向:</strong>{" "}
                <span style={{ color: result.willAct ? "#2E7D32" : "#C62828" }}>
                  {result.willAct ? "✅ 将采取行动" : "❌ 按兵不动"}
                </span>
              </div>
              {result.willAct && (
                <>
                  <div style={{ fontSize: 13, color: "#555", marginBottom: 6 }}>
                    <strong>策略:</strong> {result.strategy}
                  </div>
                  <div style={{ fontSize: 13, color: "#555", marginBottom: 6 }}>
                    <strong>风险评估:</strong> {result.riskAssessment}/100
                  </div>
                </>
              )}
              <div style={{ fontSize: 12, color: "#888", fontStyle: "italic", marginTop: 8 }}>{result.reasoning}</div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderPowerAnalysis = () => {
    const powerRanking = [...characters].sort((a, b) => b.currentPower - a.currentPower);

    return (
      <div style={{ marginTop: 30 }}>
        <h3 style={{ fontSize: 16, color: "#333", marginBottom: 12 }}>权力排行榜</h3>
        <div style={{ background: "#f8f8f8", borderRadius: 8, padding: 16 }}>
          {powerRanking.map((char, idx) => (
            <div
              key={char.id}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                marginBottom: idx < powerRanking.length - 1 ? 8 : 0,
              }}
            >
              <span
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: "50%",
                  background: idx < 3 ? "#FFD700" : "#ddd",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 12,
                  fontWeight: "bold",
                  color: idx < 3 ? "#333" : "#666",
                }}
              >
                {idx + 1}
              </span>
              <span
                onClick={() => onCharacterSelect(char.id)}
                style={{ fontSize: 14, cursor: "pointer", color: "#1E90FF", flex: 1 }}
              >
                {char.name}
              </span>
              <span style={{ fontSize: 12, color: "#888" }}>{char.role}</span>
              <div style={{ width: 100, height: 6, background: "#e0e0e0", borderRadius: 3 }}>
                <div
                  style={{
                    width: `${char.currentPower}%`,
                    height: "100%",
                    background: char.currentPower > 70 ? "#C62828" : char.currentPower > 50 ? "#FF9800" : "#4CAF50",
                    borderRadius: 3,
                  }}
                />
              </div>
              <span style={{ fontSize: 12, color: "#666", width: 35 }}>{char.currentPower}</span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div style={{ padding: 16, maxWidth: 900, margin: "0 auto" }}>
      {renderPlotTimeline()}
      {renderEventDetail()}
      {renderSimulation()}
      {renderPowerAnalysis()}
    </div>
  );
};
