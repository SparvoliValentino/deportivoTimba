import "./FormationSelector.css";

export default function FormationSelector({ formations, current, onSelect }) {
  return (
    <div className="formation-selector">
      <label>Seleccionar formación</label>
      <div className="formation-buttons">
        {formations.map((f) => (
          <button
            key={f.name}
            className={f.name === current.name ? "active" : ""}
            onClick={() => onSelect(f)}
          >
            {f.name}
          </button>
        ))}
      </div>
    </div>
  );
}
