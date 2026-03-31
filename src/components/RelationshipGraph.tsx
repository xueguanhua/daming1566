import React, { useEffect, useRef } from "react";
import * as d3 from "d3";
import { Person } from "../types";
import { characters, relationships } from "../data/characters";

interface RelationshipGraphProps {
  selectedCharacter?: string | null;
  onCharacterClick?: (characterId: string) => void;
}

const factionColors: Record<string, string> = {
  "皇权": "#8B0000",
  "内阁/清流": "#1E90FF",
  "司礼监": "#9932CC",
  "商人/工部": "#DAA520",
  "浙江派": "#228B22",
  "中立": "#808080",
};

const factionNames: Record<string, string> = {
  "皇权": "皇权派",
  "内阁/清流": "清流",
  "司礼监": "司礼监",
  "商人/工部": "商人",
  "浙江派": "严党",
  "中立": "中立",
};

export const RelationshipGraph: React.FC<RelationshipGraphProps> = ({ selectedCharacter, onCharacterClick }) => {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const width = 1000;
    const height = 700;
    const radius = 35;

    const simulation = d3
      .forceSimulation(characters as d3.SimulationNodeDatum[])
      .force(
        "link",
        d3
          .forceLink(relationships)
          .id((d: any) => d.id)
          .distance(180)
      )
      .force("charge", d3.forceManyBody().strength(-600))
      .force("center", d3.forceCenter(width / 2, height / 2))
      .force("collision", d3.forceCollide().radius(radius + 30));

    const linkGroup = svg.append("g").attr("class", "links");
    const nodeGroup = svg.append("g").attr("class", "nodes");

    const links = linkGroup
      .selectAll("line")
      .data(relationships)
      .enter()
      .append("line")
      .attr("stroke", (d) => {
        if (d.type === "ally") return "#4CAF50";
        if (d.type === "enemy") return "#F44336";
        if (d.type === "family") return "#9C27B0";
        if (d.type === "master-servant") return "#FF9800";
        return "#9E9E9E";
      })
      .attr("stroke-width", (d) => d.strength / 3)
      .attr("stroke-opacity", 0.6);

    const nodes = nodeGroup
      .selectAll("circle")
      .data(characters)
      .enter()
      .append("circle")
      .attr("r", (d) => (d.currentPower > 80 ? radius + 5 : d.currentPower > 60 ? radius : radius - 5))
      .attr("fill", (d) => factionColors[d.faction] || "#808080")
      .attr("stroke", (d) => (selectedCharacter === d.id ? "#FFD700" : "rgba(255,255,255,0.8)"))
      .attr("stroke-width", (d) => (selectedCharacter === d.id ? 4 : 2))
      .style("cursor", "pointer")
      .on("click", (_, d) => onCharacterClick?.(d.id))
      .call(
        d3
          .drag<SVGCircleElement, Person>()
          .on("start", (event, d: any) => {
            if (!event.active) simulation.alphaTarget(0.3).restart();
            d.fx = d.x;
            d.fy = d.y;
          })
          .on("drag", (event, d: any) => {
            d.fx = event.x;
            d.fy = event.y;
          })
          .on("end", (event, d: any) => {
            if (!event.active) simulation.alphaTarget(0);
            d.fx = null;
            d.fy = null;
          }) as any
      );

    const labels = nodeGroup
      .selectAll("text")
      .data(characters)
      .enter()
      .append("text")
      .text((d) => d.name)
      .attr("font-size", (d) => (d.currentPower > 80 ? "13px" : "11px"))
      .attr("fill", "#FFF")
      .attr("text-anchor", "middle")
      .attr("dominant-baseline", "middle")
      .attr("pointer-events", "none")
      .style("font-weight", "600")
      .style("text-shadow", "0 1px 2px rgba(0,0,0,0.5)");

    const roleLabels = nodeGroup
      .selectAll(".rolelabel")
      .data(characters)
      .enter()
      .append("text")
      .text((d) => d.role)
      .attr("font-size", "9px")
      .attr("fill", "rgba(255,255,255,0.85)")
      .attr("text-anchor", "middle")
      .attr("dominant-baseline", "middle")
      .attr("pointer-events", "none")
      .style("text-shadow", "0 1px 2px rgba(0,0,0,0.5)");

    simulation.on("tick", () => {
      links
        .attr("x1", (d: any) => d.source.x)
        .attr("y1", (d: any) => d.source.y)
        .attr("x2", (d: any) => d.target.x)
        .attr("y2", (d: any) => d.target.y);

      nodes.attr("cx", (d: any) => d.x).attr("cy", (d: any) => d.y);

      labels.attr("x", (d: any) => d.x).attr("y", (d: any) => d.y - 8);
      roleLabels.attr("x", (d: any) => d.x).attr("y", (d: any) => d.y + 8);
    });

    return () => {
      simulation.stop();
    };
  }, [selectedCharacter, onCharacterClick]);

  return (
    <div style={{ position: "relative", width: "100%", height: "100%" }}>
      <svg ref={svgRef} width="100%" height="100%" viewBox="0 0 1000 700" />
      <div
        style={{
          position: "absolute",
          top: 10,
          left: 10,
          background: "rgba(255,255,255,0.95)",
          padding: 12,
          borderRadius: 8,
          fontSize: 12,
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        }}
      >
        <div style={{ marginBottom: 8, fontWeight: 600, color: "#333", fontSize: 13 }}>关系线条</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 24, height: 3, background: "#4CAF50" }} />
            <span style={{ color: "#555" }}>同盟</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 24, height: 3, background: "#F44336" }} />
            <span style={{ color: "#555" }}>敌对</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 24, height: 3, background: "#9C27B0" }} />
            <span style={{ color: "#555" }}>父子</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 24, height: 3, background: "#FF9800" }} />
            <span style={{ color: "#555" }}>主仆</span>
          </div>
        </div>
        <div style={{ marginTop: 12, paddingTop: 10, borderTop: "1px solid #eee" }}>
          <div style={{ marginBottom: 8, fontWeight: 600, color: "#333", fontSize: 13 }}>派系颜色</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {Object.entries(factionColors).map(([faction, color]) => (
              <div key={faction} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ width: 16, height: 16, background: color, borderRadius: "50%" }} />
                <span style={{ color: "#555" }}>{factionNames[faction]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
