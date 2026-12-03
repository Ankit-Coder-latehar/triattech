import { useState } from 'react'

const domains = [
  {
    icon: 'fa-cloud',
    title: 'Cloud & Infrastructure',
    desc: 'Enterprise multi-cloud architects, AWS/Azure/GCP migration engineers, and Kubernetes infrastructure specialists.',
    jobs: '2,340',
    tags: ['AWS', 'Azure', 'Kubernetes', 'Terraform'],
  },
  {
    icon: 'fa-robot',
    title: 'AI & Machine Learning',
    desc: 'Research scientists, LLM fine-tuning leads, ML platform engineers, and MLOps deployment specialists.',
    jobs: '1,890',
    tags: ['PyTorch', 'OpenAI', 'LangChain', 'MLOps'],
  },
  {
    icon: 'fa-shield-alt',
    title: 'Cybersecurity & Governance',
    desc: 'SOC tier-3 analysts, penetration testers, Cloud security architects, and CISSP-certified GRC specialists.',
    jobs: '3,100',
    tags: ['Zero Trust', 'SOC 2', 'SIEM', 'CrowdStrike'],
  },
  {
    icon: 'fa-chart-bar',
    title: 'Data & Analytics',
    desc: 'Data platform engineers, Snowflake developers, streaming analytics leads, and Databricks data architects.',
    jobs: '2,750',
    tags: ['Snowflake', 'Databricks', 'dbt', 'Kafka'],
  },
  {
    icon: 'fa-code',
    title: 'Application Engineering',
    desc: 'Full-stack software engineers, React & TypeScript frontend specialists, Go & Node backend system designers.',
    jobs: '4,200',
    tags: ['React', 'TypeScript', 'Node.js', 'Go'],
  },
  {
    icon: 'fa-infinity',
    title: 'DevOps & Site Reliability',
    desc: 'SRE leads, CI/CD pipeline automation architects, observability leads, and infrastructure cost optimizers.',
    jobs: '1,650',
    tags: ['Docker', 'GitLab', 'ArgoCD', 'Prometheus'],
  },
]

export default function Expertise() {
  const [hovered, setHovered] = useState(null)

  return (
    <section id="expertise" className="py-24 bg-white relative">
      <div className="container mx-auto px-6">

        {/* ── Section Header ── */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block bg-brand-pale text-[#FD486E] text-xs font-bold tracking-widest uppercase px-4 py-1.5 rounded-full mb-3.5 border border-[#FD486E]/15">
            Technical Domains
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 leading-tight mb-4">
            Specialized Practice Groups in <span className="text-triatech-gradient">Every Tech Vertical</span>
          </h2>
          <p className="text-gray-500 text-base sm:text-lg leading-relaxed">
            Our talent acquisition teams are specialized by technical vertical. We understand system architecture, code quality, and delivery pressures because we speak your tech stack.
          </p>
        </div>

        {/* ── 6 Tech Domains Grid ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
          {domains.map((d, i) => (
            <div
              key={i}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              className={`relative border rounded-3xl p-7 sm:p-8 cursor-pointer transition-all duration-300 flex flex-col justify-between group
                ${hovered === i
                  ? 'border-[#FD486E]/60 shadow-card-lg -translate-y-1 bg-gradient-to-b from-white to-[#FFF5F6]'
                  : 'border-gray-200/80 hover:border-[#FD486E]/50 shadow-card bg-white'
                }`}
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl transition-all duration-300
                      ${hovered === i ? 'bg-triatech-gradient text-white shadow-accent' : 'bg-brand-pale text-[#FD486E]'}`}
                  >
                    <i className={`fa ${d.icon}`}></i>
                  </div>

                  <span className={`text-xs font-bold px-3 py-1 rounded-full transition-all duration-300 flex items-center gap-1.5
                    ${hovered === i ? 'bg-triatech-gradient text-white shadow-accent' : 'text-gray-700 bg-brand-pale'}`}>
                    <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${hovered === i ? 'bg-white' : 'bg-emerald-500'}`} />
                    <span>{d.jobs} Open Roles</span>
                  </span>
                </div>

                <h3 className="text-xl font-black text-gray-900 mb-2.5 transition-colors">
                  {d.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-500 mb-6 leading-relaxed">
                  {d.desc}
                </p>
              </div>

              <div className="pt-4 border-t border-gray-100 flex flex-wrap gap-1.5">
                {d.tags.map((tag, j) => (
                  <span
                    key={j}
                    className="text-[11px] font-semibold text-gray-600 bg-gray-100 px-2.5 py-1 rounded-lg group-hover:bg-brand-pale group-hover:text-[#FD486E] transition-colors"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* ── Bottom Section CTA ── */}
        <div className="text-center bg-gray-50 rounded-3xl p-8 sm:p-10 border border-gray-200/80 max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-center sm:text-left">
            <h4 className="text-xl font-bold text-gray-900 mb-1">Looking for a specific tech stack not listed?</h4>
            <p className="text-gray-500 text-sm">We maintain an active network of over 600,000 vetted IT professionals worldwide.</p>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 bg-triatech-gradient text-white font-bold
                       px-8 py-3.5 rounded-full shadow-accent hover:shadow-accent-lg
                       hover:-translate-y-0.5 transition-all duration-300 text-sm whitespace-nowrap flex-shrink-0"
          >
            <span>Request Custom Squad</span>
            <i className="fa fa-arrow-right text-xs"></i>
          </a>
        </div>

      </div>
    </section>
  )
}
