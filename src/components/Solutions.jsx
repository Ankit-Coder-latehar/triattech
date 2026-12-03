export default function Solutions() {
  const cards = [
    {
      badge: 'Fastest Ramp-Up',
      icon: 'fa-users-cog',
      title: 'IT Staff Augmentation',
      desc:  'Rapidly scale engineering capacity with pre-vetted senior software engineers, DevOps leads, and cloud architects deployed in 48 hours.',
      metrics: '48hr SLA • 600K+ Talent Pool',
      features: [
        'Contract, contract-to-hire & payroll services',
        'Top 3% rigorous technical coding assessments',
        'Multi-stage background & compliance verification',
        'Seamless time zone alignment & rapid onboarding',
      ],
      featured: true,
    },
    {
      badge: 'Executive & Strategic',
      icon: 'fa-user-tie',
      title: 'Permanent Recruitment',
      desc:  'Build enduring engineering leadership and critical technical capability with precision-matched direct hires who align with your culture.',
      metrics: '90-Day Guarantee • 98% Match Rate',
      features: [
        'Executive search for VP, CTO & Director tiers',
        'Comprehensive technical & cultural evaluation',
        'Deep salary benchmarking & offer negotiation support',
        'Industry-leading 90-day replacement guarantee',
      ],
      featured: false,
    },
    {
      badge: 'Accountable Delivery',
      icon: 'fa-project-diagram',
      title: 'Managed Project Solutions',
      desc:  'Outcome-based delivery models where Tria Tech Network takes end-to-end accountability — from legacy migration to custom AI platform buildouts.',
      metrics: 'Fixed-Price / T&M • Dedicated PMO',
      features: [
        'Dedicated Delivery Managers & Scrum teams',
        'Rigorous Milestone & SLA-driven governance',
        'Modern Agile & DevOps development frameworks',
        'Full IP ownership transferred seamlessly upon release',
      ],
      featured: false,
    },
    {
      badge: 'Enterprise MSP',
      icon: 'fa-cogs',
      title: 'Managed Services (MSP)',
      desc:  'Consolidate, govern, and optimize your entire contingent workforce ecosystem with enterprise-grade vendor neutrality and cost efficiency.',
      metrics: 'Global Compliance • 18% Avg Cost Savings',
      features: [
        'End-to-end vendor management & invoice consolidation',
        'Real-time workforce intelligence & rate benchmarking',
        'Strict worker classification & cross-border compliance',
        'Automated onboarding & offboarding workflows',
      ],
      featured: false,
    },
  ]

  return (
    <section id="solutions" className="py-24 bg-gray-50/70 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">

        {/* ── Section Header ── */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block bg-brand-pale text-[#FD486E] text-xs font-bold tracking-widest uppercase px-4 py-1.5 rounded-full mb-3.5 border border-[#FD486E]/15">
            Core Service Offerings
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 leading-tight mb-4">
            End-to-End <span className="text-triatech-gradient">IT Workforce &amp; Project Solutions</span>
          </h2>
          <p className="text-gray-500 text-base sm:text-lg leading-relaxed">
            From deploying a single high-impact niche specialist to managing multi-million-dollar technology programmes, Tria Tech Network provides flexible models tailored to enterprise velocity.
          </p>
        </div>

        {/* ── 4 Solutions Cards Grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {cards.map((card, i) => (
            <div
              key={i}
              className={`relative rounded-3xl p-8 sm:p-10 border transition-all duration-300 flex flex-col justify-between group overflow-hidden
                ${card.featured
                  ? 'bg-brand-dark border-transparent text-white shadow-2xl hover:-translate-y-1'
                  : 'bg-white border-gray-200/80 shadow-card hover:border-[#FD486E]/50 hover:shadow-card-lg hover:-translate-y-1'
                }`}
            >
              {/* Gradient glow on featured dark card */}
              {card.featured ? (
                <>
                  <div
                    className="absolute -top-24 -right-24 w-64 h-64 rounded-full blur-3xl opacity-25 pointer-events-none"
                    style={{ background: 'linear-gradient(135deg, #FF7A59, #FC2B7B)' }}
                  />
                  <div className="absolute top-0 inset-x-0 h-1 bg-triatech-gradient" />
                </>
              ) : (
                <div className="absolute top-0 left-8 right-8 h-1 bg-gray-200 group-hover:bg-triatech-gradient transition-all duration-300 rounded-b-full" />
              )}

              <div className="relative z-10">
                {/* Header row with Badge & Icon */}
                <div className="flex items-center justify-between mb-6">
                  <div
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl transition-all duration-300 shadow-sm
                      ${card.featured
                        ? 'bg-triatech-gradient text-white shadow-accent'
                        : 'bg-brand-pale text-[#FD486E] group-hover:bg-triatech-gradient group-hover:text-white group-hover:shadow-accent'}`}
                  >
                    <i className={`fa ${card.icon}`}></i>
                  </div>

                  <span
                    className={`text-[11px] font-black uppercase tracking-wider px-3.5 py-1.5 rounded-full
                      ${card.featured
                        ? 'bg-white/15 text-white border border-white/20'
                        : 'bg-gray-100 text-gray-700 group-hover:bg-brand-pale group-hover:text-[#FD486E] transition-colors'}`}
                  >
                    {card.badge}
                  </span>
                </div>

                {/* Title & Desc */}
                <h3 className={`text-2xl font-black mb-3 transition-colors ${card.featured ? 'text-white' : 'text-gray-900'}`}>
                  {card.title}
                </h3>
                <p className={`text-sm leading-relaxed mb-6 ${card.featured ? 'text-gray-300' : 'text-gray-600'}`}>
                  {card.desc}
                </p>

                {/* Metrics Pill */}
                <div className={`inline-flex items-center gap-2 text-xs font-bold px-3.5 py-1.5 rounded-xl mb-6
                  ${card.featured ? 'bg-white/10 text-gray-200' : 'bg-brand-pale text-gray-800'}`}>
                  <i className="fas fa-chart-line text-[11px] text-[#FD486E]"></i>
                  <span>{card.metrics}</span>
                </div>

                {/* Features List */}
                <ul className="space-y-2.5 mb-8">
                  {card.features.map((f, j) => (
                    <li key={j} className={`flex items-start gap-2.5 text-xs sm:text-sm leading-snug
                      ${card.featured ? 'text-gray-200' : 'text-gray-700'}`}>
                      <i className="fa fa-check text-xs text-[#FD486E] mt-1 flex-shrink-0"></i>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom CTA Action */}
              <div className={`relative z-10 pt-6 border-t ${card.featured ? 'border-white/10' : 'border-gray-100'}`}>
                <a
                  href="#contact"
                  className={`inline-flex items-center justify-between w-full font-bold text-sm px-6 py-3.5 rounded-full transition-all duration-300
                    ${card.featured
                      ? 'bg-triatech-gradient text-white shadow-accent hover:shadow-accent-lg hover:-translate-y-0.5'
                      : 'bg-brand text-white hover:bg-triatech-gradient shadow-brand hover:shadow-accent'}`}
                >
                  <span>Explore Engagement Options</span>
                  <i className="fa fa-arrow-right text-xs"></i>
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
