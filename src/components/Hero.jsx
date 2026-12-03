export default function Hero() {
  const stats = [
    { value: '600K+', label: 'Pre-vetted Engineers' },
    { value: '50+',   label: 'Global Markets' },
    { value: '25 Yrs',label: 'Industry Leadership' },
    { value: '98.4%', label: 'Placement Success' },
  ]

  return (
    <section className="relative bg-hero-gradient min-h-[90vh] flex items-center overflow-hidden pt-10 pb-24 sm:pb-28">

      {/* ── Ambient Gradient Lighting & Tech Grid ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Coral-to-Pink Gradient Ambient Orb Top-Right */}
        <div
          className="absolute -top-24 right-[8%] w-[560px] h-[560px] rounded-full blur-[150px] opacity-25 pointer-events-none"
          style={{ background: 'linear-gradient(135deg, #FF7A59, #FC2B7B)' }}
        />
        {/* Warm Coral Glow Bottom-Left */}
        <div
          className="absolute -bottom-32 -left-24 w-[520px] h-[520px] rounded-full blur-[160px] opacity-20 pointer-events-none"
          style={{ background: 'linear-gradient(135deg, #FF7A59, #FD486E)' }}
        />
        {/* Subtle Tech Grid */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">

          {/* ── Left Column: Headline & Value Prop (7 cols) ── */}
          <div className="lg:col-span-7 text-center lg:text-left">
            {/* Top Eyebrow Badge */}
            <div className="inline-flex items-center gap-2.5 bg-white/10 hover:bg-white/15 border border-white/15
                            text-white px-4 py-2 rounded-full text-xs font-semibold mb-7 backdrop-blur-md transition-colors shadow-sm">
              <span className="w-2 h-2 rounded-full bg-triatech-gradient animate-ping" />
              <span className="text-triatech-gradient font-extrabold">#1 Global</span>
              <span className="text-gray-200">Enterprise IT Workforce Network</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-[4.25rem] font-black text-white leading-[1.08]
                           tracking-tight mb-6">
              Powering the World&apos;s{' '}
              <span className="relative inline-block">
                <span className="text-triatech-gradient">Tech Workforce</span>
                <span className="block h-1.5 w-full rounded-full bg-triatech-gradient mt-1 opacity-85" />
              </span>
            </h1>

            {/* Description Subtitle */}
            <p className="text-gray-300 text-base sm:text-lg leading-relaxed mb-9 max-w-2xl mx-auto lg:mx-0">
              Tria Tech Network connects Fortune 500 enterprises and hyper-growth scale-ups with elite engineering talent — from rapid staff augmentation to fully managed technology delivery across 50+ countries.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-12">
              <a
                href="#solutions"
                className="inline-flex items-center justify-center gap-2.5 bg-triatech-gradient text-white font-bold
                           px-8 py-4 rounded-full shadow-accent hover:shadow-accent-lg
                           hover:-translate-y-0.5 transition-all duration-300 text-base w-full sm:w-auto text-center group"
              >
                <span>Hire Elite IT Talent</span>
                <i className="fa fa-arrow-right text-xs group-hover:translate-x-1 transition-transform"></i>
              </a>
              <a
                href="#jobs"
                className="inline-flex items-center justify-center gap-2.5 bg-white/10 border border-white/25 text-white font-semibold
                           px-8 py-4 rounded-full hover:bg-white hover:text-gray-900
                           hover:-translate-y-0.5 transition-all duration-300 text-base w-full sm:w-auto text-center backdrop-blur-sm"
              >
                <i className="fa fa-search text-xs"></i>
                <span>Explore 15,000+ Jobs</span>
              </a>
            </div>

            {/* Metrics Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 pt-7 border-t border-white/10">
              {stats.map((s, i) => (
                <div key={i} className="text-center lg:text-left">
                  <strong className="block text-2xl sm:text-3xl font-black text-white leading-none mb-1.5 tracking-tight">
                    {s.value}
                  </strong>
                  <span className="text-gray-400 text-xs font-medium leading-snug block">{s.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right Column: Interactive Tech Visual (5 cols) ── */}
          <div className="lg:col-span-5 hidden lg:flex justify-center relative">
            <div className="relative w-full max-w-[480px]">

              {/* Gradient-rimmed Frame */}
              <div className="relative rounded-3xl p-[2px] shadow-2xl bg-triatech-gradient group">
                <div className="relative rounded-[22px] overflow-hidden bg-brand-dark p-2.5">
                  <div className="relative rounded-2xl overflow-hidden aspect-[4/3.8]">
                    <img
                      src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900&auto=format&fit=crop"
                      alt="Enterprise engineering pod"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-brand-dark/20 to-transparent" />

                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                      <div>
                        <span className="text-[10px] font-bold tracking-widest uppercase text-white bg-triatech-gradient px-3 py-1 rounded-full shadow-accent">
                          Verified Squad
                        </span>
                        <h4 className="text-base font-bold text-white mt-2">Cloud &amp; AI Engineering Pod</h4>
                        <p className="text-xs text-gray-300">Deployed to Enterprise AWS Migration</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* ── Floating Badge 1: 48-Hour SLA ── */}
              <div className="absolute -top-6 -right-6 bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-xl border border-white/60 flex items-center gap-3.5 animate-float z-20">
                <div className="w-11 h-11 rounded-xl bg-triatech-gradient text-white flex items-center justify-center font-bold text-lg shadow-accent">
                  <i className="fas fa-bolt text-sm"></i>
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-600">Active SLA</span>
                  </div>
                  <strong className="block text-gray-900 text-sm font-extrabold">48-Hour Placement</strong>
                  <span className="text-gray-500 text-xs">For mission-critical roles</span>
                </div>
              </div>

              {/* ── Floating Badge 2: Client Retention ── */}
              <div className="absolute -bottom-6 -left-6 bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-xl border border-white/60 flex items-center gap-3.5 animate-float-delay-1 z-20">
                <div className="w-11 h-11 rounded-xl bg-brand-dark text-white flex items-center justify-center font-bold text-lg shadow-brand">
                  <i className="fas fa-users text-sm text-[#FD486E]"></i>
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    <i className="fas fa-star text-amber-400 text-[10px]"></i>
                    <i className="fas fa-star text-amber-400 text-[10px]"></i>
                    <i className="fas fa-star text-amber-400 text-[10px]"></i>
                    <i className="fas fa-star text-amber-400 text-[10px]"></i>
                    <i className="fas fa-star text-amber-400 text-[10px]"></i>
                  </div>
                  <strong className="block text-gray-900 text-sm font-extrabold">98.4% Client Retention</strong>
                  <span className="text-gray-500 text-xs">Top-tier talent satisfaction</span>
                </div>
              </div>

              {/* ── Experience Pill ── */}
              <div className="absolute top-1/2 -right-8 -translate-y-1/2 bg-brand-dark/95 backdrop-blur-md text-white px-4 py-2.5 rounded-full shadow-lg border border-white/20 text-xs font-bold flex items-center gap-2 z-20">
                <i className="fas fa-award text-[#FF7A59]"></i>
                <span>25+ Yrs Industry Leadership</span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
