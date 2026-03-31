import React from "react";
import { characters } from "../data/characters";
import { MotivationType, ConflictResponse, EmotionPattern, Faction } from "../types";

interface CharacterClassificationProps {
  onCharacterSelect: (characterId: string) => void;
}

const factionColors: Record<string, string> = {
  IMPERIAL: "#8B0000",
  MINISTRY: "#1E90FF",
  EUNUCH: "#9932CC",
  MERCHANT: "#DAA520",
  ZHEJIANG: "#228B22",
  UNKNOWN: "#808080",
};

const factionNames: Record<string, string> = {
  IMPERIAL: "皇权派",
  MINISTRY: "清流/改革派",
  EUNUCH: "司礼监",
  MERCHANT: "商人/工部",
  ZHEJIANG: "严党/浙江派",
  UNKNOWN: "中立",
};

const motivationLabels: Record<MotivationType, string> = {
  [MotivationType.MONEY]: "💰 利益驱动",
  [MotivationType.FACE]: "🎭 面子/地位",
  [MotivationType.SAFETY]: "🛡️ 安全/稳定",
  [MotivationType.IDEAL]: "⚖️ 理想/道义",
};

const conflictLabels: Record<ConflictResponse, string> = {
  [ConflictResponse.CONFRONT]: "🔥 正面硬刚型",
  [ConflictResponse.AVOID]: "🌀 回避/隐忍型",
  [ConflictResponse.CIRCUITOUS]: "🔄 迂回/策略型",
  [ConflictResponse.COMPROMISE]: "🤝 妥协/让步型",
};

export const CharacterClassification: React.FC<CharacterClassificationProps> = ({ onCharacterSelect }) => {
  const byFaction = characters.reduce((acc, char) => {
    if (!acc[char.faction]) acc[char.faction] = [];
    acc[char.faction].push(char);
    return acc;
  }, {} as Record<Faction, typeof characters>);

  const byMotivation = characters.reduce((acc, char) => {
    if (!acc[char.motivation]) acc[char.motivation] = [];
    acc[char.motivation].push(char);
    return acc;
  }, {} as Record<MotivationType, typeof characters>);

  const byConflict = characters.reduce((acc, char) => {
    if (!acc[char.conflictResponse]) acc[char.conflictResponse] = [];
    acc[char.conflictResponse].push(char);
    return acc;
  }, {} as Record<ConflictResponse, typeof characters>);

  const extremeCharacters = {
    highestCostTolerance: [...characters].sort((a, b) => b.costTolerance - a.costTolerance)[0],
    highestRiskTolerance: [...characters].sort((a, b) => b.riskTolerance - a.riskTolerance)[0],
    highestPower: [...characters].sort((a, b) => b.currentPower - a.currentPower)[0],
    lowestPower: [...characters].sort((a, b) => a.currentPower - b.currentPower)[0],
  };

  const renderFactionGroup = () => (
    <div style={{ marginBottom: 32 }}>
      <h3 style={{ fontSize: 16, color: "#333", marginBottom: 16, paddingBottom: 8, borderBottom: "2px solid #eee" }}>
        按派系分类
      </h3>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>
        {Object.entries(byFaction).map(([faction, chars]) => (
          <div
            key={faction}
            style={{
              background: "#FFF",
              borderRadius: 10,
              padding: 16,
              boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
              borderLeft: `4px solid ${factionColors[faction as Faction]}`,
            }}
          >
            <div
              style={{
                fontSize: 14,
                fontWeight: 600,
                color: factionColors[faction as Faction],
                marginBottom: 12,
              }}
            >
              {factionNames[faction as Faction]} ({chars.length})
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {chars.map((char) => (
                <div
                  key={char.id}
                  onClick={() => onCharacterSelect(char.id)}
                  style={{
                    padding: "8px 12px",
                    background: "#f8f8f8",
                    borderRadius: 6,
                    cursor: "pointer",
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "#E3F2FD";
                    e.currentTarget.style.transform = "translateX(4px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "#f8f8f8";
                    e.currentTarget.style.transform = "translateX(0)";
                  }}
                >
                  <div style={{ fontSize: 14, fontWeight: 500, color: "#333" }}>{char.name}</div>
                  <div style={{ fontSize: 11, color: "#666" }}>{char.description}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderMotivationGroup = () => (
    <div style={{ marginBottom: 32 }}>
      <h3 style={{ fontSize: 16, color: "#333", marginBottom: 16, paddingBottom: 8, borderBottom: "2px solid #eee" }}>
        按核心驱动分类
      </h3>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>
        {Object.entries(byMotivation).map(([motivation, chars]) => (
          <div
            key={motivation}
            style={{
              background: "#FFF",
              borderRadius: 10,
              padding: 16,
              boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
            }}
          >
            <div style={{ fontSize: 14, fontWeight: 600, color: "#333", marginBottom: 12 }}>
              {motivationLabels[motivation as MotivationType]}
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {chars.map((char) => (
                <span
                  key={char.id}
                  onClick={() => onCharacterSelect(char.id)}
                  style={{
                    padding: "6px 12px",
                    background: "#E3F2FD",
                    borderRadius: 16,
                    fontSize: 13,
                    cursor: "pointer",
                    color: "#1E90FF",
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "#1E90FF";
                    e.currentTarget.style.color = "#FFF";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "#E3F2FD";
                    e.currentTarget.style.color = "#1E90FF";
                  }}
                >
                  {char.name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderConflictGroup = () => (
    <div style={{ marginBottom: 32 }}>
      <h3 style={{ fontSize: 16, color: "#333", marginBottom: 16, paddingBottom: 8, borderBottom: "2px solid #eee" }}>
        按冲突应对方式分类
      </h3>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>
        {Object.entries(byConflict).map(([conflict, chars]) => (
          <div
            key={conflict}
            style={{
              background: "#FFF",
              borderRadius: 10,
              padding: 16,
              boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
            }}
          >
            <div style={{ fontSize: 14, fontWeight: 600, color: "#333", marginBottom: 12 }}>
              {conflictLabels[conflict as ConflictResponse]}
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {chars.map((char) => (
                <span
                  key={char.id}
                  onClick={() => onCharacterSelect(char.id)}
                  style={{
                    padding: "6px 12px",
                    background: "#FFF3E0",
                    borderRadius: 16,
                    fontSize: 13,
                    cursor: "pointer",
                    color: "#E65100",
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "#E65100";
                    e.currentTarget.style.color = "#FFF";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "#FFF3E0";
                    e.currentTarget.style.color = "#E65100";
                  }}
                >
                  {char.name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderExtremeCharacters = () => (
    <div style={{ marginBottom: 32 }}>
      <h3 style={{ fontSize: 16, color: "#333", marginBottom: 16, paddingBottom: 8, borderBottom: "2px solid #eee" }}>
        极端人物特点
      </h3>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 16 }}>
        <div
          style={{
            background: "linear-gradient(135deg, #FFF9C4, #FFECB3)",
            borderRadius: 10,
            padding: 16,
          }}
        >
          <div style={{ fontSize: 12, color: "#888", marginBottom: 4 }}>最能豁出去的人</div>
          <div
            onClick={() => onCharacterSelect(extremeCharacters.highestCostTolerance.id)}
            style={{ fontSize: 15, fontWeight: 600, color: "#F57F17", cursor: "pointer" }}
          >
            {extremeCharacters.highestCostTolerance.name}
          </div>
          <div style={{ fontSize: 12, color: "#666" }}>
            代价承受力: {extremeCharacters.highestCostTolerance.costTolerance}/10
          </div>
          <div style={{ fontSize: 11, color: "#888", marginTop: 4 }}>
            {extremeCharacters.highestCostTolerance.description}
          </div>
        </div>

        <div
          style={{
            background: "linear-gradient(135deg, #FFCDD2, #EF9A9A)",
            borderRadius: 10,
            padding: 16,
          }}
        >
          <div style={{ fontSize: 12, color: "#888", marginBottom: 4 }}>最敢赌的人</div>
          <div
            onClick={() => onCharacterSelect(extremeCharacters.highestRiskTolerance.id)}
            style={{ fontSize: 15, fontWeight: 600, color: "#C62828", cursor: "pointer" }}
          >
            {extremeCharacters.highestRiskTolerance.name}
          </div>
          <div style={{ fontSize: 12, color: "#666" }}>
            风险承受力: {extremeCharacters.highestRiskTolerance.riskTolerance}/10
          </div>
          <div style={{ fontSize: 11, color: "#888", marginTop: 4 }}>
            {extremeCharacters.highestRiskTolerance.description}
          </div>
        </div>

        <div
          style={{
            background: "linear-gradient(135deg, #FFCDD2, #EF9A9A)",
            borderRadius: 10,
            padding: 16,
          }}
        >
          <div style={{ fontSize: 12, color: "#888", marginBottom: 4 }}>权力最大</div>
          <div
            onClick={() => onCharacterSelect(extremeCharacters.highestPower.id)}
            style={{ fontSize: 15, fontWeight: 600, color: "#8B0000", cursor: "pointer" }}
          >
            {extremeCharacters.highestPower.name}
          </div>
          <div style={{ fontSize: 12, color: "#666" }}>权力值: {extremeCharacters.highestPower.currentPower}</div>
          <div style={{ fontSize: 11, color: "#888", marginTop: 4 }}>
            {extremeCharacters.highestPower.description}
          </div>
        </div>

        <div
          style={{
            background: "linear-gradient(135deg, #E3F2FD, #BBDEFB)",
            borderRadius: 10,
            padding: 16,
          }}
        >
          <div style={{ fontSize: 12, color: "#888", marginBottom: 4 }}>权力最小</div>
          <div
            onClick={() => onCharacterSelect(extremeCharacters.lowestPower.id)}
            style={{ fontSize: 15, fontWeight: 600, color: "#1565C0", cursor: "pointer" }}
          >
            {extremeCharacters.lowestPower.name}
          </div>
          <div style={{ fontSize: 12, color: "#666" }}>权力值: {extremeCharacters.lowestPower.currentPower}</div>
          <div style={{ fontSize: 11, color: "#888", marginTop: 4 }}>
            {extremeCharacters.lowestPower.description}
          </div>
        </div>
      </div>
    </div>
  );

  const renderCharacterInsights = () => {
    const insights = [
      {
        title: "最复杂的角色",
        char: characters.find((c) => c.id === "yang Jicheng"),
        reason: "装疯卖傻，以疯狂掩护真相，是剧中最大谜团",
      },
      {
        title: "最悲情的角色",
        char: characters.find((c) => c.id === "hu Zongxian"),
        reason: "公忠体国，却被夹在严党和清流之间",
      },
      {
        title: "最孤独的角色",
        char: characters.find((c) => c.id === "hai Rui"),
        reason: "以一人对抗整个官场，无人理解",
      },
      {
        title: "最清醒的角色",
        char: characters.find((c) => c.id === "jia Biao"),
        reason: "云在青天水在瓶，洞察一切却选择修道",
      },
      {
        title: "最左右逢源的商人",
        char: characters.find((c) => c.id === "shen Yishi"),
        reason: "在各方势力夹缝中求生存，最终仍是一场空",
      },
    ].filter((item) => item.char);

    return (
      <div style={{ marginBottom: 32 }}>
        <h3 style={{ fontSize: 16, color: "#333", marginBottom: 16, paddingBottom: 8, borderBottom: "2px solid #eee" }}>
          人物深度解读
        </h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>
          {insights.map((item, idx) => (
            <div
              key={idx}
              style={{
                background: "#FFF",
                borderRadius: 10,
                padding: 16,
                boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
              }}
            >
              <div style={{ fontSize: 12, color: "#888", marginBottom: 4 }}>{item.title}</div>
              <div
                onClick={() => item.char && onCharacterSelect(item.char.id)}
                style={{
                  fontSize: 16,
                  fontWeight: 600,
                  color: "#1E90FF",
                  cursor: "pointer",
                  marginBottom: 8,
                }}
              >
                {item.char?.name}
              </div>
              <div style={{ fontSize: 13, color: "#666" }}>{item.reason}</div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div style={{ padding: 24, maxWidth: 1200, margin: "0 auto" }}>
      <div style={{ marginBottom: 32 }}>
        <h2 style={{ fontSize: 20, color: "#333", marginBottom: 8 }}>人物分类体系</h2>
        <p style={{ fontSize: 14, color: "#666" }}>
          从派系、动机、冲突应对三个维度理解《大明王朝1566》中的人物
        </p>
      </div>

      {renderExtremeCharacters()}
      {renderCharacterInsights()}
      {renderFactionGroup()}
      {renderMotivationGroup()}
      {renderConflictGroup()}
    </div>
  );
};
