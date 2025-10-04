import React from "react";

export const DraggableNode = ({ type, label }) => {
  const onDragStart = (event, nodeType) => {
    const appData = { nodeType };
    event.target.style.cursor = "grabbing";
    event.dataTransfer.setData(
      "application/reactflow",
      JSON.stringify(appData)
    );
    event.dataTransfer.effectAllowed = "move";
  };

  return (
    <div
      className="cursor-grab select-none px-6 py-3 rounded-xl
                 bg-gradient-to-r from-slate-700 to-slate-900
                 text-white font-medium tracking-wide
                 shadow-md hover:shadow-lg hover:scale-105
                 active:scale-95 transition-transform duration-200
                 ease-out flex items-center justify-center"
      onDragStart={(event) => onDragStart(event, type)}
      onDragEnd={(event) => (event.target.style.cursor = "grab")}
      draggable
    >
      {label}
    </div>
  );
};
