import React from 'react';

interface ViewportWatermarkProps {
  topOffsetClass?: string;
}

export const ViewportWatermark: React.FC<ViewportWatermarkProps> = ({
  topOffsetClass = 'top-9',
}) => {
  return (
    <div
      className={`pointer-events-none select-none absolute ${topOffsetClass} right-4 z-10 text-right`}
      aria-hidden="true"
    >
      <div className="font-display text-[11px] font-medium tracking-[0.18em] uppercase text-slate-300/25">
        Nour Radwan
      </div>
    </div>
  );
};
