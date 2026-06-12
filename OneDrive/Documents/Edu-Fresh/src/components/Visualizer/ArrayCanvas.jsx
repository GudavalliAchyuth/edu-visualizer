import React from "react";

const ArrayCanvas = ({ array, activeIndex }) => {
  return (
    <div className="p-6 bg-slate-900 border border-slate-800 rounded-xl flex flex-col items-center overflow-x-auto min-h-[300px] justify-center">
      <div className="flex gap-2 items-center mb-10 self-start bg-slate-950 px-4 py-2 rounded-lg border border-slate-800 absolute top-6 left-6">
        <span className="w-3 h-3 rounded-full bg-yellow-400 shadow-[0_0_8px_rgba(250,204,21,0.6)]"></span>
        <span className="text-xs text-gray-400 font-mono tracking-wider">Active Pointer</span>
      </div>

      {array.length === 0 ? (
        <div className="text-gray-400 font-medium">Array is currently empty.</div>
      ) : (
        <div className="flex flex-wrap justify-center gap-2 mt-8">
          {array.map((val, idx) => (
            <div key={idx} className="flex flex-col items-center">
              <div
                className={`w-14 h-14 flex items-center justify-center font-bold font-mono rounded-lg transition-all duration-300 border-2 ${
                  activeIndex === idx
                    ? "bg-yellow-400 border-yellow-200 text-slate-950 scale-110 shadow-[0_0_15px_rgba(250,204,21,0.6)] z-10"
                    : "bg-slate-800 border-cyan-500 text-white"
                }`}
              >
                {val}
              </div>
              <span className="text-xs text-gray-500 mt-2 font-mono">[{idx}]</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ArrayCanvas;