import { gameNodes, initialNodeId } from "./content";
import type { ChoiceOption, GameNode, GameState, GrantSet } from "./types";

const STORAGE_KEY = "seventh-day-call-save-v1";

export type GameAction =
  | { type: "ADVANCE" }
  | { type: "CHOOSE"; choice: ChoiceOption }
  | { type: "RESET" }
  | { type: "LOAD"; state: GameState };

export const initialGameState: GameState = {
  nodeId: initialNodeId,
  loop: 1,
  day: "Mon",
  phase: "Prologue",
  actionsRemaining: 3,
  specialCallsRemaining: 3,
  evidenceIds: [],
  keywordIds: [],
  flags: [],
  visitedNodeIds: [initialNodeId]
};

function uniquePush(values: string[], additions: string[] | undefined): string[] {
  if (!additions?.length) {
    return values;
  }
  return Array.from(new Set([...values, ...additions]));
}

function applyGrants(state: GameState, grants?: GrantSet): GameState {
  if (!grants) {
    return state;
  }
  return {
    ...state,
    evidenceIds: uniquePush(state.evidenceIds, grants.evidence),
    keywordIds: uniquePush(state.keywordIds, grants.keywords),
    flags: uniquePush(state.flags, grants.flags)
  };
}

function enterNode(state: GameState, nodeId: string): GameState {
  const node = gameNodes[nodeId];
  if (!node) {
    return state;
  }

  let nextState: GameState = {
    ...state,
    nodeId,
    visitedNodeIds: uniquePush(state.visitedNodeIds, [nodeId])
  };

  if (node.setPhase) {
    nextState = { ...nextState, phase: node.setPhase };
  }

  if (typeof node.resetActions === "number") {
    nextState = { ...nextState, actionsRemaining: node.resetActions };
  }

  nextState = applyGrants(nextState, node.grants);
  return nextState;
}

export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case "ADVANCE": {
      const node = gameNodes[state.nodeId];
      if (!node?.next) {
        return state;
      }
      return enterNode(state, node.next);
    }
    case "CHOOSE": {
      const { choice } = action;
      if (choice.costAction && state.actionsRemaining <= 0) {
        return state;
      }
      if (choice.costSpecialCall && state.specialCallsRemaining <= 0) {
        return state;
      }

      let nextState = applyGrants(state, choice.grants);
      nextState = {
        ...nextState,
        actionsRemaining: choice.costAction ? Math.max(0, nextState.actionsRemaining - 1) : nextState.actionsRemaining,
        specialCallsRemaining: choice.costSpecialCall
          ? Math.max(0, nextState.specialCallsRemaining - 1)
          : nextState.specialCallsRemaining
      };
      return enterNode(nextState, choice.next);
    }
    case "RESET":
      clearSavedGame();
      return initialGameState;
    case "LOAD":
      return action.state;
    default:
      return state;
  }
}

export function getCurrentNode(state: GameState): GameNode {
  return gameNodes[state.nodeId] ?? gameNodes[initialNodeId];
}

export function saveGame(state: GameState): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function loadGame(): GameState | null {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return null;
  }
  try {
    const parsed = JSON.parse(raw) as GameState;
    if (!parsed.nodeId || !gameNodes[parsed.nodeId]) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function clearSavedGame(): void {
  localStorage.removeItem(STORAGE_KEY);
}
