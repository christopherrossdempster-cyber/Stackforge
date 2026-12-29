import { Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  GLOSSARY_CATEGORIES,
  GLOSSARY_ENTRIES,
  type GlossaryCategory,
} from '../data/glossary';

function FullJourneyDiagram() {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6">
      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-5">
        <h2 className="text-base font-bold text-slate-900">
          The big picture: from your laptop to a live app
        </h2>
        <span className="text-xs text-slate-500">How all the tools fit together</span>
      </div>
      <div className="overflow-x-auto">
        <svg
          viewBox="0 0 880 128"
          className="w-full min-w-[680px] h-auto"
          role="img"
          aria-label="Full journey diagram: Write code in Editor, run on Localhost via Terminal, save checkpoints in Git, and deploy online to Browser, Server, and Database"
        >
          {[
            { x: 10, title: '1. Code Editor', sub: 'Write HTML, CSS, JS', fill: '#F8FAFC', stroke: '#CBD5E1', text: '#0F172A', subText: '#64748B' },
            { x: 230, title: '2. Terminal + Node', sub: 'Install & preview locally', fill: '#F8FAFC', stroke: '#CBD5E1', text: '#0F172A', subText: '#64748B' },
            { x: 450, title: '3. Git Save Points', sub: 'Branches & commits', fill: '#EFF6FF', stroke: '#1D4ED8', text: '#1E3A8A', subText: '#1D4ED8' },
            { x: 670, title: '4. Live Internet', sub: 'Server + DB + HTTPS', fill: '#0F172A', stroke: '#0F172A', text: '#FFFFFF', subText: '#CBD5E1' },
          ].map((node, idx) => (
            <g key={node.title}>
              <rect
                x={node.x}
                y={22}
                width={190}
                height={80}
                rx={10}
                fill={node.fill}
                stroke={node.stroke}
                strokeWidth="1.2"
              />
              <text
                x={node.x + 95}
                y={56}
                textAnchor="middle"
                fill={node.text}
                fontSize="13.5"
                fontWeight="600"
                fontFamily="DM Sans, sans-serif"
              >
                {node.title}
              </text>
              <text
                x={node.x + 95}
                y={78}
                textAnchor="middle"
                fill={node.subText}
                fontSize="11.5"
                fontFamily="DM Sans, sans-serif"
              >
                {node.sub}
              </text>
              {idx < 3 && (
                <>
                  <line
                    x1={node.x + 194}
                    y1={62}
                    x2={node.x + 222}
                    y2={62}
                    stroke="#1D4ED8"
                    strokeWidth="1.8"
                  />
                  <polygon
                    points={`${node.x + 218},57 ${node.x + 226},62 ${node.x + 218},67`}
                    fill="#1D4ED8"
                  />
                </>
              )}
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}

export function GlossaryView() {
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState<GlossaryCategory | 'all'>('all');

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return GLOSSARY_ENTRIES.filter((entry) => {
      if (category !== 'all' && entry.category !== category) return false;
      if (!q) return true;
      return (
        entry.term.toLowerCase().includes(q) ||
        entry.whatItIs.toLowerCase().includes(q) ||
        entry.analogy.toLowerCase().includes(q) ||
        entry.whyItMatters.toLowerCase().includes(q)
      );
    });
  }, [category, searchQuery]);

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="pb-6 border-b border-slate-200">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
          Plain-English Glossary
        </h1>
        <p className="text-sm sm:text-base text-slate-600 mt-1 max-w-[62ch]">
          Every coding and setup word explained without jargon — what it actually is, an everyday
          analogy, and why you need it when building real applications.
        </p>
      </div>

      <FullJourneyDiagram />

      {/* Search + Category Filter Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="relative w-full lg:max-w-sm">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search a word (e.g. API, Git, .env)..."
            aria-label="Search glossary terms"
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/60 rounded-lg">
          {GLOSSARY_CATEGORIES.map((cat) => {
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Count */}
      <p className="text-xs text-slate-500 tabular-nums">
        Showing {filtered.length} of {GLOSSARY_ENTRIES.length} terms
      </p>

      {/* Term Cards */}
      {filtered.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-8 text-center text-sm text-slate-600">
          No matching terms found. Try clearing your search or choosing &ldquo;All Terms&rdquo;.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((item) => (
            <article
              key={item.term}
              className="bg-white border border-slate-200 rounded-xl p-6 space-y-3"
            >
              <div className="flex items-baseline justify-between gap-3">
                <h2 className="text-lg font-bold text-slate-900">{item.term}</h2>
                <span className="text-xs text-slate-500 whitespace-nowrap shrink-0">
                  {GLOSSARY_CATEGORIES.find((c) => c.id === item.category)?.label}
                </span>
              </div>

              <p className="text-sm text-slate-800 leading-relaxed">{item.whatItIs}</p>

              <div className="pt-3 border-t border-slate-100 space-y-2.5">
                <div>
                  <p className="text-xs font-semibold text-[#1D4ED8] mb-0.5">Everyday analogy</p>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.analogy}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-700 mb-0.5">Why it matters</p>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.whyItMatters}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
