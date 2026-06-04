import { useState } from "react";
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
  rectIntersection,
} from "@dnd-kit/core";
import { PLAYERS } from "./data/players";
import { FORMATIONS } from "./data/formations";
import Login from "./components/Login";
import Pitch from "./components/Pitch";
import PlayerList from "./components/PlayerList";
import FormationSelector from "./components/FormationSelector";
import Bench from "./components/Bench";
import PlayerPickerModal from "./components/PlayerPickerModal";
import "./App.css";

const BENCH_SLOTS = ["BANCO-0", "BANCO-1", "BANCO-2", "BANCO-3", "BANCO-4", "BANCO-5", "BANCO-6"];

function App() {
  const [authenticated, setAuthenticated] = useState(false);
  const [currentFormation, setCurrentFormation] = useState(FORMATIONS[0]);
  const [assignedPlayers, setAssignedPlayers] = useState({});
  const [activePlayer, setActivePlayer] = useState(null);
  const [pickerZone, setPickerZone] = useState(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 },
    })
  );

  if (!authenticated) {
    return <Login onLogin={() => setAuthenticated(true)} />;
  }

  const assignedPlayerIds = new Set(
    Object.values(assignedPlayers).map((p) => p?.id).filter(Boolean)
  );

  const handleDragStart = (event) => {
    const player = PLAYERS.find((p) => p.id === event.active.id);
    setActivePlayer(player);
  };

  const handleDragEnd = (event) => {
    const { over, active } = event;
    setActivePlayer(null);

    if (!over) return;

    const player = PLAYERS.find((p) => p.id === active.id);
    if (!player) return;

    const overId = String(over.id);

    if (overId.includes("-")) {
      setAssignedPlayers((prev) => {
        const cleaned = Object.fromEntries(
          Object.entries(prev).filter(([, p]) => p?.id !== player.id)
        );
        return { ...cleaned, [overId]: player };
      });
    }
  };

  const handleRemove = (zoneId) => {
    setAssignedPlayers((prev) => {
      const next = { ...prev };
      delete next[zoneId];
      return next;
    });
  };

  const handleEmptySlotTap = (zoneId) => {
    setPickerZone(zoneId);
  };

  const handlePickerSelect = (player) => {
    if (!pickerZone) return;
    setAssignedPlayers((prev) => {
      const cleaned = Object.fromEntries(
        Object.entries(prev).filter(([, p]) => p?.id !== player.id)
      );
      return { ...cleaned, [pickerZone]: player };
    });
    setPickerZone(null);
  };

  const availablePlayers = PLAYERS.filter((p) => !assignedPlayerIds.has(p.id));

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={rectIntersection}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="app">
        <header>
          <h1>Deportivo Timba</h1>
        </header>

        <main className="layout">
          <section className="field-section">
            <Pitch
              formation={currentFormation}
              assignedPlayers={assignedPlayers}
              onRemove={handleRemove}
              onEmptySlotTap={handleEmptySlotTap}
            />
            <Bench
              slots={BENCH_SLOTS}
              assignedPlayers={assignedPlayers}
              onRemove={handleRemove}
              onEmptySlotTap={handleEmptySlotTap}
            />
          </section>

          <aside className="sidebar">
            <FormationSelector
              formations={FORMATIONS}
              current={currentFormation}
              onSelect={setCurrentFormation}
            />
            <PlayerList
              players={PLAYERS}
              assignedPlayerIds={assignedPlayerIds}
            />
          </aside>
        </main>

        <DragOverlay>
          {activePlayer ? (
            <div
              className="drag-overlay"
              data-role={activePlayer.position.split("/")[0]}
            >
              <span className="player-number">{activePlayer.number}</span>
              <span>{activePlayer.name}</span>
            </div>
          ) : null}
        </DragOverlay>
      </div>

      {pickerZone && (
        <PlayerPickerModal
          players={availablePlayers}
          onSelect={handlePickerSelect}
          onClose={() => setPickerZone(null)}
        />
      )}
    </DndContext>
  );
}

export default App;
