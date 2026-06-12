import React from "react";

const PathfindingCanvas = ({ grid, toggleWall, currentCell, frontier, parentMap }) => {
  
  const getCellClasses = (r, c, cellType) => {
    let classes = "w-8 h-8 sm:w-10 sm:h-10 border border-slate-800/80 transition-all duration-200 cursor-pointer flex items-center justify-center font-mono text-[10px] font-bold ";
    
    // Highlight the active node being currently evaluated
    if (currentCell && currentCell[0] === r && currentCell[1] === c) {
      return classes + "bg-yellow-400 scale-110 z-20 shadow-[0_0_15px_rgba(250,204,21,0.8)] text-slate-900 rounded border-yellow-200";
    }
    
    // Highlight frontier queue items
    const isFrontier = frontier?.some(f => f[0] === r && f[1] === c);
    if (isFrontier && cellType !== "start" && cellType !== "end" && cellType !== "path") {
      return classes + "bg-slate-700 border-yellow-500/50 shadow-inner text-yellow-500/50";
    }

    // Process cell string statuses
    switch (cellType) {
      case "start": return classes + "bg-green-500 shadow-[0_0_15px_rgba(74,222,128,0.6)] rounded text-slate-900 z-10 scale-105 border-green-300";
      case "end": return classes + "bg-pink-500 shadow-[0_0_15px_rgba(236,72,153,0.6)] rounded text-slate-900 z-10 scale-105 border-pink-300";
      case "wall": return classes + "bg-slate-700 scale-95 rounded-sm shadow-inner text-transparent";
      case "weight": return classes + "bg-slate-800 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjMzgxYzJiIiAvPgo8L3N2Zz4=')] text-cyan-200 border-cyan-900/50"; 
      case "visited": return classes + "bg-cyan-900/40 border-cyan-800/50 text-cyan-600/30";
      case "path": return classes + "bg-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.7)] rounded z-10 scale-105 border-cyan-200 text-slate-900";
      default: return classes + "bg-slate-950 hover:bg-slate-800 text-slate-800";
    }
  };

  if (!grid || grid.length === 0) return null; // Failsafe

  return (
    <div className="p-6 bg-slate-900 border border-slate-800 rounded-xl flex flex-col items-center min-h-[400px]">
      
      {/* Legend Map */}
      <div className="flex flex-wrap gap-5 items-center mb-8 bg-slate-950 px-5 py-3 rounded-xl border border-slate-800 w-full overflow-x-auto text-xs font-mono shadow-md">
        <div className="flex items-center gap-2"><span className="w-3.5 h-3.5 bg-green-500 rounded shadow-[0_0_5px_rgba(74,222,128,0.6)]"></span> Start</div>
        <div className="flex items-center gap-2"><span className="w-3.5 h-3.5 bg-pink-500 rounded shadow-[0_0_5px_rgba(236,72,153,0.6)]"></span> Target</div>
        <div className="flex items-center gap-2"><span className="w-3.5 h-3.5 bg-slate-700 rounded shadow-inner"></span> Wall Block</div>
        <div className="flex items-center gap-2"><span className="w-3.5 h-3.5 bg-slate-800 border border-cyan-900/50 rounded flex items-center justify-center text-[8px] text-cyan-200">W</span> Heavy Terrain</div>
        <div className="flex items-center gap-2"><span className="w-3.5 h-3.5 bg-cyan-400 rounded shadow-[0_0_5px_rgba(34,211,238,0.6)]"></span> Found Path</div>
        <div className="flex items-center gap-2"><span className="w-3.5 h-3.5 bg-yellow-400 rounded shadow-[0_0_5px_rgba(250,204,21,0.6)]"></span> Scanning</div>
      </div>

      {/* Grid Canvas */}
      <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 shadow-2xl inline-block">
        {grid.map((row, rIdx) => (
          <div key={`row-${rIdx}`} className="flex">
            {row.map((cell, cIdx) => {
               // Safely extract type if cell is an object (for weights)
               const cellType = typeof cell === "object" ? cell.type : cell;
               const cellCost = typeof cell === "object" ? cell.cost : null;
               
               return (
                <div
                  key={`cell-${rIdx}-${cIdx}`}
                  onClick={() => toggleWall(rIdx, cIdx)}
                  className={getCellClasses(rIdx, cIdx, cellType)}
                  title={`Coordinate: [${rIdx}, ${cIdx}]`}
                >
                   {/* Render cost number inside the block if it's a weight block */}
                   {cellType === "weight" ? cellCost : ""}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};

export default PathfindingCanvas;