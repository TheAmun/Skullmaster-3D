import React, { useMemo, useState } from 'react';
import { Crosshair, Search } from 'lucide-react';
import { CRANIAL_NERVE_EXIT_SUMMARY } from '../data/anatomyIndex';
import { LANDMARKS_DATA } from '../data/landmarksData';
import { AnatomyItem } from '../types/anatomy';

interface ForaminaMatrixViewProps {
  onInspectIn3D: (item: AnatomyItem) => void;
}

type FossaFilter =
  | 'all'
  | 'Anterior Cranial Fossa'
  | 'Middle Cranial Fossa'
  | 'Posterior Cranial Fossa'
  | 'External Base & Face'
  | 'Sutures & Craniometry'
  | 'Processes & Ridges';

export const ForaminaMatrixView: React.FC<ForaminaMatrixViewProps> = ({ onInspectIn3D }) => {
  const [search, setSearch] = useState('');
  const [fossaFilter, setFossaFilter] = useState<FossaFilter>('all');

  const filteredLandmarks = useMemo(() => {
    const q = search.trim().toLowerCase();
    return LANDMARKS_DATA.filter((item) => {
      if (fossaFilter !== 'all' && item.subgroup !== fossaFilter) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.subgroup.toLowerCase().includes(q) ||
        item.clinicalPearl.toLowerCase().includes(q) ||
        (item.contents && item.contents.some((c) => c.structure.toLowerCase().includes(q)))
      );
    });
  }, [search, fossaFilter]);

  const filterTabs: { id: FossaFilter; label: string }[] = [
    { id: 'all', label: 'All Landmarks' },
    { id: 'Anterior Cranial Fossa', label: 'Anterior Fossa' },
    { id: 'Middle Cranial Fossa', label: 'Middle Fossa' },
    { id: 'Posterior Cranial Fossa', label: 'Posterior Fossa' },
    { id: 'External Base & Face', label: 'Base & Face' },
    { id: 'Sutures & Craniometry', label: 'Sutures & Points' },
    { id: 'Processes & Ridges', label: 'Processes' },
  ];

  return (
    <div className="flex-1 overflow-y-auto bg-[#0B0F17] px-4 py-6 sm:px-6 sm:py-8">
      <div className="max-w-6xl mx-auto space-y-6 sm:space-y-10">
        {/* Header & Filters */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-800 pb-5 sm:pb-6">
          <div className="space-y-1.5">
            <h1 className="font-display text-2xl md:text-3xl font-bold text-slate-100">
              Cranial Foramina, Fossae &amp; Sutures Matrix
            </h1>
            <p className="text-sm text-slate-400 max-w-2xl">
              High-yield breakdown of every cranial opening, passing neurovascular structure, suture junction, and bony landmark. Click any entry to jump directly to it on the 3D skull.
            </p>
          </div>

          <div className="relative w-full md:w-72 shrink-0">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search foramen, CN, artery..."
              className="w-full bg-[#121826] border border-slate-700/80 rounded-lg pl-9 pr-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-amber-400"
            />
          </div>
        </div>

        {/* Segmented Filter Bar */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar md:flex-wrap bg-[#111726] p-1.5 rounded-xl border border-slate-800/80">
          {filterTabs.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setFossaFilter(t.id)}
              className={`px-3 py-2 md:py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                fossaFilter === t.id
                  ? 'bg-amber-500 text-slate-950 font-semibold'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Landmarks Table */}
        <div className="overflow-x-auto border border-slate-800 rounded-xl bg-[#101624]">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-xs font-semibold text-slate-400 bg-[#141B2D]">
                <th className="py-3 px-4">Structure</th>
                <th className="py-3 px-4">Region / Fossa</th>
                <th className="py-3 px-4">Contents / Key Anatomy</th>
                <th className="py-3 px-4">Exam Identification &amp; Clinical Pearl</th>
                <th className="py-3 px-4 text-right">3D Model</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70 text-xs">
              {filteredLandmarks.map((item) => (
                <tr key={item.id} className="hover:bg-slate-800/35 transition-colors align-top">
                  <td className="py-3.5 px-4 font-semibold text-slate-100 min-w-[180px]">
                    <div>{item.name}</div>
                    {item.latinName && (
                      <div className="text-[11px] font-normal italic text-slate-400 mt-0.5">
                        {item.latinName}
                      </div>
                    )}
                  </td>
                  <td className="py-3.5 px-4 text-slate-300 whitespace-nowrap">
                    <div>{item.subgroup}</div>
                    <div className="text-[11px] text-amber-400 capitalize mt-0.5">{item.category}</div>
                  </td>
                  <td className="py-3.5 px-4 text-slate-200 min-w-[230px]">
                    {item.contents && item.contents.length > 0 ? (
                      <ul className="space-y-1">
                        {item.contents.map((c, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="font-mono-tabular text-[11px] text-sky-400 shrink-0">
                              {c.type}
                            </span>
                            <span>{c.structure}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <span className="text-slate-300 leading-relaxed">{item.summary}</span>
                    )}
                  </td>
                  <td className="py-3.5 px-4 text-slate-300 min-w-[280px] space-y-1.5 leading-relaxed">
                    <div>
                      <span className="text-amber-300 font-medium">Spotter: </span>
                      {item.identificationTip}
                    </div>
                    <div className="text-emerald-300/90">
                      <span className="font-medium">Clinical: </span>
                      {item.clinicalPearl}
                    </div>
                  </td>
                  <td className="py-3.5 px-4 text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => onInspectIn3D(item)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-amber-300 hover:bg-amber-500 hover:text-slate-950 hover:border-amber-500 text-xs font-medium transition-colors"
                    >
                      <Crosshair className="w-3.5 h-3.5" />
                      View 3D
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* High-Yield Cranial Nerve Exit Summary Table */}
        <section className="space-y-3 pt-2">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-100">
              Cranial Nerve Skull Exit Pathways (CN I – XII)
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Rapid board-review summary mapping all twelve cranial nerves to their exact bony exit foramina.
            </p>
          </div>
          <div className="overflow-x-auto border border-slate-800 rounded-xl bg-[#101624]">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-800 bg-[#141B2D] text-slate-400 font-semibold">
                  <th className="py-2.5 px-4">Nerve</th>
                  <th className="py-2.5 px-4">Name</th>
                  <th className="py-2.5 px-4">Primary Skull Exit / Canal</th>
                  <th className="py-2.5 px-4">Cranial Fossa</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {CRANIAL_NERVE_EXIT_SUMMARY.map((row) => (
                  <tr key={row.cn} className="hover:bg-slate-800/30">
                    <td className="py-2.5 px-4 font-mono-tabular font-semibold text-sky-300 whitespace-nowrap">
                      {row.cn}
                    </td>
                    <td className="py-2.5 px-4 font-medium text-slate-100 whitespace-nowrap">
                      {row.name}
                    </td>
                    <td className="py-2.5 px-4 text-slate-200">{row.exit}</td>
                    <td className="py-2.5 px-4 text-slate-400 whitespace-nowrap">{row.fossa}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
};
