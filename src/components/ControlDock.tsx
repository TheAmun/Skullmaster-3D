import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  Layers,
  MapPin,
  RotateCcw,
  Scissors,
  Tag,
} from 'lucide-react';
import { CAMERA_PRESETS } from '../data/anatomyIndex';
import { AnatomyCategory, CameraPresetId, RenderMaterialMode } from '../types/anatomy';

interface ControlDockProps {
  activePreset: CameraPresetId;
  onSelectPreset: (id: CameraPresetId) => void;
  materialMode: RenderMaterialMode;
  onChangeMaterialMode: (mode: RenderMaterialMode) => void;
  explodeAmount: number;
  onChangeExplode: (v: number) => void;
  jawOpenAmount: number;
  onChangeJawOpen: (v: number) => void;
  calvariaCutaway: boolean;
  onToggleCutaway: () => void;
  hideMandible: boolean;
  onToggleHideMandible: () => void;
  hideSpine: boolean;
  onToggleHideSpine: () => void;
  showPins: boolean;
  onTogglePins: () => void;
  showLabels: boolean;
  onToggleLabels: () => void;
  pinFilter: 'all' | AnatomyCategory;
  onChangePinFilter: (f: 'all' | AnatomyCategory) => void;
  showScalp: boolean;
  onToggleScalp: () => void;
  showMastication: boolean;
  onToggleMastication: () => void;
  showNeck: boolean;
  onToggleNeck: () => void;
  showTriangles: boolean;
  onToggleTriangles: () => void;
  showMeninges: boolean;
  onToggleMeninges: () => void;
  onResetAll: () => void;
  quizMode?: boolean;
}

export const ControlDock: React.FC<ControlDockProps> = ({
  activePreset,
  onSelectPreset,
  materialMode,
  onChangeMaterialMode,
  explodeAmount,
  onChangeExplode,
  jawOpenAmount,
  onChangeJawOpen,
  calvariaCutaway,
  onToggleCutaway,
  hideMandible,
  onToggleHideMandible,
  hideSpine,
  onToggleHideSpine,
  showPins,
  onTogglePins,
  showLabels,
  onToggleLabels,
  pinFilter,
  onChangePinFilter,
  showScalp,
  onToggleScalp,
  showMastication,
  onToggleMastication,
  showNeck,
  onToggleNeck,
  showTriangles,
  onToggleTriangles,
  showMeninges,
  onToggleMeninges,
  onResetAll,
  quizMode = false,
}) => {
  const [collapsed, setCollapsed] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  const presetList: CameraPresetId[] = [
    'anterior',
    'lateral',
    'superior',
    'posterior',
    'inferior',
    'internal',
    'meninges',
    'neck',
  ];

  return (
    <div className="pointer-events-none absolute bottom-2 sm:bottom-4 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center max-w-[min(1040px,96vw)] w-full px-1.5 sm:px-2">
      {/* Collapse / Expand Handle */}
      <button
        type="button"
        onClick={() => setCollapsed((c) => !c)}
        className="pointer-events-auto mb-1 sm:mb-1.5 flex items-center gap-1.5 px-3.5 py-1.5 md:px-3 md:py-1 min-h-[36px] md:min-h-0 rounded-t-lg bg-[#111726]/95 border border-b-0 border-slate-700/80 text-xs font-medium text-slate-300 hover:text-amber-300 transition-colors whitespace-nowrap shrink-0"
      >
        {collapsed ? (
          <>
            <ChevronUp className="w-3.5 h-3.5" />
            Controls &amp; Views
          </>
        ) : (
          <>
            <ChevronDown className="w-3.5 h-3.5" />
            Hide Controls
          </>
        )}
      </button>

      {!collapsed && (
        <div className="pointer-events-auto w-full max-h-[38dvh] md:max-h-none overflow-y-auto md:overflow-visible bg-[#111726]/95 border border-slate-700/80 rounded-xl px-3 py-2.5 sm:px-4 sm:py-3 shadow-2xl space-y-2.5">
          {/* Row 1: Camera Views + Bone Material Finish */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
            <div className="flex items-center gap-1 overflow-x-auto no-scrollbar pb-0.5 max-w-full">
              {presetList.map((pid) => {
                const preset = CAMERA_PRESETS[pid];
                const isActive = activePreset === pid;
                return (
                  <button
                    key={pid}
                    type="button"
                    onClick={() => onSelectPreset(pid)}
                    className={`px-2.5 py-1.5 md:py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-amber-500 text-slate-950'
                        : 'bg-slate-800/70 text-slate-300 hover:bg-slate-700/80 hover:text-white'
                    }`}
                    title={preset.latinView}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1 bg-slate-900/90 p-0.5 rounded-lg border border-slate-800 shrink-0">
              {(
                [
                  { id: 'ivory', label: 'Real Bone' },
                  { id: 'colored', label: 'Color Bones' },
                  { id: 'xray', label: 'X-Ray' },
                ] as { id: RenderMaterialMode; label: string }[]
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => onChangeMaterialMode(m.id)}
                  className={`px-2.5 py-1.5 md:py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    materialMode === m.id
                      ? 'bg-slate-700 text-amber-300'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          {/* Row 2: Dissection Toggles + Muscles + Sliders */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-3 pt-2 border-t border-slate-800/90">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={onToggleCutaway}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 md:py-1 rounded-md text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                  calvariaCutaway
                    ? 'bg-amber-500/15 border-amber-500/50 text-amber-300'
                    : 'bg-slate-800/60 border-slate-700/70 text-slate-300 hover:text-white'
                }`}
              >
                <Scissors className="w-3.5 h-3.5" />
                Skullcap Off
              </button>

              <button
                type="button"
                onClick={onToggleHideMandible}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 md:py-1 rounded-md text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                  hideMandible
                    ? 'bg-amber-500/15 border-amber-500/50 text-amber-300'
                    : 'bg-slate-800/60 border-slate-700/70 text-slate-300 hover:text-white'
                }`}
              >
                {hideMandible ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                Hide Mandible
              </button>

              <button
                type="button"
                onClick={onToggleHideSpine}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 md:py-1 rounded-md text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                  hideSpine
                    ? 'bg-amber-500/15 border-amber-500/50 text-amber-300'
                    : 'bg-slate-800/60 border-slate-700/70 text-slate-300 hover:text-white'
                }`}
                title="Hide C1-C7 vertebrae, ribs, hyoid, and neck muscles for clear Norma Basalis inspection"
              >
                {hideSpine ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                Hide Neck/Spine
              </button>

              {!quizMode && (
                <>
                  <button
                    type="button"
                    onClick={onTogglePins}
                    className={`flex items-center gap-1.5 px-2.5 py-1.5 md:py-1 rounded-md text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                      showPins
                        ? 'bg-sky-500/15 border-sky-500/50 text-sky-300'
                        : 'bg-slate-800/60 border-slate-700/70 text-slate-300 hover:text-white'
                    }`}
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    Pins
                  </button>

                  <button
                    type="button"
                    onClick={onToggleLabels}
                    className={`hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                      showLabels
                        ? 'bg-sky-500/15 border-sky-500/50 text-sky-300'
                        : 'bg-slate-800/60 border-slate-700/70 text-slate-300 hover:text-white'
                    }`}
                    title="Toggle 3D anatomical leader-line callout labels"
                  >
                    <Tag className="w-3.5 h-3.5" />
                    Labels
                  </button>

                  {showPins && (
                    <select
                      aria-label="Filter 3D Pins"
                      value={pinFilter}
                      onChange={(e) => onChangePinFilter(e.target.value as 'all' | AnatomyCategory)}
                      className="bg-slate-900 border border-slate-700 rounded-md px-2 py-1.5 md:py-1 text-xs text-slate-200 focus:outline-none focus:border-amber-400"
                    >
                      <option value="all">All Landmarks</option>
                      <option value="foramen">Foramina Only</option>
                      <option value="suture">Sutures &amp; Points</option>
                      <option value="process">Processes &amp; Ridges</option>
                      <option value="fossa">Fossae</option>
                      <option value="bone">Bones</option>
                      <option value="muscle">Muscles</option>
                      <option value="triangle">Neck Triangles</option>
                      <option value="meninges">Meninges &amp; Folds</option>
                      <option value="sinus">Venous Sinuses</option>
                    </select>
                  )}
                </>
              )}

              <span className="hidden sm:inline-block h-4 w-px bg-slate-800 mx-0.5" aria-hidden="true" />

              <button
                type="button"
                onClick={onToggleScalp}
                className={`flex items-center gap-1 px-2.5 py-1.5 md:py-1 rounded-md text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                  showScalp
                    ? 'bg-rose-500/20 border-rose-500/50 text-rose-200'
                    : 'bg-slate-800/60 border-slate-700/70 text-slate-400 hover:text-slate-200'
                }`}
              >
                <Layers className="w-3 h-3" />
                Scalp/Face
              </button>

              <button
                type="button"
                onClick={onToggleMastication}
                className={`flex items-center gap-1 px-2.5 py-1.5 md:py-1 rounded-md text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                  showMastication
                    ? 'bg-rose-500/20 border-rose-500/50 text-rose-200'
                    : 'bg-slate-800/60 border-slate-700/70 text-slate-400 hover:text-slate-200'
                }`}
              >
                Mastication
              </button>

              <button
                type="button"
                onClick={onToggleNeck}
                className={`flex items-center gap-1 px-2.5 py-1.5 md:py-1 rounded-md text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                  showNeck
                    ? 'bg-rose-500/20 border-rose-500/50 text-rose-200'
                    : 'bg-slate-800/60 border-slate-700/70 text-slate-400 hover:text-slate-200'
                }`}
              >
                Neck
              </button>

              <button
                type="button"
                onClick={onToggleTriangles}
                className={`flex items-center gap-1 px-2.5 py-1.5 md:py-1 rounded-md text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                  showTriangles
                    ? 'bg-amber-500/20 border-amber-500/50 text-amber-200'
                    : 'bg-slate-800/60 border-slate-700/70 text-slate-400 hover:text-slate-200'
                }`}
              >
                Triangles
              </button>

              <button
                type="button"
                onClick={onToggleMeninges}
                className={`flex items-center gap-1 px-2.5 py-1.5 md:py-1 rounded-md text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                  showMeninges
                    ? 'bg-cyan-500/20 border-cyan-500/50 text-cyan-200'
                    : 'bg-slate-800/60 border-slate-700/70 text-slate-400 hover:text-slate-200'
                }`}
              >
                Meninges &amp; Sinuses
              </button>
            </div>

            {/* Sliders + Reset */}
            <div className="flex flex-wrap items-center justify-between sm:justify-start gap-3 sm:gap-4 w-full sm:w-auto shrink-0 pt-1 sm:pt-0">
              <label className="flex items-center gap-2 text-xs text-slate-300 whitespace-nowrap">
                <span>Explode</span>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.02}
                  value={explodeAmount}
                  onChange={(e) => onChangeExplode(parseFloat(e.target.value))}
                  className="studio-slider w-20 sm:w-20"
                />
                <span className="font-mono-tabular text-[11px] text-amber-300 w-8 text-right">
                  {Math.round(explodeAmount * 100)}%
                </span>
              </label>

              <label className="flex items-center gap-2 text-xs text-slate-300 whitespace-nowrap">
                <span>Jaw</span>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.02}
                  value={jawOpenAmount}
                  onChange={(e) => onChangeJawOpen(parseFloat(e.target.value))}
                  className="studio-slider w-16 sm:w-16"
                />
                <span className="font-mono-tabular text-[11px] text-amber-300 w-7 text-right">
                  {Math.round(jawOpenAmount * 45)}°
                </span>
              </label>

              <button
                type="button"
                onClick={onResetAll}
                className="p-2 md:p-1.5 rounded-md bg-slate-800/70 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors ml-auto sm:ml-0"
                title="Reset View & Layers"
                aria-label="Reset View & Layers"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
