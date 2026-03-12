import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen pt-24 pb-16 md:pt-32 md:pb-24 flex items-center bg-brand-beige overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(16,185,129,0.05),transparent_50%)]" />

      <div className="container mx-auto px-6 md:px-12 relative z-10 grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* Left Text */}
        <div className="flex flex-col items-start gap-8 max-w-xl mx-auto md:mx-0">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-green/10 text-brand-green text-sm font-semibold tracking-wide uppercase border border-brand-green/20 hover:bg-brand-green/20 transition-colors">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-green opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-green"></span>
            </span>
            SWM 2026 Ready
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-brand-dark tracking-tight leading-[1.1]">
            Automate Your <br className="hidden lg:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-green to-emerald-400">
              Waste Compliance
            </span>
          </h1>

          <p className="text-lg md:text-xl text-brand-olive leading-relaxed font-medium">
            Stay ahead of SWM 2026 rules. Bintics provides end-to-end technology solutions
            for seamless waste management, tracking, and compliance certification for your
            hospital, mall, or corporate campus.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <a
              href="#contact"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-brand-green text-white font-semibold flex items-center justify-center gap-2 hover:bg-brand-green-dark hover:shadow-xl hover:shadow-brand-green/20 hover:-translate-y-1 transition-all"
            >
              Book Demo
              <ArrowRight size={20} />
            </a>
            <a
              href="#process"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-white text-brand-dark font-semibold border border-gray-200 flex items-center justify-center gap-2 hover:border-brand-green hover:text-brand-green hover:-translate-y-1 transition-all"
            >
              See How It Works
            </a>
          </div>
        </div>

        {/* Right Image Element */}
        <div className="relative w-full h-[400px] md:h-[600px] flex justify-center items-center">
          <div className="relative w-full max-w-[500px] aspect-square md:aspect-auto md:h-[500px] rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
            <img 
              src="/hero-waste.png" 
              alt="High-tech Waste Management Facility" 
              className="absolute inset-0 w-full h-full object-cover"
            />
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
            
            {/* Text on Image */}
            <div className="absolute bottom-6 left-6 right-6">
              <div className="flex items-center gap-2 mb-2">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-green opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-brand-green"></span>
                </span>
                <span className="text-white text-xs font-bold tracking-widest uppercase">Live Facility Monitoring</span>
              </div>
              <p className="text-white/90 text-sm font-medium">
                AI-assisted smart sorting operating at 98% efficiency to maximize recovery.
              </p>
            </div>
          </div>
          
          {/* Decorative Elements */}
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-brand-green/20 rounded-full blur-3xl -z-10"></div>
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-brand-olive/10 rounded-full blur-3xl -z-10"></div>
        </div>
      </div>
    </section>
  );
}
