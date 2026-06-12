import React from "react";

const LinkedListCanvas = ({ nodes, activeIndex }) => {
  return (
    <div className="p-6 bg-slate-900 border border-slate-800 rounded-xl flex flex-col overflow-x-auto min-h-[300px] items-start justify-center">
      <div className="flex gap-2 items-center mb-10 bg-slate-950 px-4 py-2 rounded-lg border border-slate-800 absolute top-6 left-6">
        <span className="w-3 h-3 rounded-full bg-yellow-400 shadow-[0_0_8px_rgba(250,204,21,0.6)]"></span>
        <span className="text-xs text-gray-400 font-mono tracking-wider">Active Node Tracker</span>
      </div>

      {nodes.length === 0 ? (
        <div className="text-gray-400 font-medium w-full text-center">Linked List is currently empty.</div>
      ) : (
        <div className="flex items-center mt-8 pl-8">
          <div className="text-cyan-400 font-bold mr-4">HEAD →</div>
          {nodes.map((node, idx) => (
            <React.Fragment key={idx}>
              <div className="flex flex-col items-center">
                <div
                  className={`flex flex-col items-center justify-center border-2 rounded-lg overflow-hidden transition-all duration-300 ${
                    activeIndex === idx
                      ? "border-yellow-400 shadow-[0_0_15px_rgba(250,204,21,0.5)] scale-110 z-10"
                      : "border-cyan-600 shadow-lg"
                  }`}
                >
                  <div className={`px-5 py-3 font-bold text-lg font-mono ${activeIndex === idx ? "bg-yellow-400 text-slate-950" : "bg-slate-800 text-white"}`}>
                    {node.value}
                  </div>
                  <div className={`px-3 py-1 text-[10px] font-mono border-t ${activeIndex === idx ? "bg-yellow-500/20 border-yellow-400 text-yellow-200" : "bg-slate-950 border-cyan-600 text-cyan-500"}`}>
                    {node.address}
                  </div>
                </div>
              </div>
              
              {idx < nodes.length - 1 ? (
                <div className="flex items-center mx-2">
                  <div className={`h-1 w-12 ${activeIndex === idx || activeIndex === idx + 1 ? "bg-yellow-400 shadow-[0_0_8px_rgba(250,204,21,0.6)]" : "bg-cyan-600"}`}></div>
                  <div className={`w-0 h-0 border-y-4 border-y-transparent border-l-8 ${activeIndex === idx || activeIndex === idx + 1 ? "border-l-yellow-400" : "border-l-cyan-600"}`}></div>
                </div>
              ) : (
                <div className="ml-4 font-mono text-gray-500 text-sm">→ NULL</div>
              )}
            </React.Fragment>
          ))}
        </div>
      )}
    </div>
  );
};

export default LinkedListCanvas;