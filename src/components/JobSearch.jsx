import { useState } from 'react'

export default function JobSearch() {
  const [keyword, setKeyword] = useState('')
  const [location, setLocation] = useState('')
  const [type, setType] = useState('')

  const popular = [
    { label: 'Cloud Architect', count: '1.2k' },
    { label: 'Senior Full Stack', count: '2.4k' },
    { label: 'Cybersecurity Analyst', count: '890' },
    { label: 'AI/ML Engineer', count: '1.5k' },
    { label: 'DevOps / SRE', count: '950' },
    { label: 'Data Engineer', count: '1.1k' },
  ]

  return (
    <section id="jobs" className="relative z-20 pb-16 bg-white">
      <div className="container mx-auto px-6">
        {/* Floating Command Center Card */}
        <div className="-mt-12 sm:-mt-16 bg-white rounded-3xl border border-gray-200/80 shadow-card-lg p-6 sm:p-10 relative overflow-hidden">
          {/* Top gradient hairline */}
          <div className="absolute top-0 inset-x-0 h-1 bg-triatech-gradient" />

          <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-8 gap-4 pb-6 border-b border-gray-100">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-triatech-gradient mb-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Live Job Board • 15,400+ Active Openings
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
                Explore Enterprise <span className="text-triatech-gradient">Technology Careers</span>
              </h2>
            </div>
            <p className="text-gray-500 text-xs sm:text-sm max-w-md lg:text-right">
              Direct access to pre-cleared contract and permanent positions at global technology leaders.
            </p>
          </div>

          {/* Search Inputs Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 sm:gap-4 mb-6">
            {/* Keyword (5 cols) */}
            <div className="lg:col-span-5 flex items-center gap-3 bg-gray-50/80 border border-gray-200
                            rounded-2xl px-5 py-3.5 focus-within:border-[#FD486E] focus-within:bg-white
                            focus-within:ring-2 focus-within:ring-[#FD486E]/15 transition-all">
              <i className="fa fa-search text-[#FD486E] text-sm flex-shrink-0"></i>
              <input
                type="text"
                value={keyword}
                onChange={e => setKeyword(e.target.value)}
                placeholder="Job title, skill (e.g. AWS, React, Python)…"
                className="flex-1 bg-transparent border-none outline-none text-sm text-gray-900 placeholder-gray-400 font-medium"
              />
            </div>

            {/* Location (4 cols) */}
            <div className="lg:col-span-4 flex items-center gap-3 bg-gray-50/80 border border-gray-200
                            rounded-2xl px-5 py-3.5 focus-within:border-[#FD486E] focus-within:bg-white
                            focus-within:ring-2 focus-within:ring-[#FD486E]/15 transition-all">
              <i className="fa fa-map-marker-alt text-[#FD486E] text-sm flex-shrink-0"></i>
              <input
                type="text"
                value={location}
                onChange={e => setLocation(e.target.value)}
                placeholder="City, Country, or Remote…"
                className="flex-1 bg-transparent border-none outline-none text-sm text-gray-900 placeholder-gray-400 font-medium"
              />
            </div>

            {/* Job Type + CTA (3 cols) */}
            <div className="sm:col-span-2 lg:col-span-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="flex-1 flex items-center gap-2 bg-gray-50/80 border border-gray-200 rounded-2xl
                              px-4 py-3.5 focus-within:border-[#FD486E] focus-within:bg-white
                              focus-within:ring-2 focus-within:ring-[#FD486E]/15 transition-all">
                <i className="fa fa-filter text-[#FD486E] text-sm flex-shrink-0"></i>
                <select
                  value={type}
                  onChange={e => setType(e.target.value)}
                  className="w-full bg-transparent border-none outline-none text-sm text-gray-700 font-medium cursor-pointer"
                >
                  <option value="">All Types</option>
                  <option>Contract (W2 / C2C)</option>
                  <option>Direct Placement</option>
                  <option>100% Remote</option>
                  <option>Hybrid</option>
                </select>
              </div>

              <button
                className="bg-triatech-gradient text-white font-bold px-6 py-3.5 rounded-2xl
                           flex items-center justify-center gap-2 hover:opacity-95 transition-all duration-300
                           shadow-accent hover:shadow-accent-lg hover:-translate-y-0.5 whitespace-nowrap flex-shrink-0"
              >
                <span>Search</span>
                <i className="fa fa-arrow-right text-xs"></i>
              </button>
            </div>
          </div>

          {/* Quick Filter Tags Row */}
          <div className="flex flex-wrap items-center gap-2 pt-2">
            <span className="text-gray-400 text-xs font-bold uppercase tracking-wider mr-1">Trending:</span>
            {popular.map((item, i) => (
              <button
                key={i}
                onClick={() => setKeyword(item.label)}
                className="bg-gray-100 hover:bg-triatech-gradient hover:text-white text-gray-700 text-xs font-semibold px-3.5 py-1.5 rounded-xl
                           transition-all duration-200 flex items-center gap-1.5 shadow-sm hover:shadow-accent"
              >
                <span>{item.label}</span>
                <span className="text-[10px] opacity-65 font-mono">({item.count})</span>
              </button>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
