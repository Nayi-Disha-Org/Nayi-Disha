import React, { useState } from "react";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import PortalLayout from "../../components/PortalLayout";

const BADGE_COLORS = {
  Physical: "bg-[#EDF5FF] text-[#226EC7] border-[#C5DDFB]",
  Cognitive: "bg-[#F3EFFF] text-[#6948E8] border-[#D6CBFA]",
  "Life Skill": "bg-[#ECF9F6] text-[#148275] border-[#BEE7DE]",
  Behavioral: "bg-[#FFF1EC] text-[#D64B2C] border-[#F6CFC2]",
  Morning: "bg-[#FFF7E6] text-[#C47D0E] border-[#F5DAA6]",
  Afternoon: "bg-[#FDF0F6] text-[#C03B78] border-[#F3C8DC]",
};

export default function IepArchitect() {
  const [columns, setColumns] = useState({
    goalBank: {
      name: "Clinical Macro-Goals (Bank)",
      items: [
        { id: "goal-1", content: "Improve Fine Motor Skills", badge: "Physical" },
        { id: "goal-2", content: "Increase Sustained Attention", badge: "Cognitive" },
        { id: "goal-3", content: "Independent Dressing", badge: "Life Skill" },
        { id: "goal-4", content: "Emotional Regulation", badge: "Behavioral" },
      ],
    },
    dailyRoutine: {
      name: "Aarav's Daily Routine (Home)",
      items: [
        { id: "task-1", content: "Buttoning Shirt (5 mins)", badge: "Morning" },
        { id: "task-2", content: "Sort Colored Blocks", badge: "Afternoon" },
      ],
    },
  });

  const [isSaving, setIsSaving] = useState(false);

  const onDragEnd = (result) => {
    const { source, destination } = result;
    if (!destination) return;
    if (source.droppableId === destination.droppableId && source.index === destination.index) return;

    const sourceColumn = source.droppableId;
    const destColumn = destination.droppableId;

    const sourceItems = [...columns[sourceColumn].items];
    const destItems = sourceColumn === destColumn ? sourceItems : [...columns[destColumn].items];

    const [removed] = sourceItems.splice(source.index, 1);
    destItems.splice(destination.index, 0, removed);

    setColumns({
      ...columns,
      [sourceColumn]: { ...columns[sourceColumn], items: sourceItems },
      [destColumn]: { ...columns[destColumn], items: destItems },
    });
  };

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      alert("Routine successfully synced to database!");
    }, 1000);
  };

  return (
    <PortalLayout
      title="IEP Routine Architect"
      subtitle="Drag and drop clinical macro-goals to build daily home routines."
      sectionLabel="Admin Dashboard"
      accent="admin"
      backTo="/?role=admin"
      maxWidth="max-w-6xl"
    >
      <div className="pt-panel p-5 mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="h-10 w-10 rounded-full bg-[#E86343] text-white flex items-center justify-center text-xs font-medium">
            AS
          </div>
          <div>
            <h2 className="text-base font-normal text-[#1b3147]">Aarav Sharma</h2>
            <p className="text-xs text-[#536373]">ID: 2748-XXXX-9812</p>
          </div>
        </div>
        <button
          onClick={handleSave}
          disabled={isSaving}
          className="inline-flex items-center justify-center px-5 py-2.5 text-sm rounded-md bg-[#1B998B] text-white hover:bg-[#148275] transition-colors disabled:opacity-50"
        >
          {isSaving ? "Syncing..." : "Save Routine Blueprint"}
        </button>
      </div>

      <DragDropContext onDragEnd={onDragEnd}>
        <div className="grid md:grid-cols-2 gap-6">
          {Object.entries(columns).map(([columnId, column]) => (
            <div
              key={columnId}
              className={`flex flex-col border rounded-md p-5 min-h-[460px] ${
                columnId === "goalBank"
                  ? "bg-[#EDF5FF] border-[#C5DDFB]"
                  : "bg-[#ECF9F6] border-[#BEE7DE]"
              }`}
            >
              <div className="flex justify-between items-center mb-5 pb-3 border-b border-black/10">
                <h3 className="text-sm font-medium text-[#1b3147]">{column.name}</h3>
                <span className="text-xs bg-white/80 px-2.5 py-0.5 rounded-full text-[#536373]">
                  {column.items.length} items
                </span>
              </div>

              <Droppable droppableId={columnId}>
                {(provided, snapshot) => (
                  <div
                    {...provided.droppableProps}
                    ref={provided.innerRef}
                    className={`flex-grow rounded-md p-1 transition-colors ${
                      snapshot.isDraggingOver ? "bg-white/70 border border-dashed border-[#1B3147]" : ""
                    }`}
                  >
                    {column.items.map((item, index) => (
                      <Draggable key={item.id} draggableId={item.id} index={index}>
                        {(provided, snapshot) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                            className={`p-4 mb-3 rounded-md border text-sm transition-colors ${
                              snapshot.isDragging
                                ? "bg-[#1B3147] text-white border-[#1B3147] shadow-lg"
                                : "bg-white text-[#1b3147] border-[#e4ded3] hover:border-[#1B3147]"
                            }`}
                          >
                            <div className="flex justify-between items-center gap-3">
                              <span>{item.content}</span>
                              <span
                                className={`text-xs px-2.5 py-0.5 rounded-full border ${
                                  snapshot.isDragging
                                    ? "border-white/30 text-white bg-white/10"
                                    : BADGE_COLORS[item.badge] || "border-[#e4ded3] bg-[#faf7f2] text-[#536373]"
                                }`}
                              >
                                {item.badge}
                              </span>
                            </div>
                          </div>
                        )}
                      </Draggable>
                    ))}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </div>
          ))}
        </div>
      </DragDropContext>
    </PortalLayout>
  );
}
