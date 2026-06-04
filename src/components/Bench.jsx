import { useDroppable } from "@dnd-kit/core";
import "./Bench.css";

function BenchSlot({ id, player, onRemove }) {
  const { setNodeRef, isOver } = useDroppable({ id });

  return (
    <div
      ref={setNodeRef}
      className={`bench-slot ${isOver ? "over" : ""} ${player ? "occupied" : ""}`}
    >
      {player ? (
        <div className="bench-player" data-role={player.position.split("/")[0]}>
          <span className="player-number">{player.number}</span>
          <span className="player-name">{player.name}</span>
          <button
            className="remove-btn"
            onClick={() => onRemove(id)}
            title="Quitar del banco"
          >
            ×
          </button>
        </div>
      ) : (
        <span className="slot-label">{id}</span>
      )}
    </div>
  );
}

export default function Bench({ slots, assignedPlayers, onRemove }) {
  return (
    <div className="bench">
      <h3 className="bench-title">Banco</h3>
      <div className="bench-slots">
        {slots.map((slotId) => (
          <BenchSlot
            key={slotId}
            id={slotId}
            player={assignedPlayers[slotId]}
            onRemove={onRemove}
          />
        ))}
      </div>
    </div>
  );
}
