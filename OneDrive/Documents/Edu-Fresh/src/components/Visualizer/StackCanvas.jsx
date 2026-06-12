import React from "react";

const StackCanvas = ({ stack }) => {
  return (
    <div className="p-6 bg-slate-900 border border-slate-800 rounded-xl flex flex-col items-center min-h-[350px]">
      <div className="flex gap-2 items-center mb-6 self-start bg-slate-950 px-4 py-2 rounded-lg border border-slate-800 w-full">
        <span className="w-3 h-3 rounded-full bg-purple-500 shadow-[0_0_8px_rgba(168,85,247,0.6)]"></span>
        <span className="text-xs text-gray-400 font-mono tracking-wider">Top of Stack (LIFO)</span>
      </div>

      <div className="flex flex-col-reverse items-center justify-end w-48 min-h-[250px] border-b-4 border-l-4 border-r-4 border-slate-700 rounded-b-xl pb-2 bg-slate-950/50 pt-10">
        {stack.length === 0 ? (
          <span className="text-gray-500 font-mono text-sm mb-10">Stack Empty</span>
        ) : (
          stack.map((val, idx) => {
            const isTop = idx === stack.length - 1;
            return (
              <div
                key={idx}
                className={`w-3/4 py-3 my-1 text-center font-bold font-mono rounded transition-all duration-300 border-2 ${
                  isTop
                    ? "bg-purple-500 border-purple-300 text-white shadow-[0_0_15px_rgba(168,85,247,0.5)] scale-105"
                    : "bg-slate-800 border-cyan-600 text-slate-200"
                }`}
              >
                {val}
                {isTop && <span className="absolute -right-12 text-xs text-purple-400">← TOP</span>}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default StackCanvas;