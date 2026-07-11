export interface Metrics {
  budjet: number;       // Budget (0 - 100)
  ichkiMuhit: number;   // Team Morale / Chemistry (0 - 100)
  natija: number;       // League Standings / Match Performance (0 - 100)
  muxlislar: number;     // Fan Satisfaction (0 - 100)
  rahbariyat: number;   // Board Confidence (0 - 100)
}

export interface GameOption {
  id: 'A' | 'B' | 'C' | 'D';
  text: string;
  impactDescription: string;
  impact: {
    budjet: number;
    ichkiMuhit: number;
    natija: number;
    muxlislar: number;
    rahbariyat: number;
  };
}

export interface FanReaction {
  username: string;
  avatarColor: string;
  comment: string;
}

export interface MatchPreview {
  opponent: string;
  difficulty: "Oson" | "O'rtacha" | "Qiyin";
}

export interface TurnData {
  crisisTitle: string;
  crisisDescription: string;
  journalistQuestion: string;
  options: GameOption[];
  fanReactions: FanReaction[];
  pressHeadline: string;
  matchPreview?: MatchPreview;
}

export interface HistoryItem {
  turnIndex: number;
  crisisTitle: string;
  selectedOptionText: string;
  selectedOptionId: 'A' | 'B' | 'C' | 'D';
  metricsBefore: Metrics;
  metricsAfter: Metrics;
}

export interface GameState {
  clubName: string;
  managerName: string;
  turnIndex: number;
  metrics: Metrics;
  currentTurn: TurnData;
  history: HistoryItem[];
  gameOver: boolean;
  gameOverReason?: string;
  isAiDriven: boolean;
}
