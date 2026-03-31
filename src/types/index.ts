export enum MotivationType {
  MONEY = "利益/资源",
  FACE = "面子/地位",
  SAFETY = "安全感/稳定",
  IDEAL = "价值观/道义",
}

export enum ConflictResponse {
  CONFRONT = "正面硬刚",
  AVOID = "回避/躲开",
  CIRCUITOUS = "迂回/找第三方",
  COMPROMISE = "妥协/让利",
}

export enum EmotionPattern {
  STABLE = "稳定可控",
  IRRITABLE = "易激惹/敏感",
  SUPPRESSED = "压抑后爆发",
  EXPRESSIVE = "情绪写在脸上",
}

export enum TrustPattern {
  INTEREST = "利益捆绑",
  TIME = "长时间相处",
  RECIPROCITY = "对方先示好",
  NEVER = "永远不信任",
}

export enum Faction {
  IMPERIAL = "皇权",
  MINISTRY = "内阁/清流",
  EUNUCH = "司礼监",
  MERCHANT = "商人/工部",
  ZHEJIANG = "浙江派",
  UNKNOWN = "中立",
}

export interface SpecialRule {
  id: string;
  description: string;
  condition?: string;
}

export interface Person {
  id: string;
  name: string;
  role: string;
  coreDesire: string;
  motivation: MotivationType;
  conflictResponse: ConflictResponse;
  emotion: EmotionPattern;
  trust: TrustPattern;
  costTolerance: number;
  riskTolerance: number;
  specialRules: SpecialRule[];
  faction: Faction;
  currentPower: number;
  allies: string[];
  enemies: string[];
  description?: string;
  scenes?: string[];
}

export interface Relationship {
  source: string;
  target: string;
  type: "ally" | "enemy" | "neutral" | "family" | "master-servant";
  strength: number;
  reason?: string;
  events?: string[];
}

export interface PlotEvent {
  id: string;
  episode: number;
  title: string;
  description: string;
  participants: string[];
  outcome: string;
  impact: {
    [personId: string]: {
      powerChange: number;
      relationshipChanges: { personId: string; newRelationship: string }[];
    };
  };
}

export interface DecisionContext {
  currentEpisode: number;
  recentEvents: string[];
  currentAllies: string[];
  currentEnemies: string[];
  stakes: string;
  availableStrategies: string[];
}
