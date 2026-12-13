import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Crosshair,
  PanelRightClose,
  PanelRightOpen,
  Search,
  Star,
} from 'lucide-react';
import { ALL_ANATOMY_ITEMS } from '../data/anatomyIndex';
import { AnatomyCategory, AnatomyItem } from '../types/anatomy';

interface StudyDrawerProps {
  selectedItem: AnatomyItem | null;
  onSelectItem: (item: AnatomyItem | null) => void;
  onFocusIn3D: (item: AnatomyItem) => void;
  masteredIds: string[];
  onToggleMastered: (id: string) => void;
  flaggedIds: string[];
  onToggleFlagged: (id: string) => void;
}

type CategoryFilter = 'all' | AnatomyCategory;

export const StudyDrawer: React.FC<StudyDrawerProps> = ({
  selectedItem,
  onSelectItem,
  onFocusIn3D,
  masteredIds,
  onToggleMastered,
  flaggedIds,
  onToggleFlagged,
}) => {
  const [collapsed, setCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [highYieldOnly, setHighYieldOnly] = useState(false);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_ANATOMY_ITEMS.filter((item) => {
      if (categoryFilter !== 'all' && item.category !== categoryFilter) return false;
      if (highYieldOnly && !item.highYield) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        (item.latinName && item.latinName.toLowerCase().includes(q)) ||
        item.subgroup.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.clinicalPearl.toLowerCase().includes(q) ||
        (item.contents && item.contents.some((c) => c.structure.toLowerCase().includes(q))) ||
        (item.muscleDetails &&
          (item.muscleDetails.origin.toLowerCase().includes(q) ||
            item.muscleDetails.insertion.toLowerCase().includes(q) ||
            item.muscleDetails.innervation.toLowerCase().includes(q)))
      );
    });
  }, [searchQuery, categoryFilter, highYieldOnly]);

  const groupedItems = useMemo(() => {
    const groups = new Map<string, AnatomyItem[]>();
    for (const item of filteredItems) {
      const list = groups.get(item.subgroup) || [];
      list.push(item);
      groups.set(item.subgroup, list);
    }
    return Array.from(groups.entries());
  }, [filteredItems]);

  if (collapsed) {
    return (
      <div className="shrink-0 w-full lg:w-auto flex flex-row lg:flex-col items-center justify-between lg:justify-start py-2 px-4 lg:py-3 lg:px-1.5 bg-[#0E131F] border-t lg:border-t-0 lg:border-l border-slate-800/80 z-20">
        <div className="lg:hidden min-w-0 pr-3">
          <div className="text-xs font-semibold text-slate-200 truncate">
            {selectedItem ? selectedItem.name : 'Anatomy Atlas'}
          </div>
          <div className="text-[11px] text-slate-400 truncate">
            {selectedItem
              ? `${selectedItem.subgroup} · ${selectedItem.category}`
              : `${masteredIds.length}/${ALL_ANATOMY_ITEMS.length} mastered`}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setCollapsed(false)}
          className="flex items-center gap-1.5 px-3 py-2 lg:p-2 min-h-[40px] lg:min-h-0 rounded-lg bg-slate-800/70 lg:bg-transparent text-xs font-medium text-amber-300 lg:text-slate-400 hover:text-amber-300 hover:bg-slate-800/80 transition-colors shrink-0"
          title="Open Anatomy Study Panel"
          aria-label="Open Anatomy Study Panel"
        >
          <ChevronUp className="w-4 h-4 lg:hidden" />
          <span className="lg:hidden">Open Atlas</span>
          <PanelRightOpen className="hidden lg:block w-5 h-5" />
        </button>
      </div>
    );
  }

  const isMastered = selectedItem ? masteredIds.includes(selectedItem.id) : false;
  const isFlagged = selectedItem ? flaggedIds.includes(selectedItem.id) : false;

  return (
    <aside className="w-full lg:w-[410px] shrink-0 h-[44dvh] sm:h-[45dvh] lg:h-full flex flex-col bg-[#0E131F] border-t lg:border-t-0 lg:border-l border-slate-800/80 z-20 overflow-hidden">
      {/* Drawer Header */}
      <div className="px-4 py-2.5 lg:py-3 border-b border-slate-800/80 flex items-center justify-between gap-3 shrink-0">
        {selectedItem ? (
          <button
            type="button"
            onClick={() => onSelectItem(null)}
            className="flex items-center gap-1.5 py-1 text-xs font-medium text-slate-300 hover:text-amber-300 transition-colors whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" />
            All Structures ({ALL_ANATOMY_ITEMS.length})
          </button>
        ) : (
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span className="font-semibold text-slate-200">Anatomy Atlas</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular text-emerald-400">
              {masteredIds.length}/{ALL_ANATOMY_ITEMS.length} Mastered
            </span>
          </div>
        )}

        <button
          type="button"
          onClick={() => setCollapsed(true)}
          className="p-2 lg:p-1.5 rounded-md text-slate-400 hover:text-white hover:bg-slate-800/70 transition-colors"
          title="Collapse Study Panel"
          aria-label="Collapse Study Panel"
        >
          <ChevronDown className="w-4 h-4 lg:hidden" />
          <PanelRightClose className="hidden lg:block w-4 h-4" />
        </button>
      </div>

      {/* Selected Structure Detail View */}
      {selectedItem ? (
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {/* Title & Metadata */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs text-amber-400 font-medium">
              <span>{selectedItem.subgroup}</span>
              <span aria-hidden="true">·</span>
              <span className="capitalize">{selectedItem.category}</span>
              {selectedItem.highYield && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-emerald-400">High Yield</span>
                </>
              )}
            </div>

            <h2 className="font-display text-xl font-bold text-slate-100 leading-snug">
              {selectedItem.name}
            </h2>

            {selectedItem.latinName && (
              <div className="text-xs italic text-slate-400">{selectedItem.latinName}</div>
            )}

            {/* Quick Actions */}
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => onFocusIn3D(selectedItem)}
                className="flex items-center gap-1.5 px-3 py-2 lg:py-1.5 rounded-lg bg-amber-500 text-slate-950 text-xs font-semibold hover:bg-amber-400 transition-colors whitespace-nowrap"
              >
                <Crosshair className="w-3.5 h-3.5" />
                Focus in 3D
              </button>

              <button
                type="button"
                onClick={() => onToggleMastered(selectedItem.id)}
                className={`flex items-center gap-1.5 px-3 py-2 lg:py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap ${
                  isMastered
                    ? 'bg-emerald-500/15 border-emerald-500/50 text-emerald-300'
                    : 'bg-slate-800/70 border-slate-700 text-slate-300 hover:text-white'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                {isMastered ? 'Mastered' : 'Mark Mastered'}
              </button>

              <button
                type="button"
                onClick={() => onToggleFlagged(selectedItem.id)}
                className={`p-2 lg:p-1.5 rounded-lg border transition-colors ${
                  isFlagged
                    ? 'bg-amber-500/15 border-amber-500/50 text-amber-300'
                    : 'bg-slate-800/70 border-slate-700 text-slate-400 hover:text-amber-300'
                }`}
                title="Bookmark for Review"
                aria-label="Bookmark for Review"
              >
                <Star className="w-3.5 h-3.5" fill={isFlagged ? 'currentColor' : 'none'} />
              </button>
            </div>
          </div>

          <div className="h-px bg-slate-800" />

          {/* Summary */}
          <div className="space-y-1.5">
            <h3 className="text-xs font-semibold text-slate-400 tracking-wide">Overview</h3>
            <p className="text-sm text-slate-200 leading-relaxed">{selectedItem.summary}</p>
          </div>

          {/* Real Skull Practical Identification Tip */}
          <div className="p-3.5 rounded-lg bg-[#141C2E] border border-slate-700/70 space-y-1.5">
            <h3 className="text-xs font-semibold text-amber-300">
              How to Spot on a Real Skull
            </h3>
            <p className="text-xs text-slate-200 leading-relaxed">
              {selectedItem.identificationTip}
            </p>
          </div>

          {/* Foramen Contents */}
          {selectedItem.contents && selectedItem.contents.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-xs font-semibold text-sky-400 tracking-wide">
                Structures Passing Through
              </h3>
              <div className="divide-y divide-slate-800/80 border border-slate-800 rounded-lg bg-[#111726]">
                {selectedItem.contents.map((c, idx) => (
                  <div key={idx} className="px-3 py-2 flex items-start gap-2.5 text-xs">
                    <span className="font-mono-tabular text-[11px] font-semibold text-sky-300 w-11 shrink-0 pt-0.5">
                      {c.type}
                    </span>
                    <span className="text-slate-200 leading-snug">{c.structure}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Muscle Origin / Insertion / Action / Innervation */}
          {selectedItem.muscleDetails && (
            <div className="space-y-2">
              <h3 className="text-xs font-semibold text-rose-400 tracking-wide">
                Muscle Specifications
              </h3>
              <div className="border border-slate-800 rounded-lg bg-[#111726] divide-y divide-slate-800/80 text-xs">
                <div className="p-3 space-y-0.5">
                  <div className="text-slate-400 font-medium">Origin</div>
                  <div className="text-slate-200 leading-relaxed">{selectedItem.muscleDetails.origin}</div>
                </div>
                <div className="p-3 space-y-0.5">
                  <div className="text-slate-400 font-medium">Insertion</div>
                  <div className="text-slate-200 leading-relaxed">{selectedItem.muscleDetails.insertion}</div>
                </div>
                <div className="p-3 space-y-0.5">
                  <div className="text-slate-400 font-medium">Action</div>
                  <div className="text-slate-200 leading-relaxed">{selectedItem.muscleDetails.action}</div>
                </div>
                <div className="p-3 space-y-0.5">
                  <div className="text-amber-300 font-medium">Innervation</div>
                  <div className="text-slate-100 leading-relaxed">{selectedItem.muscleDetails.innervation}</div>
                </div>
                <div className="p-3 space-y-0.5">
                  <div className="text-slate-400 font-medium">Blood Supply</div>
                  <div className="text-slate-200 leading-relaxed">{selectedItem.muscleDetails.bloodSupply}</div>
                </div>
                {selectedItem.muscleDetails.layerOrTriangle && (
                  <div className="p-3 space-y-0.5">
                    <div className="text-slate-400 font-medium">Region / Triangle</div>
                    <div className="text-slate-200">{selectedItem.muscleDetails.layerOrTriangle}</div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Bone Features & Articulations */}
          {selectedItem.partsAndFeatures && selectedItem.partsAndFeatures.length > 0 && (
            <div className="space-y-1.5">
              <h3 className="text-xs font-semibold text-slate-400 tracking-wide">
                Key Landmarks &amp; Features
              </h3>
              <ul className="space-y-1.5 text-xs text-slate-300 list-disc pl-4">
                {selectedItem.partsAndFeatures.map((feat, i) => (
                  <li key={i} className="leading-relaxed">
                    {feat}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {selectedItem.articulations && selectedItem.articulations.length > 0 && (
            <div className="space-y-1.5">
              <h3 className="text-xs font-semibold text-slate-400 tracking-wide">
                Articulations
              </h3>
              <ul className="space-y-1 text-xs text-slate-300 list-disc pl-4">
                {selectedItem.articulations.map((art, i) => (
                  <li key={i}>{art}</li>
                ))}
              </ul>
            </div>
          )}

          {/* High-Yield Clinical Pearl */}
          <div className="p-3.5 rounded-lg bg-[#141E1C] border border-emerald-800/60 space-y-1.5">
            <h3 className="text-xs font-semibold text-emerald-400">
              High-Yield Clinical &amp; Exam Pearl
            </h3>
            <p className="text-xs text-slate-200 leading-relaxed">
              {selectedItem.clinicalPearl}
            </p>
          </div>
        </div>
      ) : (
        /* Searchable Catalog List */
        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="p-3.5 space-y-2.5 border-b border-slate-800/80 shrink-0">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search bone, foramen, muscle, triangle, sinus..."
                className="w-full bg-[#131A2B] border border-slate-700/80 rounded-lg pl-9 pr-3 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-amber-400"
              />
            </div>

            <div className="flex items-center gap-1 overflow-x-auto no-scrollbar lg:flex-wrap pb-0.5">
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'bone', label: 'Bones' },
                  { id: 'foramen', label: 'Foramina' },
                  { id: 'process', label: 'Processes' },
                  { id: 'suture', label: 'Sutures' },
                  { id: 'muscle', label: 'Muscles' },
                  { id: 'triangle', label: 'Triangles' },
                  { id: 'meninges', label: 'Meninges' },
                  { id: 'sinus', label: 'Sinuses' },
                ] as { id: CategoryFilter; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCategoryFilter(tab.id)}
                  className={`px-2.5 py-1.5 lg:py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    categoryFilter === tab.id
                      ? 'bg-amber-500 text-slate-950'
                      : 'bg-slate-800/70 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex items-center justify-between text-xs text-slate-400 pt-0.5">
              <span>{filteredItems.length} structures</span>
              <button
                type="button"
                onClick={() => setHighYieldOnly((v) => !v)}
                className={`text-xs font-medium transition-colors ${
                  highYieldOnly ? 'text-emerald-400' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {highYieldOnly ? 'Showing High-Yield Only' : 'Filter High-Yield'}
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-slate-800/60">
            {groupedItems.length === 0 ? (
              <div className="p-8 text-center text-xs text-slate-400">
                No anatomical structures match your filter.
              </div>
            ) : (
              groupedItems.map(([subgroup, items]) => (
                <div key={subgroup} className="py-2">
                  <div className="px-4 py-1.5 text-[11px] font-semibold text-slate-400 tracking-wide">
                    {subgroup}
                  </div>
                  <div>
                    {items.map((item) => {
                      const mastered = masteredIds.includes(item.id);
                      const flagged = flaggedIds.includes(item.id);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            onSelectItem(item);
                            onFocusIn3D(item);
                          }}
                          className="w-full px-4 py-3 lg:py-2.5 flex items-center justify-between gap-2 text-left hover:bg-slate-800/50 transition-colors group"
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <span className="text-xs font-medium text-slate-100 group-hover:text-amber-300 truncate">
                                {item.name}
                              </span>
                              {flagged && (
                                <Star className="w-3 h-3 text-amber-400 shrink-0" fill="currentColor" />
                              )}
                            </div>
                            <div className="text-[11px] text-slate-400 truncate mt-0.5">
                              <span className="capitalize">{item.category}</span>
                              {item.contents && item.contents.length > 0 && (
                                <>
                                  <span aria-hidden="true"> · </span>
                                  <span>{item.contents[0].structure}</span>
                                </>
                              )}
                              {item.muscleDetails && (
                                <>
                                  <span aria-hidden="true"> · </span>
                                  <span>{item.muscleDetails.innervation}</span>
                                </>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center gap-1.5 shrink-0">
                            {mastered && (
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                            )}
                            <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-slate-300" />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </aside>
  );
};
