import { useDroppable } from "@dnd-kit/core";
import "./Bench.css";

function BenchSlot({ id, player, onRemove, onTap }) {
  const { setNodeRef, isOver } = useDroppable({ id });

  const handleClick = () => {
    if (!player && onTap) {
      onTap(id);
    }
  };

  return (
    <div
      ref={setNodeRef}
      className={`bench-slot ${isOver ? "over" : ""} ${player ? "occupied" : ""}`}
      onClick={handleClick}
    >
      {player ? (
        <div className="bench-player" data-role={player.position.split("/")[0]}>
          <span className="player-number">{player.number}</span>
          <span className="player-name">{player.name}</span>
          <button
            className="remove-btn"
            onClick={(e) => {
              e.stopPropagation();
              onRemove(id);
            }}
            title="Quitar del banco"
          >
            ×
          </button>
        </div>
      ) : (
        <span className="slot-label">+</span>
      )}
    </div>
  );
}

export default function Bench({ slots, assignedPlayers, onRemove, onEmptySlotTap }) {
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
            onTap={onEmptySlotTap}
          />
        ))}
      </div>
    </div>
  );
}
