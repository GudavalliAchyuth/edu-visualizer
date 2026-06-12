import React from "react";

const QueueCanvas = ({ queue }) => {
  return (
    <div className="p-6 bg-slate-900 border border-slate-800 rounded-xl flex flex-col items-center overflow-x-auto min-h-[300px] justify-center">
      <div className="flex justify-between w-full mb-10 bg-slate-950 px-4 py-2 rounded-lg border border-slate-800 absolute top-6 left-6 max-w-sm">
        <div className="flex gap-2 items-center">
          <span className="w-3 h-3 rounded-full bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.6)]"></span>
          <span className="text-xs text-gray-400 font-mono tracking-wider">Front (Dequeue)</span>
        </div>
        <div className="flex gap-2 items-center">
          <span className="w-3 h-3 rounded-full bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.6)]"></span>
          <span className="text-xs text-gray-400 font-mono tracking-wider">Rear (Enqueue)</span>
        </div>
      </div>

      <div className="flex items-center min-w-[300px] min-h-[100px] border-t-4 border-b-4 border-slate-700 px-4 py-6 bg-slate-950/50 mt-10">
        {queue.length === 0 ? (
          <span className="text-gray-500 font-mono text-sm mx-auto">Queue Empty</span>
        ) : (
          queue.map((val, idx) => {
            const isFront = idx === 0;
            const isRear = idx === queue.length - 1;
            return (
              <div key={idx} className="flex flex-col items-center mx-2 relative">
                {isFront && <span className="absolute -top-6 text-xs text-green-400 font-bold tracking-widest">FRONT</span>}
                <div
                  className={`w-16 h-16 flex items-center justify-center font-bold font-mono rounded-lg transition-all duration-300 border-2 ${
                    isFront ? "bg-green-500 border-green-300 text-slate-950 shadow-[0_0_15px_rgba(74,222,128,0.4)]" 
                    : isRear ? "bg-blue-500 border-blue-300 text-slate-950 shadow-[0_0_15px_rgba(96,165,250,0.4)]"
                    : "bg-slate-800 border-cyan-600 text-white"
                  }`}
                >
                  {val}
                </div>
                {isRear && <span className="absolute -bottom-6 text-xs text-blue-400 font-bold tracking-widest">REAR</span>}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default QueueCanvas;