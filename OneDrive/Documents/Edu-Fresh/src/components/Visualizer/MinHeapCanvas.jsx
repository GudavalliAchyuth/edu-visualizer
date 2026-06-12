import React from "react";

const MinHeapCanvas = ({ heap, activeIndex }) => {
  // Utility to format hierarchical coordinate rows visually representing a heap mapping
  const renderTree = () => {
    if (!heap || heap.length === 0) {
      return <div className="text-gray-400 font-medium">Heap is currently empty.</div>;
    }

    const levels = Math.floor(Math.log2(heap.length)) + 1;
    const rows = [];

    for (let i = 0; i < levels; i++) {
      const levelNodes = [];
      const startIdx = Math.pow(2, i) - 1;
      const endIdx = Math.min(Math.pow(2, i + 1) - 1, heap.length);

      for (let j = startIdx; j < endIdx; j++) {
        levelNodes.push(
          <div key={j} className="flex flex-col items-center">
            <div
              className={`w-12 h-12 rounded-full border-2 flex items-center justify-center font-bold shadow-lg transition-colors duration-300 ${
                activeIndex === j
                  ? "bg-yellow-400 border-yellow-200 text-slate-950 scale-110 shadow-yellow-500/50"
                  : "bg-slate-800 border-cyan-500 text-white"
              }`}
            >
              {heap[j]}
            </div>
            <span className="text-[10px] text-gray-500 mt-1 font-mono">[{j}]</span>
          </div>
        );
      }

      rows.push(
        <div key={i} className="flex justify-center gap-12 w-full mt-6 relative">
          {levelNodes}
        </div>
      );
    }

    return rows;
  };

  return (
    <div className="p-6 bg-slate-900 border border-slate-800 rounded-xl flex flex-col items-center overflow-x-auto min-h-[300px]">
      <div className="flex gap-2 items-center mb-6 self-start bg-slate-950 px-4 py-2 rounded-lg border border-slate-800">
        <span className="w-3 h-3 rounded-full bg-yellow-400 shadow-[0_0_8px_rgba(250,204,21,0.6)]"></span>
        <span className="text-xs text-gray-400 font-mono tracking-wider">Active Evaluation Node</span>
      </div>
      
      <div className="flex flex-col items-center w-full pb-8">
        {renderTree()}
      </div>
      
      <div className="mt-auto pt-6 border-t border-slate-800 w-full">
        <h4 className="text-sm font-bold text-cyan-400 uppercase tracking-wider mb-2">Linear Array Mapping</h4>
        <div className="flex flex-wrap gap-2 font-mono text-sm">
          {heap.map((val, idx) => (
            <div
              key={idx}
              className={`px-3 py-1.5 rounded transition-all ${
                activeIndex === idx
                  ? "bg-yellow-400 text-slate-950 font-bold scale-110"
                  : "bg-slate-800 text-slate-300 border border-slate-700"
              }`}
            >
              {val}
            </div>
          ))}
          {heap.length === 0 && <span className="text-gray-500 text-xs">No elements in array memory.</span>}
        </div>
      </div>
    </div>
  );
};

export default MinHeapCanvas;