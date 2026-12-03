import { useState, useEffect } from 'react'
import BrandLogo from './BrandLogo'

const navItems = [
  {
    label: 'Solutions',
    href: '#solutions',
    cols: [
      {
        heading: 'Workforce Solutions',
        links: [
          { icon: 'fa-users',           text: 'IT Staff Augmentation' },
          { icon: 'fa-briefcase',       text: 'Permanent Recruitment' },
          { icon: 'fa-tasks',           text: 'Managed Services' },
          { icon: 'fa-project-diagram', text: 'Project Solutions' },
        ],
      },
      {
        heading: 'By Industry',
        links: [
          { icon: 'fa-landmark',   text: 'Financial Services' },
          { icon: 'fa-heartbeat',  text: 'Healthcare & Life Sciences' },
          { icon: 'fa-industry',   text: 'Manufacturing' },
          { icon: 'fa-shield-alt', text: 'Government & Defense' },
        ],
      },
    ],
    promo: {
      title: 'Scale Your Tech Team',
      desc: 'Access 600,000+ pre-vetted IT professionals globally in 48 hours.',
      cta: 'Get Started',
    },
  },
  {
    label: 'Expertise',
    href: '#expertise',
    cols: [
      {
        heading: 'Tech Domains',
        links: [
          { icon: 'fa-cloud',      text: 'Cloud & Infrastructure' },
          { icon: 'fa-robot',      text: 'AI & Machine Learning' },
          { icon: 'fa-lock',       text: 'Cybersecurity' },
          { icon: 'fa-chart-bar',  text: 'Data & Analytics' },
          { icon: 'fa-code',       text: 'Application Development' },
          { icon: 'fa-infinity',   text: 'DevOps & Automation' },
        ],
      },
      {
        heading: 'Emerging Tech',
        links: [
          { icon: 'fa-link',         text: 'Blockchain' },
          { icon: 'fa-vr-cardboard', text: 'AR / VR / XR' },
          { icon: 'fa-microchip',    text: 'Embedded Systems' },
          { icon: 'fa-satellite',    text: 'IoT Solutions' },
        ],
      },
    ],
  },
  {
    label: 'Why Us',
    href: '#why',
  },
  {
    label: 'About Us',
    href: '#about',
  },
]

function MegaMenu({ item }) {
  if (!item.cols) return null
  return (
    <div
      className="absolute top-full left-1/2 -translate-x-1/2 mt-3 bg-white border border-gray-100
                 rounded-2xl shadow-card-lg p-6 flex gap-6 z-50 opacity-0 invisible
                 group-hover:opacity-100 group-hover:visible translate-y-2 group-hover:translate-y-0
                 transition-all duration-200 pointer-events-none group-hover:pointer-events-auto"
      style={{ minWidth: item.cols.length > 1 ? 500 : 260 }}
    >
      {item.cols.map((col, i) => (
        <div key={i} className="flex-1 min-w-[180px]">
          <h4 className="text-gray-900 text-xs font-black tracking-widest uppercase mb-3 pb-2
                         border-b border-gray-100 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-triatech-gradient" />
            {col.heading}
          </h4>
          <ul className="space-y-0.5">
            {col.links.map((link, j) => (
              <li key={j}>
                <a
                  href={item.href}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-gray-700 text-sm
                             hover:bg-triatech-gradient hover:text-white hover:pl-4 transition-all duration-150 group/link"
                >
                  <i className={`fa ${link.icon} text-[#FD486E] group-hover/link:text-white text-xs w-4 transition-colors`}></i>
                  {link.text}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
      {item.promo && (
        <div className="bg-brand-dark rounded-2xl p-5 min-w-[190px] flex flex-col justify-between relative overflow-hidden">
          <div
            className="absolute -top-10 -right-10 w-32 h-32 rounded-full blur-2xl opacity-35"
            style={{ background: 'linear-gradient(135deg, #FF7A59, #FC2B7B)' }}
          />
          <div className="relative z-10">
            <h4 className="text-white font-bold text-sm mb-1.5">{item.promo.title}</h4>
            <p className="text-gray-300 text-xs leading-relaxed mb-4">{item.promo.desc}</p>
          </div>
          <a
            href="#contact"
            className="relative z-10 inline-flex items-center gap-1.5 bg-triatech-gradient text-white text-xs font-bold px-4 py-2.5 rounded-full
                       hover:opacity-90 transition-all duration-200 w-fit shadow-accent"
          >
            <span>{item.promo.cta}</span>
            <i className="fa fa-arrow-right text-[10px]"></i>
          </a>
        </div>
      )}
    </div>
  )
}

export default function Header() {
  const [scrolled,   setScrolled]   = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-lg border-b border-gray-100 transition-all duration-300
                  ${scrolled ? 'shadow-card' : ''}`}
    >
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between gap-6 h-[76px]">

          {/* ── Official Tria Tech Network Logo ── */}
          <a href="#" className="flex items-center flex-shrink-0 group transition-transform duration-200 hover:scale-[1.02]">
            <BrandLogo theme="light" layout="horizontal" size="md" />
          </a>

          {/* ── Desktop Nav ── */}
          <nav className="hidden lg:flex items-center gap-1.5 ml-auto mr-4">
            {navItems.map((item, i) => (
              <div key={i} className="relative group">
                <a
                  href={item.href || '#'}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-full text-gray-700 text-sm
                             font-semibold hover:text-white hover:bg-triatech-gradient transition-all duration-200
                             group-hover:text-white group-hover:bg-triatech-gradient"
                >
                  {item.label}
                  {item.cols && (
                    <i className="fa fa-chevron-down text-[10px] transition-transform duration-200
                                  group-hover:rotate-180"></i>
                  )}
                </a>
                <MegaMenu item={item} />
              </div>
            ))}
          </nav>

          {/* ── Actions ── */}
          <div className="flex items-center gap-3 flex-shrink-0">
            <a
              href="#jobs"
              className="hidden xl:inline-flex items-center gap-1.5 text-sm font-semibold text-gray-700 hover:text-[#FD486E] px-3 py-2 transition-colors"
            >
              <i className="fa fa-search text-xs"></i> Find Jobs
            </a>

            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-2 bg-triatech-gradient text-white font-bold
                         text-sm px-6 py-2.5 rounded-full shadow-accent
                         hover:shadow-accent-lg hover:-translate-y-0.5
                         transition-all duration-300"
            >
              <span>Contact Us</span>
              <i className="fa fa-arrow-right text-[11px]"></i>
            </a>

            {/* Hamburger */}
            <button
              onClick={() => setMobileOpen(o => !o)}
              className="lg:hidden w-10 h-10 rounded-xl border border-gray-200 flex flex-col justify-center items-center gap-[5px] hover:border-[#FD486E] transition-colors"
              aria-label="Menu"
            >
              <span className={`block w-5 h-0.5 bg-gray-800 rounded transition-all duration-300
                ${mobileOpen ? 'translate-y-[7px] rotate-45' : ''}`}/>
              <span className={`block w-5 h-0.5 bg-gray-800 rounded transition-all duration-300
                ${mobileOpen ? 'opacity-0 scale-x-0' : ''}`}/>
              <span className={`block w-5 h-0.5 bg-gray-800 rounded transition-all duration-300
                ${mobileOpen ? '-translate-y-[7px] -rotate-45' : ''}`}/>
            </button>
          </div>
        </div>
      </div>

      {/* ── Mobile Nav ── */}
      <div className={`lg:hidden bg-white border-t border-gray-100 overflow-hidden transition-all duration-300
                       ${mobileOpen ? 'max-h-[500px]' : 'max-h-0'}`}>
        <ul className="container mx-auto px-6 py-4 space-y-1.5">
          {navItems.map((item, i) => (
            <li key={i}>
              <a
                href={item.href || '#'}
                onClick={() => setMobileOpen(false)}
                className="block px-4 py-2.5 rounded-xl text-gray-800 font-semibold
                           hover:bg-triatech-gradient hover:text-white transition-all duration-200"
              >
                {item.label}
              </a>
            </li>
          ))}
          <li className="pt-2 pb-1">
            <a href="#contact"
               onClick={() => setMobileOpen(false)}
               className="block text-center bg-triatech-gradient text-white font-bold py-3 rounded-full
                          text-sm shadow-accent">
              Contact Us
            </a>
          </li>
        </ul>
      </div>
    </header>
  )
}
