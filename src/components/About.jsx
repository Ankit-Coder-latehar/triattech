export default function About() {
  const achievements = [
    { value: '25+',   label: 'Years of Excellence',  sub: 'Founded in 1999' },
    { value: '50+',   label: 'Countries Active',     sub: 'Global Footprint' },
    { value: '600K+', label: 'Vetted IT Experts',     sub: 'Proprietary Pool' },
    { value: '98%',   label: 'Partner Retention',    sub: 'Fortune 500 Clients' },
  ]

  const highlights = [
    { icon: 'fa-trophy',     title: 'Top Tech Workforce Partner', desc: 'Recognized globally for precision placement and high retention.' },
    { icon: 'fa-shield-alt', title: 'Full Compliance & Security', desc: 'GDPR, ISO 27001, and SOC-2 compliant workforce pipelines.' },
    { icon: 'fa-leaf',       title: 'Carbon-Neutral Operations',  desc: 'Net-zero carbon footprint commitment across all global offices.' },
  ]

  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative ambient background */}
      <div className="absolute top-1/2 left-0 w-96 h-96 rounded-full bg-brand-pale blur-3xl pointer-events-none -translate-y-1/2 opacity-70" />
      <div className="absolute top-1/3 right-0 w-80 h-80 rounded-full bg-accent-light blur-3xl pointer-events-none opacity-40" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* ── Left Column: Editorial Story (6 cols) ── */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 bg-brand-pale text-[#FD486E] text-xs font-bold tracking-widest uppercase px-4 py-1.5 rounded-full mb-5 border border-[#FD486E]/15">
              <i className="fas fa-building text-xs"></i>
              About Tria Tech Network
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 leading-tight mb-6">
              Global IT Talent Partner Powering{' '}
              <span className="text-triatech-gradient">Digital Transformation</span>
            </h2>

            <p className="text-gray-600 text-base sm:text-lg leading-relaxed mb-6">
              Tria Tech Network is an international technology workforce and managed solutions powerhouse. We connect the world&apos;s most innovative enterprises with specialized engineering talent that accelerates product delivery and transforms markets.
            </p>

            <p className="text-gray-500 text-sm sm:text-base leading-relaxed mb-8">
              We believe human ingenuity, backed by rigorous technical vetting and adaptive project management, is the ultimate competitive advantage. From Silicon Valley scale-ups to global financial institutions, we build the teams that engineer the future.
            </p>

            {/* Highlights List */}
            <div className="space-y-4 mb-10">
              {highlights.map((h, i) => (
                <div key={i} className="flex items-start gap-4 p-3.5 rounded-2xl hover:bg-gray-50 transition-colors group">
                  <div className="w-10 h-10 rounded-xl bg-brand-pale text-[#FD486E] flex items-center justify-center flex-shrink-0 group-hover:bg-triatech-gradient group-hover:text-white group-hover:shadow-accent transition-all shadow-sm">
                    <i className={`fa ${h.icon} text-sm`}></i>
                  </div>
                  <div>
                    <strong className="block text-gray-900 text-sm font-bold mb-0.5">{h.title}</strong>
                    <span className="text-gray-500 text-xs leading-relaxed block">{h.desc}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2.5 bg-triatech-gradient text-white font-bold
                           px-8 py-4 rounded-full shadow-accent hover:shadow-accent-lg transition-all duration-300
                           hover:-translate-y-0.5 text-sm"
              >
                <span>Partner With Us</span>
                <i className="fa fa-arrow-right text-xs"></i>
              </a>
              <a
                href="#team"
                className="inline-flex items-center gap-2 text-gray-900 font-bold text-sm px-6 py-4 rounded-full hover:bg-brand-pale hover:text-[#FD486E] transition-colors"
              >
                <span>Meet Leadership Team</span>
                <i className="fa fa-chevron-right text-xs text-[#FD486E]"></i>
              </a>
            </div>
          </div>

          {/* ── Right Column: High-Impact Visual Showcase (6 cols) ── */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-lg">

              {/* Main Image with subtle gradient rim */}
              <div className="relative rounded-3xl p-[2px] bg-triatech-gradient shadow-2xl">
                <div className="relative rounded-[22px] overflow-hidden border-2 border-white aspect-[4/4.5] group bg-brand-dark">
                  <img
                    src="https://images.unsplash.com/photo-1531482615713-2afd69097998?w=900&auto=format&fit=crop"
                    alt="Tria Tech Network executive team collaboration"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-transparent to-transparent" />

                  <div className="absolute bottom-6 left-6 right-6 text-white">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-triatech-gradient animate-pulse" />
                      <span className="text-xs uppercase tracking-widest font-bold text-[#FF7A59]">Global Hubs</span>
                    </div>
                    <h4 className="text-xl font-black text-white">Enterprise Engineering Hubs</h4>
                    <p className="text-xs text-gray-300 mt-1">Delivering across Americas, EMEA, and APAC</p>
                  </div>
                </div>
              </div>

              {/* Overlapping Achievement Card (Top Left) */}
              <div className="hidden sm:flex absolute -top-6 -left-6 bg-white rounded-2xl p-4 shadow-xl border border-gray-100 items-center gap-3.5 z-20">
                <div className="w-12 h-12 rounded-xl bg-triatech-gradient text-white flex items-center justify-center font-black text-xl shadow-accent">
                  <i className="fas fa-medal text-sm"></i>
                </div>
                <div>
                  <strong className="block text-gray-900 text-lg font-black leading-none">25 Years</strong>
                  <span className="text-gray-500 text-xs font-semibold">Of IT Staffing Mastery</span>
                </div>
              </div>

              {/* Overlapping Stats Grid (Bottom Right) */}
              <div className="hidden sm:block absolute -bottom-8 -right-6 bg-white/95 backdrop-blur-md rounded-2xl p-5 shadow-2xl border border-gray-100 max-w-[260px] z-20">
                <div className="grid grid-cols-2 gap-4">
                  {achievements.map((item, i) => (
                    <div key={i} className="text-left">
                      <strong className="block text-xl font-black text-triatech-gradient leading-none mb-1">
                        {item.value}
                      </strong>
                      <span className="text-[11px] font-bold text-gray-800 leading-tight block">
                        {item.label}
                      </span>
                      <span className="text-[10px] text-gray-400 block mt-0.5">{item.sub}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
