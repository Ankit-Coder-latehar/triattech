export default function CTABanner() {
  return (
    <section className="relative bg-triatech-gradient py-16 overflow-hidden">
      {/* Subtle light flares */}
      <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-white/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-black/15 blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="max-w-xl">
            <h2 className="text-2xl sm:text-3xl font-black text-white mb-2 leading-tight drop-shadow-sm">
              Ready to Build Your World-Class Tech Team?
            </h2>
            <p className="text-white/90 text-sm sm:text-base">
              Tell us about your challenge. Our team will respond within 2 business hours.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 bg-brand-dark text-white font-bold
                         px-8 py-4 rounded-full hover:bg-white hover:text-gray-900 transition-all duration-300
                         hover:-translate-y-0.5 shadow-brand-lg w-full sm:w-auto"
            >
              Get in Touch <i className="fa fa-arrow-right text-sm"></i>
            </a>
            <a
              href="#solutions"
              className="inline-flex items-center justify-center gap-2 border-2 border-white/80 text-white font-bold
                         px-8 py-4 rounded-full hover:bg-white hover:text-[#FD486E] hover:border-white transition-all duration-300 hover:-translate-y-0.5 w-full sm:w-auto"
            >
              Explore Solutions
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
