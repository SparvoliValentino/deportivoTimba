import { useDraggable } from "@dnd-kit/core";
import "./PlayerList.css";

function DraggablePlayer({ player }) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: player.id,
    data: player,
  });

  return (
    <div
      ref={setNodeRef}
      className={`player-card ${isDragging ? "dragging" : ""}`}
      data-role={player.position}
      {...listeners}
      {...attributes}
    >
      <span className="player-number">{player.number}</span>
      <span className="player-name">{player.name}</span>
      <span className="player-role">{player.position}</span>
    </div>
  );
}

export default function PlayerList({ players, assignedPlayerIds }) {
  const available = players.filter((p) => !assignedPlayerIds.has(p.id));

  return (
    <div className="player-list">
      <h3>Jugadores</h3>
      {available.length === 0 ? (
        <p className="all-assigned">Todos los jugadores fueron asignados</p>
      ) : (
        <div className="players-grid">
          {available.map((p) => (
            <DraggablePlayer key={p.id} player={p} />
          ))}
        </div>
      )}
    </div>
  );
}
