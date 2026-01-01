
import React from 'react';

const StylizedTree: React.FC = () => {
  return (
    <div className="relative w-64 h-80 flex flex-col items-center justify-end mb-8">
      {/* Star atop the tree */}
      <div className="absolute top-0 animate-pulse text-yellow-400">
        <svg className="w-12 h-12 drop-shadow-[0_0_10px_rgba(250,204,21,0.8)]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      </div>

      {/* Tree Tiers */}
      <div className="w-0 h-0 border-l-[60px] border-l-transparent border-r-[60px] border-r-transparent border-b-[80px] border-b-green-800 -mb-4 drop-shadow-lg z-10" />
      <div className="w-0 h-0 border-l-[80px] border-l-transparent border-r-[80px] border-r-transparent border-b-[100px] border-b-green-700 -mb-6 drop-shadow-lg z-20" />
      <div className="w-0 h-0 border-l-[100px] border-l-transparent border-r-[100px] border-r-transparent border-b-[120px] border-b-green-600 drop-shadow-lg z-30" />
      
      {/* Trunk */}
      <div className="w-12 h-16 bg-[#3d2b1f] rounded-b-lg" />

      {/* Decorative Lights / Ornaments */}
      <div className="absolute inset-0 flex items-center justify-center z-40">
         <div className="absolute top-24 left-1/2 -translate-x-12 w-3 h-3 bg-yellow-400 rounded-full shadow-[0_0_8px_gold] animate-pulse" />
         <div className="absolute top-36 right-1/2 translate-x-16 w-3 h-3 bg-red-500 rounded-full shadow-[0_0_8px_red] animate-bounce" />
         <div className="absolute top-48 left-1/2 -translate-x-20 w-3 h-3 bg-green-400 rounded-full shadow-[0_0_8px_green] animate-pulse" />
         <div className="absolute top-56 right-1/2 translate-x-12 w-3 h-3 bg-blue-400 rounded-full shadow-[0_0_8px_blue] animate-bounce" />
      </div>
    </div>
  );
};

export default StylizedTree;
