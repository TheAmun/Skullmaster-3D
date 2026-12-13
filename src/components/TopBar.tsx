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
  const navItems: { id: AppViewMode; label: string; shortLabel: string }[] = [
    { id: 'explorer', label: '3D Explorer', shortLabel: '3D Atlas' },
    { id: 'foramina', label: 'Foramina Matrix', shortLabel: 'Foramina' },
    { id: 'muscles', label: 'Muscles & Neck', shortLabel: 'Muscles' },
    { id: 'quiz', label: 'Practical Exam', shortLabel: 'Exam' },
  ];

  return (
    <header className="shrink-0 bg-[#0E131F] border-b border-slate-800/80 z-30">
      <div className="h-12 md:h-14 flex items-center justify-between gap-4 md:gap-8 px-4 md:px-6">
        {/* Zone 1: Single-element Brand Wordmark */}
        <button
          type="button"
          onClick={() => onChangeView('explorer')}
          className="font-display text-base md:text-lg font-bold tracking-tight text-slate-100 whitespace-nowrap shrink-0 hover:text-amber-300 transition-colors"
        >
          Cranial Atlas
        </button>

        {/* Zone 2 (Desktop): 4 Single-line Navigation Links */}
        <nav className="hidden md:flex items-center gap-6">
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
            className="px-3 md:px-4 py-1.5 min-h-[34px] text-xs font-semibold rounded-lg bg-amber-500 text-slate-950 hover:bg-amber-400 transition-colors whitespace-nowrap shrink-0"
          >
            <span className="sm:hidden">Spot Test</span>
            <span className="hidden sm:inline">Start Spot Test</span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Strip (4 even tap targets, zero horizontal crowding) */}
      <nav className="grid grid-cols-4 md:hidden border-t border-slate-800/70 bg-[#0B0F17]/95">
        {navItems.map((item) => {
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onChangeView(item.id)}
              className={`relative py-2.5 px-1 text-xs font-medium text-center whitespace-nowrap transition-colors ${
                isActive
                  ? 'text-amber-400'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {item.shortLabel}
              {isActive && (
                <span className="absolute inset-x-3 bottom-0 h-[2px] bg-amber-400 rounded-full" />
              )}
            </button>
          );
        })}
      </nav>
    </header>
  );
};
