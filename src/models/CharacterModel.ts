import { Person, Relationship, DecisionContext, MotivationType, ConflictResponse, EmotionPattern } from "../types";

export class CharacterModel {
  private person: Person;

  constructor(person: Person) {
    this.person = person;
  }

  getPerson(): Person {
    return this.person;
  }

  evaluateSituation(context: DecisionContext): {
    willAct: boolean;
    strategy: string | null;
    riskAssessment: number;
    reasoning: string;
  } {
    const { currentEpisode, recentEvents, currentEnemies, stakes } = context;
    let willAct = false;
    let strategy: string | null = null;
    let riskAssessment = 0;
    let reasoning = "";

    const desireIntensity = this.calculateDesireIntensity(context);
    const powerThreshold = 50 - this.person.costTolerance * 3;
    const riskScore = this.calculateRiskScore(context);

    if (desireIntensity > powerThreshold && riskScore <= this.person.riskTolerance) {
      willAct = true;
      strategy = this.determineStrategy(context);
      riskAssessment = riskScore;
      reasoning = this.generateReasoning(context, strategy);
    } else {
      reasoning = this.person.riskTolerance < riskScore
        ? `${this.person.name}认为风险过高(${riskScore})，选择观望`
        : `${this.person.name}的核心诉求尚未足够强烈，暂时按兵不动`;
    }

    return { willAct, strategy, riskAssessment, reasoning };
  }

  private calculateDesireIntensity(context: DecisionContext): number {
    let intensity = 0;
    const desire = this.person.coreDesire.toLowerCase();
    const events = context.recentEvents.join(" ").toLowerCase();

    if (this.person.motivation === MotivationType.MONEY && events.includes("银")) intensity += 30;
    if (this.person.motivation === MotivationType.FACE && (events.includes("面子") || events.includes("名声"))) intensity += 25;
    if (this.person.motivation === MotivationType.SAFETY && (events.includes("危险") || events.includes("威胁"))) intensity += 30;
    if (this.person.motivation === MotivationType.IDEAL && (events.includes("改革") || events.includes("正道"))) intensity += 30;

    intensity += this.person.costTolerance * 2;
    return Math.min(intensity, 100);
  }

  private calculateRiskScore(context: DecisionContext): number {
    let risk = 10;
    risk += context.currentEnemies.length * 5;
    if (context.stakes.includes("生死")) risk += 20;
    if (this.person.emotion === EmotionPattern.IRRITABLE) risk += 10;
    return Math.min(risk, 100);
  }

  private determineStrategy(context: DecisionContext): string {
    switch (this.person.conflictResponse) {
      case ConflictResponse.CONFRONT:
        return this.person.emotion === EmotionPattern.IRRITABLE
          ? "直接对峙，不留余地"
          : "有理有利有节地反击";
      case ConflictResponse.AVOID:
        return "暂时退让，保存实力";
      case ConflictResponse.CIRCUITOUS:
        return this.findAllies(context)
          ? "联络盟友，迂回出击"
          : "寻找筹码，等待时机";
      case ConflictResponse.COMPROMISE:
        return "权衡利弊，寻求折中";
      default:
        return "随机应变";
    }
  }

  private findAllies(context: DecisionContext): string[] {
    return this.person.allies.filter(ally => !context.currentEnemies.includes(ally));
  }

  private generateReasoning(context: DecisionContext, strategy: string | null): string {
    const pieces: string[] = [];

    pieces.push(`${this.person.name}(${this.person.role})`);
    pieces.push(`驱动:${this.person.motivation}`);
    pieces.push(`代价承受:${this.person.costTolerance}/10`);
    pieces.push(`风险承受:${this.person.riskTolerance}/10`);

    if (strategy) {
      pieces.push(`策略:${strategy}`);
    }

    if (this.person.specialRules.length > 0) {
      pieces.push(`特殊规则:${this.person.specialRules.map(r => r.description).join(",")}`);
    }

    return pieces.join(" | ");
  }

  respondToThreat(threatSource: Person, context: DecisionContext): string {
    const response = this.person.conflictResponse;
    const isStrongThreat = threatSource.currentPower > this.person.currentPower + 20;

    if (isStrongThreat && this.person.costTolerance < 5) {
      return `${this.person.name}面对强敌${threatSource.name}，选择暂时退让回避锋芒`;
    }

    switch (response) {
      case ConflictResponse.CONFRONT:
        return `${this.person.name}选择正面硬刚${threatSource.name}`;
      case ConflictResponse.AVOID:
        return `${this.person.name}选择暂时回避${threatSource.name}的锋芒`;
      case ConflictResponse.CIRCUITOUS:
        return `${this.person.name}寻找盟友或迂回处理与${threatSource.name}的冲突`;
      case ConflictResponse.COMPROMISE:
        return `${this.person.name}选择妥协让利给${threatSource.name}`;
      default:
        return `${this.person.name}对${threatSource.name}的威胁暂无反应`;
    }
  }

  predictAction(context: DecisionContext): {
    action: string;
    confidence: number;
    factors: string[];
  } {
    const factors: string[] = [];
    let confidence = 0.5;

    if (this.person.currentPower > 70) {
      factors.push("权势正盛，可主动出击");
      confidence += 0.15;
    } else if (this.person.currentPower < 30) {
      factors.push("势单力薄，宜守");
      confidence -= 0.2;
    }

    if (this.person.emotion === EmotionPattern.EXPRESSIVE) {
      factors.push("情绪外露，易被预判");
      confidence -= 0.1;
    }

    if (this.person.conflictResponse === ConflictResponse.CONFRONT) {
      factors.push("倾向正面冲突");
      confidence += 0.1;
    }

    const action = confidence > 0.6 ? "主动出击" : confidence > 0.4 ? "观望等待" : "保守防御";
    return { action, confidence: Math.max(0.1, Math.min(0.9, confidence)), factors };
  }
}

export class RelationshipAnalyzer {
  analyzePowerDynamics(characters: Person[], relationships: Relationship[]): {
    mostPowerful: Person;
    mostIsolated: Person;
    strongestAlliance: { persons: Person[]; strength: number };
    mostConflicts: Person;
  } {
    const sortedByPower = [...characters].sort((a, b) => b.currentPower - a.currentPower);
    const withConnections = characters.map(c => ({
      ...c,
      connectionCount: relationships.filter(r => r.source === c.id || r.target === c.id).length,
    }));
    const sortedByConnections = withConnections.sort((a, b) => b.connectionCount - a.connectionCount);
    const allyPairs = relationships.filter(r => r.type === "ally").sort((a, b) => b.strength - a.strength);

    return {
      mostPowerful: sortedByPower[0],
      mostIsolated: sortedByConnections[sortedByConnections.length - 1],
      strongestAlliance: {
        persons: [this.findById(characters, allyPairs[0].source), this.findById(characters, allyPairs[0].target)],
        strength: allyPairs[0].strength,
      },
      mostConflicts: sortedByConnections[0],
    };
  }

  predictRelationshipChange(
    person1: Person,
    person2: Person,
    event: string,
    relationships: Relationship[]
  ): {
    newRelationship: string;
    changeReason: string;
  } {
    const existing = relationships.find(
      r => (r.source === person1.id && r.target === person2.id) || (r.source === person2.id && r.target === person1.id)
    );

    let changeDirection = 0;
    let reason = "";

    if (event.includes("冲突") || event.includes("对抗")) {
      changeDirection = -3;
      reason = "发生正面冲突";
    } else if (event.includes("合作") || event.includes("共赢")) {
      changeDirection = 3;
      reason = "利益一致";
    } else if (event.includes("背叛") || event.includes("出卖")) {
      changeDirection = -5;
      reason = "一方被背叛";
    }

    const existingStrength = existing?.strength || 5;
    const newStrength = Math.max(1, Math.min(10, existingStrength + changeDirection));
    const newType = newStrength > 6 ? "ally" : newStrength < 4 ? "enemy" : "neutral";

    return {
      newRelationship: newType,
      changeReason: `${reason}，关系强度从${existingStrength}变为${newStrength}`,
    };
  }

  private findById(characters: Person[], id: string): Person {
    return characters.find(c => c.id === id) || characters[0];
  }
}
