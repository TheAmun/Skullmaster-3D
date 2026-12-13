import React, { useMemo, useState } from 'react';
import { Crosshair, Search } from 'lucide-react';
import { NECK_TRIANGLES, SCALP_LAYERS } from '../data/anatomyIndex';
import { MUSCLES_DATA } from '../data/musclesData';
import { AnatomyItem, AnatomySubgroup } from '../types/anatomy';

interface MusclesGuideViewProps {
  onInspectIn3D: (item: AnatomyItem) => void;
}

type MuscleFilter =
  | 'all'
  | 'Scalp & Facial Expression'
  | 'Mastication'
  | 'Suprahyoid & Infrahyoid'
  | 'Lateral & Posterior Neck';

export const MusclesGuideView: React.FC<MusclesGuideViewProps> = ({ onInspectIn3D }) => {
  const [search, setSearch] = useState('');
  const [groupFilter, setGroupFilter] = useState<MuscleFilter>('all');

  const filteredMuscles = useMemo(() => {
    const q = search.trim().toLowerCase();
    return MUSCLES_DATA.filter((m) => {
      if (groupFilter !== 'all' && m.subgroup !== (groupFilter as AnatomySubgroup)) return false;
      if (!q) return true;
      return (
        m.name.toLowerCase().includes(q) ||
        m.summary.toLowerCase().includes(q) ||
        m.clinicalPearl.toLowerCase().includes(q) ||
        (m.muscleDetails &&
          (m.muscleDetails.origin.toLowerCase().includes(q) ||
            m.muscleDetails.insertion.toLowerCase().includes(q) ||
            m.muscleDetails.innervation.toLowerCase().includes(q) ||
            m.muscleDetails.action.toLowerCase().includes(q)))
      );
    });
  }, [search, groupFilter]);

  const filterTabs: { id: MuscleFilter; label: string }[] = [
    { id: 'all', label: 'All Muscles' },
    { id: 'Scalp & Facial Expression', label: 'Scalp & Facial (CN VII)' },
    { id: 'Mastication', label: 'Mastication (CN V3)' },
    { id: 'Suprahyoid & Infrahyoid', label: 'Supra- & Infrahyoid' },
    { id: 'Lateral & Posterior Neck', label: 'Lateral & Posterior Neck' },
  ];

  return (
    <div className="flex-1 overflow-y-auto bg-[#0B0F17] px-4 py-6 sm:px-6 sm:py-8">
      <div className="max-w-6xl mx-auto space-y-6 sm:space-y-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-800 pb-5 sm:pb-6">
          <div className="space-y-1.5">
            <h1 className="font-display text-2xl md:text-3xl font-bold text-slate-100">
              Scalp, Mastication &amp; Neck Musculature
            </h1>
            <p className="text-sm text-slate-400 max-w-2xl">
              Complete origin, insertion, action, innervation, blood supply, SCALP layers, and cervical triangles. Launch any muscle directly onto the 3D osteology model.
            </p>
          </div>

          <div className="relative w-full md:w-72 shrink-0">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search muscle, nerve, attachment..."
              className="w-full bg-[#121826] border border-slate-700/80 rounded-lg pl-9 pr-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-amber-400"
            />
          </div>
        </div>

        {/* Filter Bar */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar md:flex-wrap bg-[#111726] p-1.5 rounded-xl border border-slate-800/80">
          {filterTabs.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setGroupFilter(t.id)}
              className={`px-3 py-2 md:py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                groupFilter === t.id
                  ? 'bg-amber-500 text-slate-950 font-semibold'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Muscle Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {filteredMuscles.map((m) => (
            <article
              key={m.id}
              className="bg-[#101624] border border-slate-800 rounded-xl p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-xs text-rose-400 font-medium">
                      {m.subgroup}
                      {m.muscleDetails?.layerOrTriangle && (
                        <>
                          <span aria-hidden="true"> · </span>
                          <span className="text-slate-400">{m.muscleDetails.layerOrTriangle}</span>
                        </>
                      )}
                    </div>
                    <h2 className="font-display text-lg font-bold text-slate-100 mt-0.5">
                      {m.name}
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={() => onInspectIn3D(m)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-amber-300 hover:bg-amber-500 hover:text-slate-950 hover:border-amber-500 text-xs font-medium transition-colors shrink-0"
                  >
                    <Crosshair className="w-3.5 h-3.5" />
                    3D View
                  </button>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">{m.summary}</p>

                {m.muscleDetails && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5 pt-2 border-t border-slate-800/80 text-xs">
                    <div>
                      <span className="text-slate-400 font-medium block">Origin</span>
                      <span className="text-slate-200">{m.muscleDetails.origin}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 font-medium block">Insertion</span>
                      <span className="text-slate-200">{m.muscleDetails.insertion}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 font-medium block">Action</span>
                      <span className="text-slate-200">{m.muscleDetails.action}</span>
                    </div>
                    <div>
                      <span className="text-amber-300 font-medium block">Innervation</span>
                      <span className="text-slate-100">{m.muscleDetails.innervation}</span>
                    </div>
                  </div>
                )}
              </div>

              <div className="pt-3 border-t border-slate-800/70 text-xs text-emerald-300/95 leading-relaxed">
                <span className="font-semibold">Clinical Pearl: </span>
                {m.clinicalPearl}
              </div>
            </article>
          ))}
        </div>

        {/* High-Yield 5 Layers of the SCALP */}
        <section className="space-y-3 pt-4">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-100">
              The 5 Layers of the Scalp (SCALP Mnemonic)
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Superficial to deep histology and high-yield surgical/infection planes.
            </p>
          </div>
          <div className="border border-slate-800 rounded-xl bg-[#101624] divide-y divide-slate-800/80">
            {SCALP_LAYERS.map((layer) => (
              <div key={layer.letter} className="p-4 flex flex-col sm:flex-row sm:items-center gap-3">
                <div className="flex items-center gap-3 sm:w-64 shrink-0">
                  <span className="font-mono-tabular text-base font-bold text-amber-400 w-6">
                    {layer.letter}
                  </span>
                  <span className="text-sm font-semibold text-slate-100">{layer.name}</span>
                </div>
                <div className="text-xs text-slate-300 flex-1 leading-relaxed">
                  {layer.summary}
                </div>
                <div className="text-xs text-emerald-300/90 sm:w-80 shrink-0 leading-relaxed">
                  {layer.clinical}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* High-Yield Neck Triangles Table */}
        <section className="space-y-3 pb-8">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-100">
              Triangles of the Neck (Boundaries &amp; Contents)
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Essential anatomical roadmap dividing the anterior, lateral, and suboccipital neck.
            </p>
          </div>
          <div className="overflow-x-auto border border-slate-800 rounded-xl bg-[#101624]">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-800 bg-[#141B2D] text-slate-400 font-semibold">
                  <th className="py-3 px-4">Triangle</th>
                  <th className="py-3 px-4">Anatomical Boundaries</th>
                  <th className="py-3 px-4">Key Contents</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {NECK_TRIANGLES.map((tri) => (
                  <tr key={tri.name} className="hover:bg-slate-800/30 align-top">
                    <td className="py-3 px-4 font-semibold text-slate-100 whitespace-nowrap">
                      {tri.name}
                    </td>
                    <td className="py-3 px-4 text-slate-300 leading-relaxed">{tri.boundaries}</td>
                    <td className="py-3 px-4 text-amber-200/95 leading-relaxed">{tri.contents}</td>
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
