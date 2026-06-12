import React from "react";

const TreeCanvas = ({ tree, activeValue }) => {
  // Hardened recursive render to prevent CSS layout collapse
  const renderTree = (node) => {
    if (!node) return <div className="w-12 h-12 m-2"></div>; // Invisible placeholder to keep structural balance

    const isActive = activeValue === node.value;

    return (
      <div className="flex flex-col items-center mx-2 shrink-0">
        <div
          className={`w-14 h-14 rounded-full border-[3px] flex items-center justify-center font-bold z-10 transition-all duration-300 shadow-xl ${
            isActive
              ? "bg-yellow-400 border-yellow-200 text-slate-950 scale-125 drop-shadow-[0_0_15px_rgba(250,204,21,0.8)]"
              : "bg-slate-800 border-cyan-500 text-white"
          }`}
        >
          {node.value}
        </div>
        
        {/* Draw edges only if children exist */}
        {(node.left || node.right) && (
          <div className="flex mt-6 relative shrink-0">
            {/* Vertical stem connecting parent to horizontal branch */}
            <div className="absolute top-[-24px] left-1/2 w-1 h-6 bg-cyan-800 -translate-x-1/2 rounded-full z-0"></div>
            
            <div className="w-full flex justify-between border-t-[4px] border-cyan-800 pt-6 px-4 min-w-[120px] relative z-0">
              
              <div className="flex-1 flex justify-center relative shrink-0">
                {/* Stem connecting horizontal branch to left child */}
                {node.left && <div className="absolute top-[-24px] left-1/2 w-1 h-6 bg-cyan-800 -translate-x-1/2 rounded-full"></div>}
                {renderTree(node.left)}
              </div>
              
              <div className="flex-1 flex justify-center relative shrink-0">
                {/* Stem connecting horizontal branch to right child */}
                {node.right && <div className="absolute top-[-24px] left-1/2 w-1 h-6 bg-cyan-800 -translate-x-1/2 rounded-full"></div>}
                {renderTree(node.right)}
              </div>
              
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="p-6 bg-slate-900 border border-slate-800 rounded-xl flex flex-col items-center overflow-x-auto min-h-[450px] shadow-inner">
      <div className="flex gap-2 items-center mb-8 self-start bg-slate-950 px-4 py-2 rounded-lg border border-slate-800 shadow-md">
        <span className="w-3 h-3 rounded-full bg-yellow-400 shadow-[0_0_8px_rgba(250,204,21,0.6)] animate-pulse"></span>
        <span className="text-xs text-gray-400 font-mono tracking-wider font-bold">Active Node Focus</span>
      </div>
      
      <div className="w-full h-full flex justify-center min-w-max mt-4">
        {tree && Object.keys(tree).length > 0 ? (
          renderTree(tree)
        ) : (
          <div className="text-gray-500 font-mono flex flex-col items-center mt-20">
             <span className="text-4xl mb-4">🌳</span>
             <span>The Binary Search Tree is empty.</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default TreeCanvas;