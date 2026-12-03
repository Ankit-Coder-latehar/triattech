const articles = [
  {
    category: 'AI & Data Science',
    date: 'Nov 2026',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop',
    title: 'Bridging the Enterprise Generative AI Skills Gap',
    desc: 'How Fortune 500 engineering leaders are structuring LLMOps pods and securing senior AI researchers amid record talent scarcity.',
    author: 'Dr. Evelyn Vance, Head of AI Practice',
  },
  {
    category: 'Cybersecurity',
    date: 'Oct 2026',
    readTime: '8 min read',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&auto=format&fit=crop',
    title: 'Securing the Perimeter: Building a 24/7 SOC in 30 Days',
    desc: 'The blueprint for scaling tier-3 incident responders, threat hunters, and cloud compliance analysts across multi-region workloads.',
    author: 'Marcus Sterling, Chief Security Advisor',
  },
  {
    category: 'Cloud Engineering',
    date: 'Sep 2026',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&auto=format&fit=crop',
    title: 'Cloud Modernization at Scale: A Tier-1 Banking Story',
    desc: 'Case study: How Tria Tech Network deployed a 60-person Kubernetes & Terraform migration squad to shift 2,000+ microservices without downtime.',
    author: 'Alistair Ross, VP Cloud Delivery',
  },
]

export default function Insights() {
  return (
    <section id="insights" className="py-24 bg-gray-50/70 relative">
      <div className="container mx-auto px-6">

        {/* ── Section Header ── */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="inline-block bg-brand-pale text-[#FD486E] text-xs font-bold tracking-widest uppercase px-4 py-1.5 rounded-full mb-3.5 border border-[#FD486E]/15">
              Workforce Intelligence
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 leading-tight">
              Research &amp; <span className="text-triatech-gradient">Market Insights</span>
            </h2>
            <p className="text-gray-500 text-base mt-3 leading-relaxed">
              Proprietary research, salary benchmarks, and actionable workforce trends curated by Tria Tech Network&apos;s global technology analysts.
            </p>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 border-2 border-gray-900 text-gray-900 font-bold text-sm px-6 py-3.5 rounded-full hover:bg-triatech-gradient hover:border-transparent hover:text-white transition-all duration-300 w-fit self-start md:self-end hover:shadow-accent"
          >
            <span>Access All Research</span>
            <i className="fa fa-arrow-right text-xs"></i>
          </a>
        </div>

        {/* ── Featured & Article Grid ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">

          {/* ── Featured Annual Report Hero Card (5 cols) ── */}
          <div className="lg:col-span-5 bg-brand-dark rounded-3xl p-8 sm:p-10 text-white flex flex-col justify-between shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 inset-x-0 h-1 bg-triatech-gradient" />
            <div
              className="absolute -top-24 -right-24 w-72 h-72 rounded-full blur-3xl opacity-25 pointer-events-none"
              style={{ background: 'linear-gradient(135deg, #FF7A59, #FC2B7B)' }}
            />

            <div className="relative z-10">
              <div className="flex items-center justify-between mb-6">
                <span className="inline-flex items-center gap-1.5 bg-triatech-gradient text-white text-[11px] font-black uppercase tracking-widest px-3.5 py-1.5 rounded-full shadow-accent">
                  <i className="fas fa-fire-alt text-[10px]"></i> Flagship Report
                </span>
                <span className="text-xs text-gray-400 font-semibold">Q4 2026 Edition</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-black text-white leading-tight mb-4">
                Global Tech Talent &amp; Salary Benchmark 2026
              </h3>

              <p className="text-gray-300 text-sm leading-relaxed mb-6">
                Our comprehensive survey of 4,500+ CTOs and 12,000+ senior developers across 42 countries. Includes compensation trends, remote hiring policies, and AI productivity indexes.
              </p>

              <div className="space-y-2.5 mb-8 text-xs text-gray-200">
                <div className="flex items-center gap-2">
                  <i className="fas fa-check-circle text-[#FD486E]"></i>
                  <span>AI Architect compensation up 28% YoY</span>
                </div>
                <div className="flex items-center gap-2">
                  <i className="fas fa-check-circle text-[#FD486E]"></i>
                  <span>Hybrid vs. Remote enterprise retention analysis</span>
                </div>
                <div className="flex items-center gap-2">
                  <i className="fas fa-check-circle text-[#FD486E]"></i>
                  <span>Global tax &amp; compliance map across 50 countries</span>
                </div>
              </div>
            </div>

            <div className="relative z-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <span className="block text-xs text-gray-400 font-medium">Format: PDF • 64 Pages</span>
                <span className="text-xs text-white font-semibold">Free Executive Download</span>
              </div>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-triatech-gradient text-white font-bold px-6 py-3 rounded-full text-xs hover:opacity-95 transition-all shadow-accent hover:shadow-accent-lg"
              >
                <span>Download Report</span>
                <i className="fa fa-download text-xs"></i>
              </a>
            </div>
          </div>

          {/* ── 3 Editorial Article Cards (7 cols) ── */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
            {articles.map((item, i) => (
              <div
                key={i}
                className="bg-white rounded-3xl p-6 sm:p-7 border border-gray-200/80 shadow-card hover:shadow-card-lg hover:border-[#FD486E]/50 transition-all duration-300 flex flex-col sm:flex-row gap-6 items-center group cursor-pointer"
              >
                <div className="w-full sm:w-48 h-44 sm:h-auto self-stretch rounded-2xl overflow-hidden flex-shrink-0 relative">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-2.5 left-2.5 bg-brand-dark/80 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1 rounded-md">
                    {item.category}
                  </div>
                </div>

                <div className="flex flex-col justify-between flex-1 w-full">
                  <div>
                    <div className="flex items-center gap-3 text-xs text-gray-400 mb-2">
                      <span>{item.date}</span>
                      <span>•</span>
                      <span>{item.readTime}</span>
                    </div>

                    <h4 className="text-base sm:text-lg font-bold text-gray-900 group-hover:text-[#FD486E] transition-colors leading-snug mb-2">
                      {item.title}
                    </h4>

                    <p className="text-xs sm:text-sm text-gray-500 leading-relaxed line-clamp-2 mb-4">
                      {item.desc}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                    <span className="text-[11px] font-semibold text-gray-400 italic">
                      By {item.author}
                    </span>
                    <span className="text-xs font-bold text-gray-900 group-hover:text-[#FD486E] flex items-center gap-1 transition-colors">
                      Read Full Article <i className="fa fa-arrow-right text-[10px] group-hover:translate-x-1 transition-transform"></i>
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  )
}
