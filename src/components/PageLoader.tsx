import React from 'react';

export const PageLoader: React.FC = () => {
  return (
    <div
      className="min-h-[60vh] flex flex-col items-center justify-center py-24 px-6 text-center select-none bg-[#FAFAF8]"
      aria-busy="true"
      aria-label="Loading page"
    >
      <div className="w-8 h-8 rounded-full border-2 border-[#E8E6E1] border-t-[#A67C37] animate-spin" />
      <p className="mt-4 text-xs tracking-[0.18em] uppercase text-[#6E6C66]">
        Loading
      </p>
    </div>
  );
};
