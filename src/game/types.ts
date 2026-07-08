export type NodeId = string;
export type AssetPath = string;
export type EvidenceId = string;
export type KeywordId = string;
export type FlagId = string;

export type NodeKind = "dialogue" | "choice" | "hub" | "phone" | "cg" | "ending";

export type CharacterPlacement = "left" | "center" | "right";

export interface CharacterRender {
  id: string;
  name: string;
  sprite: AssetPath;
  placement: CharacterPlacement;
  active?: boolean;
}

export interface GrantSet {
  evidence?: EvidenceId[];
  keywords?: KeywordId[];
  flags?: FlagId[];
}

export interface ChoiceOption {
  label: string;
  next: NodeId;
  description?: string;
  icon?: "phone" | "search" | "notebook" | "map" | "arrow";
  costAction?: boolean;
  costSpecialCall?: boolean;
  grants?: GrantSet;
  disabledWhenNoActions?: boolean;
}

export interface PhonePanel {
  mode: "incoming" | "dial" | "static";
  number?: string;
  status?: string;
}

export interface GameNode {
  id: NodeId;
  kind: NodeKind;
  title?: string;
  background?: AssetPath;
  cg?: AssetPath;
  overlays?: AssetPath[];
  characters?: CharacterRender[];
  speaker?: string;
  text: string[];
  phone?: PhonePanel;
  choices?: ChoiceOption[];
  next?: NodeId;
  grants?: GrantSet;
  setPhase?: GamePhase;
  resetActions?: number;
}

export type GamePhase = "Prologue" | "Mon-AM" | "Mon-Day" | "Mon-Night" | "Loop-Notice";

export interface EvidenceDefinition {
  id: EvidenceId;
  name: string;
  type: "physical" | "document" | "call" | "memory" | "keyword";
  description: string;
}

export interface GameState {
  nodeId: NodeId;
  loop: number;
  day: "Mon";
  phase: GamePhase;
  actionsRemaining: number;
  specialCallsRemaining: number;
  evidenceIds: EvidenceId[];
  keywordIds: KeywordId[];
  flags: FlagId[];
  visitedNodeIds: NodeId[];
}
