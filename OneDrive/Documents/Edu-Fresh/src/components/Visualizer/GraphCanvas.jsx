import React from "react";

const GraphCanvas = ({ graph, activeNode, isDirected = true }) => {
  const nodes = Object.keys(graph);
  
  // Calculate positions in a circle based on index
  const radius = 140;
  const centerX = 200;
  const centerY = 180;

  const nodePositions = {};
  nodes.forEach((node, index) => {
    const angle = (index / nodes.length) * 2 * Math.PI - Math.PI / 2; // Offset to start at top
    nodePositions[node] = {
      x: centerX + radius * Math.cos(angle),
      y: centerY + radius * Math.sin(angle),
    };
  });

  // Track drawn undirected edges to prevent drawing duplicate reverse lines visually
  const drawnUndirectedEdges = new Set();

  return (
    <div className="p-6 bg-slate-900 border border-slate-800 rounded-xl flex flex-col items-center min-h-[450px] relative justify-center">
      <div className="flex gap-2 items-center mb-6 self-start bg-slate-950 px-4 py-2 rounded-lg border border-slate-800 absolute top-6 left-6 z-20 shadow-md">
        <span className="w-3 h-3 rounded-full bg-yellow-400 shadow-[0_0_8px_rgba(250,204,21,0.6)] animate-pulse"></span>
        <span className="text-xs text-gray-400 font-mono tracking-wider font-bold">Active Graph Node</span>
      </div>

      <div className="absolute top-6 right-6 z-20 flex flex-col items-end">
         <span className={`px-3 py-1 rounded-md text-[10px] font-mono font-bold uppercase tracking-widest shadow ${isDirected ? "bg-indigo-900/50 text-indigo-400 border border-indigo-700/50" : "bg-emerald-900/50 text-emerald-400 border border-emerald-700/50"}`}>
            {isDirected ? "Directed Layout" : "Undirected Layout"}
         </span>
      </div>

      {nodes.length === 0 ? (
        <div className="flex flex-col items-center justify-center mt-12 opacity-50">
           <svg className="w-16 h-16 text-slate-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5" /></svg>
           <div className="text-gray-400 font-medium font-mono text-sm">Graph memory buffer empty. Initialize nodes to render.</div>
        </div>
      ) : (
        <svg width="400" height="380" className="mt-8 z-10 overflow-visible drop-shadow-2xl">
          {/* Define Arrowhead marker */}
          <defs>
            <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="24" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill="#0891b2" />
            </marker>
          </defs>

          {/* Draw Edges */}
          {nodes.map((node) =>
            graph[node].map((neighborData, idx) => {
              const neighbor = typeof neighborData === "object" ? neighborData.node : neighborData;
              const weight = typeof neighborData === "object" ? neighborData.weight : null;
              
              if (!nodePositions[node] || !nodePositions[neighbor]) return null;
              
              // If undirected, check if we've already drawn the structural line
              if (!isDirected) {
                 const edgeId = [node, neighbor].sort().join("-");
                 if (drawnUndirectedEdges.has(edgeId)) return null;
                 drawnUndirectedEdges.add(edgeId);
              }

              const startX = nodePositions[node].x;
              const startY = nodePositions[node].y;
              const endX = nodePositions[neighbor].x;
              const endY = nodePositions[neighbor].y;

              const midX = (startX + endX) / 2;
              const midY = (startY + endY) / 2;

              return (
                <g key={`${node}-${neighbor}-${idx}`}>
                  <line
                    x1={startX}
                    y1={startY}
                    x2={endX}
                    y2={endY}
                    stroke="#0891b2" // cyan-600
                    strokeWidth="3"
                    className="transition-all duration-300"
                    markerEnd={isDirected ? "url(#arrowhead)" : ""}
                  />
                  {weight && (
                    <g transform={`translate(${midX}, ${midY})`}>
                       <rect x="-12" y="-12" width="24" height="24" fill="#0f172a" rx="4" stroke="#334155" strokeWidth="1" />
                       <text x="0" y="4" fill="#facc15" fontSize="12" fontWeight="bold" textAnchor="middle" className="font-mono">
                         {weight}
                       </text>
                    </g>
                  )}
                </g>
              );
            })
          )}

          {/* Draw Nodes */}
          {nodes.map((node) => {
            const isActive = activeNode === node;
            const pos = nodePositions[node];
            return (
              <g key={node} className="transition-all duration-300 cursor-pointer">
                <circle
                  cx={pos.x}
                  cy={pos.y}
                  r="22"
                  fill={isActive ? "#facc15" : "#1e293b"} // yellow-400 or slate-800
                  stroke={isActive ? "#fef08a" : "#06b6d4"} // yellow-200 or cyan-500
                  strokeWidth={isActive ? "4" : "3"}
                  className={isActive ? "shadow-[0_0_20px_rgba(250,204,21,0.8)] drop-shadow-[0_0_15px_rgba(250,204,21,0.8)]" : ""}
                />
                <text
                  x={pos.x}
                  y={pos.y}
                  textAnchor="middle"
                  dy=".3em"
                  fill={isActive ? "#020617" : "#ffffff"} // slate-950 or white
                  fontSize="16"
                  fontWeight="bold"
                  className="font-mono pointer-events-none select-none"
                >
                  {node}
                </text>
              </g>
            );
          })}
        </svg>
      )}
    </div>
  );
};

export default GraphCanvas;