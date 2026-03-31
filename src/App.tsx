import React, { useState } from "react";
import "./App.css";
import { RelationshipGraph } from "./components/RelationshipGraph";
import { CharacterDetail } from "./components/CharacterDetail";
import { CharacterClassification } from "./components/CharacterClassification";
import { characters } from "./data/characters";
import { RelationshipAnalyzer } from "./models/CharacterModel";
import { relationships } from "./data/characters";

type TabType = "relationships" | "classification";

function App() {
  const [activeTab, setActiveTab] = useState<TabType>("relationships");
  const [selectedCharacterId, setSelectedCharacterId] = useState<string | null>(null);

  const selectedCharacter = characters.find((c) => c.id === selectedCharacterId);

  const handleCharacterClick = (characterId: string) => {
    setSelectedCharacterId(characterId);
  };

  const handleCloseDetail = () => {
    setSelectedCharacterId(null);
  };

  const handleAnalysisSelect = (characterId: string) => {
    setSelectedCharacterId(characterId);
    setActiveTab("relationships");
  };

  const renderHeader = () => (
    <header style={{ background: "#1a1a2e", padding: "16px 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <div>
        <h1 style={{ margin: 0, fontSize: 24, color: "#FFF", fontWeight: "bold" }}>
          大明王朝1566
        </h1>
        <p style={{ margin: "4px 0 0", fontSize: 13, color: "#888" }}>
          人物关系与性格分析系统
        </p>
      </div>
      <div style={{ display: "flex", gap: 8 }}>
        <button
          onClick={() => setActiveTab("relationships")}
          style={{
            padding: "10px 20px",
            borderRadius: 8,
            border: "none",
            background: activeTab === "relationships" ? "#E3F2FD" : "transparent",
            color: activeTab === "relationships" ? "#1E90FF" : "#888",
            cursor: "pointer",
            fontSize: 14,
            fontWeight: 500,
          }}
        >
          人物关系图
        </button>
        <button
          onClick={() => setActiveTab("classification")}
          style={{
            padding: "10px 20px",
            borderRadius: 8,
            border: "none",
            background: activeTab === "classification" ? "#E3F2FD" : "transparent",
            color: activeTab === "classification" ? "#1E90FF" : "#888",
            cursor: "pointer",
            fontSize: 14,
            fontWeight: 500,
          }}
        >
          人物分类
        </button>
      </div>
    </header>
  );

  const renderCharacterList = () => (
    <div
      style={{
        position: "fixed",
        left: 0,
        top: 80,
        bottom: 0,
        width: 220,
        background: "#f8f8f8",
        borderRight: "1px solid #e0e0e0",
        overflowY: "auto",
        padding: "12px 8px",
      }}
    >
      <h3 style={{ fontSize: 13, color: "#666", margin: "0 0 12px 8px", textTransform: "uppercase", letterSpacing: 1 }}>
        人物列表
      </h3>
      {characters.map((char) => (
        <div
          key={char.id}
          onClick={() => handleCharacterClick(char.id)}
          style={{
            padding: "10px 12px",
            marginBottom: 4,
            borderRadius: 6,
            cursor: "pointer",
            background: selectedCharacterId === char.id ? "#E3F2FD" : "transparent",
            transition: "background 0.2s",
          }}
          onMouseEnter={(e) => {
            if (selectedCharacterId !== char.id) e.currentTarget.style.background = "#eee";
          }}
          onMouseLeave={(e) => {
            if (selectedCharacterId !== char.id) e.currentTarget.style.background = "transparent";
          }}
        >
          <div style={{ fontSize: 14, fontWeight: 500, color: "#333" }}>{char.name}</div>
          <div style={{ fontSize: 11, color: "#888" }}>{char.role}</div>
        </div>
      ))}
    </div>
  );

  const renderRelationshipTab = () => (
    <div style={{ marginLeft: 220, height: "calc(100vh - 80px)" }}>
      <RelationshipGraph selectedCharacter={selectedCharacterId} onCharacterClick={handleCharacterClick} />
    </div>
  );

  const renderClassificationTab = () => (
    <div style={{ marginLeft: 220 }}>
      <CharacterClassification onCharacterSelect={handleAnalysisSelect} />
    </div>
  );

  const renderInsights = () => {
    const analyzer = new RelationshipAnalyzer();
    const insights = analyzer.analyzePowerDynamics(characters, relationships);

    return (
      <div
        style={{
          position: "fixed",
          right: 0,
          top: 80,
          bottom: 0,
          width: 280,
          background: "#FFF",
          borderLeft: "1px solid #e0e0e0",
          overflowY: "auto",
          padding: 16,
        }}
      >
        <h3 style={{ fontSize: 14, color: "#333", margin: "0 0 16px 0" }}>权力洞察</h3>

        <div style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 12, color: "#888", marginBottom: 4 }}>最强势力</div>
          <div
            style={{ padding: 10, background: "#FFF3E0", borderRadius: 6, cursor: "pointer" }}
            onClick={() => handleCharacterClick(insights.mostPowerful.id)}
          >
            <div style={{ fontSize: 14, fontWeight: 600, color: "#E65100" }}>{insights.mostPowerful.name}</div>
            <div style={{ fontSize: 12, color: "#888" }}>{insights.mostPowerful.role}</div>
          </div>
        </div>

        <div style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 12, color: "#888", marginBottom: 4 }}>最孤立人物</div>
          <div style={{ padding: 10, background: "#ECEFF1", borderRadius: 6 }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: "#546E7A" }}>{insights.mostIsolated.name}</div>
            <div style={{ fontSize: 12, color: "#888" }}>{insights.mostIsolated.role}</div>
          </div>
        </div>

        <div style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 12, color: "#888", marginBottom: 4 }}>最坚固同盟</div>
          <div style={{ padding: 10, background: "#E8F5E9", borderRadius: 6 }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: "#2E7D32" }}>
              {insights.strongestAlliance.persons.map((p) => p.name).join(" - ")}
            </div>
            <div style={{ fontSize: 12, color: "#888" }}>同盟强度: {insights.strongestAlliance.strength}/10</div>
          </div>
        </div>

        <div style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 12, color: "#888", marginBottom: 4 }}>冲突最多</div>
          <div style={{ padding: 10, background: "#FFEBEE", borderRadius: 6 }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: "#C62828" }}>{insights.mostConflicts.name}</div>
            <div style={{ fontSize: 12, color: "#888" }}>{insights.mostConflicts.role}</div>
          </div>
        </div>

        <div style={{ marginTop: 24, paddingTop: 16, borderTop: "1px solid #eee" }}>
          <h4 style={{ fontSize: 13, color: "#333", margin: "0 0 12px 0" }}>核心派系</h4>
          {[
            { name: "皇权派", chars: ["嘉靖帝", "裕王", "锦衣卫", "王志"], color: "#8B0000" },
            { name: "清流", chars: ["徐阶", "张居正", "高拱", "海瑞"], color: "#1E90FF" },
            { name: "司礼监", chars: ["吕芳", "杨金水", "陈洪"], color: "#9932CC" },
            { name: "严党", chars: ["严嵩", "严世蕃", "何茂才", "魏应加"], color: "#228B22" },
            { name: "浙直/抗倭", chars: ["胡宗宪"], color: "#DAA520" },
            { name: "商人", chars: ["沈一石", "周小川"], color: "#808080" },
          ].map((faction) => (
            <div key={faction.name} style={{ marginBottom: 10 }}>
              <div style={{ fontSize: 12, color: faction.color, fontWeight: 600, marginBottom: 4 }}>{faction.name}</div>
              <div style={{ fontSize: 11, color: "#666" }}>{faction.chars.join(", ")}</div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div style={{ minHeight: "100vh", background: "#FAFAFA" }}>
      {renderHeader()}
      {activeTab === "relationships" && renderCharacterList()}
      {activeTab === "relationships" && renderRelationshipTab()}
      {activeTab === "classification" && renderClassificationTab()}
      {activeTab === "relationships" && renderInsights()}
      {selectedCharacter && <CharacterDetail character={selectedCharacter} onClose={handleCloseDetail} />}
    </div>
  );
}

export default App;
