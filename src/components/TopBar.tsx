import React from 'react';

export type AppViewMode = 'explorer' | 'foramina' | 'muscles' | 'quiz';

interface TopBarProps {
  activeView: AppViewMode;
  onChangeView: (view: AppViewMode) => void;
  onStartSpotTest: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  activeView,
  onChangeView,
  onStartSpotTest,
}) => {
  const navItems: { id: AppViewMode; label: string }[] = [
    { id: 'explorer', label: '3D Explorer' },
    { id: 'foramina', label: 'Foramina Matrix' },
    { id: 'muscles', label: 'Muscles & Neck' },
    { id: 'quiz', label: 'Practical Exam' },
  ];

  return (
    <header className="h-14 shrink-0 flex items-center justify-between gap-8 px-6 bg-[#0E131F] border-b border-slate-800/80 z-30">
      {/* Zone 1: Single-element Brand Wordmark */}
      <button
        type="button"
        onClick={() => onChangeView('explorer')}
        className="font-display text-lg font-bold tracking-tight text-slate-100 whitespace-nowrap shrink-0 hover:text-amber-300 transition-colors"
      >
        Cranial Atlas
      </button>

      {/* Zone 2: 4 Single-line Navigation Links */}
      <nav className="flex items-center gap-6 overflow-x-auto">
        {navItems.map((item) => {
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onChangeView(item.id)}
              className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                isActive
                  ? 'text-amber-400'
                  : 'text-slate-400 hover:text-slate-100'
              }`}
            >
              {item.label}
              {isActive && (
                <span className="absolute left-0 right-0 -bottom-[15px] h-[2px] bg-amber-400" />
              )}
            </button>
          );
        })}
      </nav>

      {/* Zone 3: 1 Primary Action */}
      <div className="flex items-center shrink-0">
        <button
          type="button"
          onClick={onStartSpotTest}
          className="px-4 py-1.5 text-xs font-semibold rounded-lg bg-amber-500 text-slate-950 hover:bg-amber-400 transition-colors whitespace-nowrap shrink-0"
        >
          Start Spot Test
        </button>
      </div>
    </header>
  );
};
