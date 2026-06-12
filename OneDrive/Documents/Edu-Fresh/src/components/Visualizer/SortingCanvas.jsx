import React, { useState } from "react";

const SortingCanvas = ({ array, active }) => {
  const [viewMode, setViewMode] = useState("bars"); // "bars" or "array"
  // Calculate max value for relative height scaling (minimum 100 for visual padding)
  const maxVal = Math.max(...array, 100);

  // Helper to draw a curved SVG arrow between two active indices in array mode
  const renderSwapArrow = () => {
    if (viewMode !== "array" || !active || active.length < 2) return null;
    
    // Sort indices to draw from left to right
    const [idx1, idx2] = [...active].sort((a, b) => a - b);
    
    // Box width = 64px, Gap = 16px. Total unit step = 80px.
    const boxCenter = 32;
    const unitStep = 80; 
    
    const startX = (idx1 * unitStep) + boxCenter;
    const endX = (idx2 * unitStep) + boxCenter;
    const distance = endX - startX;
    
    // Height of the curve depends on the distance
    const curveHeight = Math.min(distance / 2, 80);

    return (
      <svg className="absolute top-[-60px] left-0 w-full h-[60px] overflow-visible pointer-events-none z-20">
        <defs>
          <marker id="arrowhead" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#facc15" />
          </marker>
        </defs>
        <path
          d={`M ${startX} 50 Q ${(startX + endX) / 2} ${50 - curveHeight * 2} ${endX} 50`}
          fill="none"
          stroke="#facc15"
          strokeWidth="3"
          strokeDasharray="4 4"
          markerEnd="url(#arrowhead)"
          markerStart="url(#arrowhead)"
          className="animate-pulse drop-shadow-[0_0_8px_rgba(250,204,21,0.8)]"
        />
        <text x={(startX + endX) / 2} y={40 - curveHeight} fill="#facc15" fontSize="12" fontWeight="bold" textAnchor="middle" className="font-mono bg-slate-900">
          Comparing / Swapping
        </text>
      </svg>
    );
  };

  return (
    <div className="p-6 bg-slate-900 border border-slate-800 rounded-xl flex flex-col items-center overflow-x-auto min-h-[380px] relative">
      
      {/* View Toggle Controls */}
      <div className="flex gap-2 items-center mb-6 self-start bg-slate-950 p-1.5 rounded-lg border border-slate-800 absolute top-6 left-6 z-30 shadow-md">
        <button 
          onClick={() => setViewMode("bars")}
          className={`px-4 py-1.5 rounded font-bold text-xs uppercase tracking-wider transition-colors ${viewMode === "bars" ? "bg-indigo-600 text-white shadow" : "text-gray-400 hover:text-white"}`}
        >
          📊 Bar View
        </button>
        <button 
          onClick={() => setViewMode("array")}
          className={`px-4 py-1.5 rounded font-bold text-xs uppercase tracking-wider transition-colors ${viewMode === "array" ? "bg-indigo-600 text-white shadow" : "text-gray-400 hover:text-white"}`}
        >
          [ ] Array View
        </button>
      </div>

      {viewMode === "bars" ? (
        // Classic Bar Histogram View (Matches your uploaded image)
        <div className="flex items-end justify-center gap-2 h-64 w-full mt-20 pb-2 transition-all duration-500">
          {array.map((val, idx) => {
            const isActive = active && active.includes(idx);
            const heightPercent = (val / maxVal) * 100;
            
            return (
              <div
                key={idx}
                style={{ height: `${heightPercent}%` }}
                className={`w-14 flex items-start justify-center pt-3 rounded-t-sm transition-all duration-200 shrink-0 ${
                  isActive
                    ? "bg-yellow-400 shadow-[0_0_15px_rgba(250,204,21,0.5)] z-10 scale-y-105 origin-bottom"
                    : "bg-blue-500 hover:bg-blue-400"
                }`}
              >
                <span className={`text-sm font-mono font-bold ${isActive ? "text-slate-900" : "text-white"}`}>
                  {val}
                </span>
              </div>
            );
          })}
        </div>
      ) : (
        // Contiguous Array Block View with Swap Arrows
        <div className="flex flex-col items-center justify-center h-64 w-full mt-20 relative">
          <div className="relative flex justify-start pl-8">
             {renderSwapArrow()}
             <div className="flex gap-4 relative z-10">
               {array.map((val, idx) => {
                 const isActive = active && active.includes(idx);
                 return (
                   <div key={idx} className="flex flex-col items-center shrink-0">
                     <div
                       className={`w-16 h-16 flex items-center justify-center font-bold font-mono text-lg rounded-lg transition-all duration-300 border-2 ${
                         isActive
                           ? "bg-yellow-400 border-yellow-200 text-slate-950 scale-110 shadow-[0_0_15px_rgba(250,204,21,0.6)] z-20"
                           : "bg-blue-600 border-blue-400 text-white shadow-lg z-10"
                       }`}
                     >
                       {val}
                     </div>
                     <span className="text-xs text-gray-500 mt-3 font-mono font-bold">[{idx}]</span>
                   </div>
                 );
               })}
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SortingCanvas;