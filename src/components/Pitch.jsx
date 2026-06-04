import { useDroppable } from "@dnd-kit/core";
import "./Pitch.css";

const ROLE_LABELS = {
  GK: "ARQ",
  DEF: "ZAG",
  MID: "MED",
  FWD: "DEL",
};

function DropZone({ id, x, y, player, onRemove }) {
  const { setNodeRef, isOver } = useDroppable({ id });

  return (
    <div
      ref={setNodeRef}
      style={{ left: `${x}%`, top: `${y}%` }}
      className={`drop-zone ${isOver ? "over" : ""} ${player ? "occupied" : ""}`}
    >
      {player ? (
        <div className="player-chip" data-role={player.position}>
          <span className="player-number">{player.number}</span>
          <span className="player-name">{player.name}</span>
          <button
            className="remove-btn"
            onClick={() => onRemove(id)}
            title="Quitar jugador"
          >
            ×
          </button>
        </div>
      ) : (
        <span className="position-hint">{ROLE_LABELS[id.split("-")[0]]}</span>
      )}
    </div>
  );
}

export default function Pitch({ formation, assignedPlayers, onRemove }) {
  return (
    <div className="pitch-wrapper">
      <svg
        viewBox="0 0 100 110"
        className="pitch-svg"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Fondo verde completo */}
        <rect x="0" y="0" width="100" height="110" fill="#2d8a3e" />

        {/* Linha media */}
        <line x1="0" y1="55" x2="100" y2="55" stroke="#fff" strokeWidth="0.4" opacity="0.5" />

        {/* Circulo central */}
        <circle cx="50" cy="55" r="10" fill="none" stroke="#fff" strokeWidth="0.35" opacity="0.5" />
        <circle cx="50" cy="55" r="0.8" fill="#fff" opacity="0.5" />

        {/* Área grande superior (y=2 a y=22) */}
        <rect x="18" y="2" width="64" height="22" fill="none" stroke="#fff" strokeWidth="0.4" opacity="0.5" />
        {/* Área grande inferior (y=86 a y=108) */}
        <rect x="18" y="86" width="64" height="22" fill="none" stroke="#fff" strokeWidth="0.4" opacity="0.5" />

        {/* Área chica superior */}
        <rect x="32" y="2" width="36" height="9" fill="none" stroke="#fff" strokeWidth="0.35" opacity="0.5" />
        {/* Punto penal superior */}
        <circle cx="50" cy="15" r="0.5" fill="#fff" opacity="0.5" />
        {/* Punto de arco superior */}
        <path d="M 35 22 A 15 15 0 0 1 65 22" fill="none" stroke="#fff" strokeWidth="0.35" opacity="0.5" />

        {/* Área chica inferior */}
        <rect x="32" y="99" width="36" height="9" fill="none" stroke="#fff" strokeWidth="0.35" opacity="0.5" />
        {/* Punto penal inferior */}
        <circle cx="50" cy="95" r="0.5" fill="#fff" opacity="0.5" />
        {/* Punto de arco inferior */}
        <path d="M 35 88 A 15 15 0 0 0 65 88" fill="none" stroke="#fff" strokeWidth="0.35" opacity="0.5" />

        {/* Punto penal (11m del arco) - ambos extremos */}
        <circle cx="50" cy="11" r="0.5" fill="#fff" opacity="0.5" />
        <circle cx="50" cy="99" r="0.5" fill="#fff" opacity="0.5" />

        {/* Líneas laterales */}
        <line x1="2" y1="0" x2="2" y2="110" stroke="#fff" strokeWidth="0.5" opacity="0.3" />
        <line x1="98" y1="0" x2="98" y2="110" stroke="#fff" strokeWidth="0.5" opacity="0.3" />
      </svg>

      <div className="positions-overlay">
        {formation.positions.map((pos, i) => {
          const zoneId = `${pos.role}-${i}`;
          return (
            <DropZone
              key={zoneId}
              id={zoneId}
              x={pos.x}
              y={pos.y}
              player={assignedPlayers[zoneId]}
              onRemove={onRemove}
            />
          );
        })}
      </div>
    </div>
  );
}
