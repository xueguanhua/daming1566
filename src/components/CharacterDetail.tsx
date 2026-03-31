import React from "react";
import { Person, Relationship, MotivationType, ConflictResponse, EmotionPattern, TrustPattern, Faction } from "../types";
import { CharacterModel } from "../models/CharacterModel";
import { characters, relationships } from "../data/characters";

interface CharacterDetailProps {
  character: Person;
  onClose: () => void;
}

const motivationLabels: Record<MotivationType, string> = {
  [MotivationType.MONEY]: "💰 利益/资源",
  [MotivationType.FACE]: "🎭 面子/地位",
  [MotivationType.SAFETY]: "🛡️ 安全感/稳定",
  [MotivationType.IDEAL]: "⚖️ 价值观/道义",
};

const conflictLabels: Record<ConflictResponse, string> = {
  [ConflictResponse.CONFRONT]: "🔥 正面硬刚",
  [ConflictResponse.AVOID]: "🌀 回避/躲开",
  [ConflictResponse.CIRCUITOUS]: "🔄 迂回/找第三方",
  [ConflictResponse.COMPROMISE]: "🤝 妥协/让利",
};

const emotionLabels: Record<EmotionPattern, string> = {
  [EmotionPattern.STABLE]: "😶 稳定可控",
  [EmotionPattern.IRRITABLE]: "😤 易激惹/敏感",
  [EmotionPattern.SUPPRESSED]: "😤 压抑后爆发",
  [EmotionPattern.EXPRESSIVE]: "�喜 情绪写在脸上",
};

const trustLabels: Record<TrustPattern, string> = {
  [TrustPattern.INTEREST]: "💹 利益捆绑",
  [TrustPattern.TIME]: "⏳ 长时间相处",
  [TrustPattern.RECIPROCITY]: "🤲 对方先示好",
  [TrustPattern.NEVER]: "❌ 永远不信任",
};

const factionColors: Record<Faction, string> = {
  [Faction.IMPERIAL]: "#8B0000",
  [Faction.MINISTRY]: "#1E90FF",
  [Faction.EUNUCH]: "#9932CC",
  [Faction.MERCHANT]: "#DAA520",
  [Faction.ZHEJIANG]: "#228B22",
  [Faction.UNKNOWN]: "#808080",
};

export const CharacterDetail: React.FC<CharacterDetailProps> = ({ character, onClose }) => {
  const charRelationships = relationships.filter((r) => r.source === character.id || r.target === character.id);
  const model = new CharacterModel(character);

  const getRelatedCharacter = (rel: Relationship): Person | undefined => {
    const otherId = rel.source === character.id ? rel.target : rel.source;
    return characters.find((c) => c.id === otherId);
  };

  const getRelationshipLabel = (type: string): string => {
    switch (type) {
      case "ally":
        return "同盟";
      case "enemy":
        return "敌对";
      case "neutral":
        return "中立";
      case "family":
        return "父子";
      case "master-servant":
        return "主仆";
      default:
        return "未知";
    }
  };

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: "rgba(0,0,0,0.7)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: "#FFF",
          borderRadius: 12,
          width: "90%",
          maxWidth: 800,
          maxHeight: "90vh",
          overflow: "auto",
          position: "relative",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: 10,
            right: 10,
            background: "#333",
            color: "#FFF",
            border: "none",
            borderRadius: "50%",
            width: 30,
            height: 30,
            cursor: "pointer",
            fontSize: 18,
          }}
        >
          ×
        </button>

        <div style={{ padding: 24 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 20 }}>
            <div
              style={{
                width: 60,
                height: 60,
                borderRadius: "50%",
                background: factionColors[character.faction],
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#FFF",
                fontSize: 24,
                fontWeight: "bold",
              }}
            >
              {character.name[0]}
            </div>
            <div>
              <h2 style={{ margin: 0, fontSize: 24 }}>{character.name}</h2>
              <p style={{ margin: "4px 0 0", color: "#666" }}>{character.role}</p>
              <p style={{ margin: "4px 0 0", color: "#888", fontSize: 14 }}>{character.description}</p>
            </div>
          </div>

          <div style={{ marginBottom: 20 }}>
            <h3 style={{ fontSize: 16, color: "#333", borderBottom: "1px solid #eee", paddingBottom: 8 }}>核心诉求</h3>
            <p style={{ fontSize: 14, color: "#555" }}>{character.coreDesire}</p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }}>
            <div style={{ background: "#f8f8f8", padding: 12, borderRadius: 8 }}>
              <div style={{ fontSize: 12, color: "#888", marginBottom: 4 }}>核心驱动</div>
              <div style={{ fontSize: 14 }}>{motivationLabels[character.motivation]}</div>
            </div>
            <div style={{ background: "#f8f8f8", padding: 12, borderRadius: 8 }}>
              <div style={{ fontSize: 12, color: "#888", marginBottom: 4 }}>冲突应对</div>
              <div style={{ fontSize: 14 }}>{conflictLabels[character.conflictResponse]}</div>
            </div>
            <div style={{ background: "#f8f8f8", padding: 12, borderRadius: 8 }}>
              <div style={{ fontSize: 12, color: "#888", marginBottom: 4 }}>情绪模式</div>
              <div style={{ fontSize: 14 }}>{emotionLabels[character.emotion]}</div>
            </div>
            <div style={{ background: "#f8f8f8", padding: 12, borderRadius: 8 }}>
              <div style={{ fontSize: 12, color: "#888", marginBottom: 4 }}>信任模式</div>
              <div style={{ fontSize: 14 }}>{trustLabels[character.trust]}</div>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }}>
            <div style={{ background: "#f8f8f8", padding: 12, borderRadius: 8 }}>
              <div style={{ fontSize: 12, color: "#888", marginBottom: 4 }}>代价承受力</div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ flex: 1, height: 8, background: "#e0e0e0", borderRadius: 4 }}>
                  <div
                    style={{
                      width: `${character.costTolerance * 10}%`,
                      height: "100%",
                      background: "#4CAF50",
                      borderRadius: 4,
                    }}
                  />
                </div>
                <span>{character.costTolerance}/10</span>
              </div>
            </div>
            <div style={{ background: "#f8f8f8", padding: 12, borderRadius: 8 }}>
              <div style={{ fontSize: 12, color: "#888", marginBottom: 4 }}>风险承受力</div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ flex: 1, height: 8, background: "#e0e0e0", borderRadius: 4 }}>
                  <div
                    style={{
                      width: `${character.riskTolerance * 10}%`,
                      height: "100%",
                      background: "#F44336",
                      borderRadius: 4,
                    }}
                  />
                </div>
                <span>{character.riskTolerance}/10</span>
              </div>
            </div>
          </div>

          <div style={{ marginBottom: 20 }}>
            <h3 style={{ fontSize: 16, color: "#333", borderBottom: "1px solid #eee", paddingBottom: 8 }}>特殊行为规则</h3>
            <ul style={{ margin: 0, paddingLeft: 20 }}>
              {character.specialRules.map((rule) => (
                <li key={rule.id} style={{ fontSize: 14, color: "#555", marginBottom: 4 }}>
                  {rule.description}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 style={{ fontSize: 16, color: "#333", borderBottom: "1px solid #eee", paddingBottom: 8 }}>人物关系</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {charRelationships.map((rel, idx) => {
                const other = getRelatedCharacter(rel);
                if (!other) return null;
                return (
                  <div
                    key={idx}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "8px 12px",
                      background: "#f8f8f8",
                      borderRadius: 6,
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span
                        style={{
                          padding: "2px 8px",
                          borderRadius: 4,
                          fontSize: 12,
                          background:
                            rel.type === "ally"
                              ? "#E8F5E9"
                              : rel.type === "enemy"
                              ? "#FFEBEE"
                              : rel.type === "family"
                              ? "#F3E5F5"
                              : "#FFF3E0",
                          color: rel.type === "ally" ? "#2E7D32" : rel.type === "enemy" ? "#C62828" : "#333",
                        }}
                      >
                        {getRelationshipLabel(rel.type)} {rel.strength}/10
                      </span>
                      <span style={{ fontSize: 14, fontWeight: 500 }}>{other.name}</span>
                      <span style={{ fontSize: 12, color: "#888" }}>{other.role}</span>
                    </div>
                    <span style={{ fontSize: 12, color: "#666" }}>{rel.reason}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
