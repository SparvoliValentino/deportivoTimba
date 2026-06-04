import "./PlayerPickerModal.css";

const ROLE_LABELS = {
  ARQ: "Arquero",
  DEF: "Defensor",
  EXT: "Extremo",
  MID: "Mediocampista",
  DEL: "Delantero",
};

const ROLE_ORDER = ["ARQ", "DEF", "EXT", "MID", "DEL"];

export default function PlayerPickerModal({ players, onSelect, onClose }) {
  const available = players || [];

  // Group by primary position
  const grouped = {};
  ROLE_ORDER.forEach((r) => (grouped[r] = []));
  available.forEach((p) => {
    const primary = p.position.split("/")[0];
    if (grouped[primary]) grouped[primary].push(p);
  });

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Seleccionar jugador</h2>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        <div className="modal-body">
          {available.length === 0 ? (
            <p className="no-players">No hay jugadores disponibles</p>
          ) : (
            ROLE_ORDER.map((role) => {
              const players = grouped[role];
              if (!players || players.length === 0) return null;
              return (
                <div key={role} className="role-group">
                  <h3 className="role-label">{ROLE_LABELS[role]}</h3>
                  <div className="role-players">
                    {players.map((p) => (
                      <button
                        key={p.id}
                        className="player-btn"
                        data-role={role}
                        onClick={() => onSelect(p)}
                      >
                        <span className="player-btn-number">{p.number}</span>
                        <span className="player-btn-name">{p.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
