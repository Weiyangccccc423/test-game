import { useEffect, useMemo, useReducer, useState } from "react";
import type { CSSProperties, MouseEvent } from "react";
import {
  ArrowRight,
  BookOpen,
  MapPin,
  Phone,
  RotateCcw,
  Save,
  Search,
  Trash2
} from "lucide-react";
import { resolveAsset } from "./game/assets";
import { evidenceDefinitions } from "./game/content";
import { getCurrentNode, gameReducer, initialGameState, loadGame, saveGame } from "./game/reducer";
import type { ChoiceOption, EvidenceDefinition, GameNode, GameState } from "./game/types";

function choiceIcon(choice: ChoiceOption) {
  const icon = choice.icon ?? "arrow";
  if (icon === "phone") return <Phone size={18} />;
  if (icon === "search") return <Search size={18} />;
  if (icon === "notebook") return <BookOpen size={18} />;
  if (icon === "map") return <MapPin size={18} />;
  return <ArrowRight size={18} />;
}

function getEvidence(state: GameState): EvidenceDefinition[] {
  return evidenceDefinitions.filter((item) => state.evidenceIds.includes(item.id) || state.keywordIds.includes(item.id));
}

function Stage({ node }: { node: GameNode }) {
  const background = resolveAsset(node.cg ?? node.background);

  return (
    <div className={`stage stage-${node.kind}`}>
      {background ? <img className="stage-bg" src={background} alt="" /> : <div className="stage-black" />}
      <div className="stage-vignette" />
      {node.overlays?.map((overlay) => (
        <img key={overlay} className="stage-overlay" src={resolveAsset(overlay)} alt="" />
      ))}
      <div className="characters">
        {node.characters?.map((character) => (
          <img
            key={character.id}
            className={`character character-${character.placement} ${character.active === false ? "is-muted" : ""}`}
            src={resolveAsset(character.sprite)}
            alt={character.name}
          />
        ))}
      </div>
      {node.phone ? <PhoneLayer node={node} /> : null}
    </div>
  );
}

function PhoneLayer({ node }: { node: GameNode }) {
  return (
    <div className={`phone-layer phone-${node.phone?.mode}`}>
      <div className="phone-panel">
        <div className="phone-panel-header">
          <Phone size={18} />
          <span>{node.phone?.status ?? "通话中"}</span>
        </div>
        {node.phone?.number ? <div className="phone-number">{node.phone.number}</div> : null}
        <div className="waveform">
          {Array.from({ length: 22 }, (_, index) => (
            <i key={index} style={{ "--wave": `${24 + ((index * 17) % 48)}%` } as CSSProperties} />
          ))}
        </div>
      </div>
    </div>
  );
}

function StatusBar({ state }: { state: GameState }) {
  return (
    <div className="status-bar">
      <span>第 {state.loop} 周目</span>
      <span>周一</span>
      <span>{state.phase}</span>
      <span>行动 {state.actionsRemaining}/3</span>
      <span>特殊电话 {state.specialCallsRemaining}/3</span>
    </div>
  );
}

function DialoguePanel({
  node,
  state,
  onAdvance,
  onChoose
}: {
  node: GameNode;
  state: GameState;
  onAdvance: () => void;
  onChoose: (choice: ChoiceOption) => void;
}) {
  const hasChoices = Boolean(node.choices?.length);

  return (
    <div className="dialogue-panel">
      <div className="dialogue-meta">
        <span>{node.title ?? node.id}</span>
        <span>{node.id}</span>
      </div>
      {node.speaker ? <div className="speaker">{node.speaker}</div> : null}
      <div className="dialogue-text">
        {node.text.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
      {hasChoices ? (
        <div className="choice-grid">
          {node.choices?.map((choice) => {
            const disabled =
              (choice.disabledWhenNoActions && state.actionsRemaining <= 0) ||
              (choice.costSpecialCall && state.specialCallsRemaining <= 0);
            return (
              <button key={`${choice.label}-${choice.next}`} className="choice-button" disabled={disabled} onClick={() => onChoose(choice)}>
                {choiceIcon(choice)}
                <span>
                  <strong>{choice.label}</strong>
                  {choice.description ? <small>{choice.description}</small> : null}
                </span>
              </button>
            );
          })}
        </div>
      ) : (
        <button className="advance-button" onClick={onAdvance}>
          <span>继续</span>
          <ArrowRight size={18} />
        </button>
      )}
    </div>
  );
}

function Notebook({ evidence, onClose }: { evidence: EvidenceDefinition[]; onClose: () => void }) {
  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <aside className="notebook" onClick={(event: MouseEvent<HTMLElement>) => event.stopPropagation()}>
        <div className="notebook-header">
          <div>
            <span>线索笔记</span>
            <strong>{evidence.length} 条记录</strong>
          </div>
          <button onClick={onClose}>关闭</button>
        </div>
        <div className="evidence-list">
          {evidence.length === 0 ? (
            <p className="empty-note">尚未记录线索。</p>
          ) : (
            evidence.map((item) => (
              <article key={item.id} className={`evidence-card evidence-${item.type}`}>
                <span>{item.id}</span>
                <h3>{item.name}</h3>
                <p>{item.description}</p>
              </article>
            ))
          )}
        </div>
      </aside>
    </div>
  );
}

function App() {
  const [state, dispatch] = useReducer(gameReducer, initialGameState, () => loadGame() ?? initialGameState);
  const [notebookOpen, setNotebookOpen] = useState(false);
  const node = getCurrentNode(state);
  const evidence = useMemo(() => getEvidence(state), [state]);

  useEffect(() => {
    saveGame(state);
  }, [state]);

  return (
    <main className="app-shell">
      <section className="game-shell">
        <header className="top-bar">
          <div className="brand">
            <span>第七日来电</span>
            <small>垂直切片：序章 + 周一</small>
          </div>
          <div className="top-actions">
            <button title="线索笔记" onClick={() => setNotebookOpen(true)}>
              <BookOpen size={18} />
            </button>
            <button title="保存" onClick={() => saveGame(state)}>
              <Save size={18} />
            </button>
            <button title="重新开始" onClick={() => dispatch({ type: "RESET" })}>
              <RotateCcw size={18} />
            </button>
            <button title="清除存档" onClick={() => dispatch({ type: "RESET" })}>
              <Trash2 size={18} />
            </button>
          </div>
        </header>
        <StatusBar state={state} />
        <Stage node={node} />
        <DialoguePanel
          node={node}
          state={state}
          onAdvance={() => dispatch({ type: "ADVANCE" })}
          onChoose={(choice) => dispatch({ type: "CHOOSE", choice })}
        />
      </section>
      {notebookOpen ? <Notebook evidence={evidence} onClose={() => setNotebookOpen(false)} /> : null}
    </main>
  );
}

export default App;
