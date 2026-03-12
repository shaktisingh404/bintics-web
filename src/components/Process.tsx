

export function Process() {
  const steps = [
    {
      num: "01",
      title: "EV Fleet Collection",
      desc: "Our zero-emission EVs collect waste directly from your hospital, mall, or tech park on an optimized schedule.",
      imgAlt: "Real-world photo of Bintics EV Fleet",
      imgSrc: "/ev-fleet.png",
    },
    {
      num: "02",
      title: "Smart Segregation",
      desc: "Waste is brought to our sorting facilities where AI-assisted tech sorts recyclables with 98% accuracy.",
      imgAlt: "Real-world photo of Smart Segregation Line",
      imgSrc: "/smart-segregation.png",
    },
    {
      num: "03",
      title: "Live CPCB Sync",
      desc: "Real-time compliance data is auto-synced to government portals. View your environmental impact dashboard 24/7.",
      imgAlt: "Real-world photo of Live Dashboard and Sync",
      imgSrc: "/dashboard-sync.png",
    },
  ];

  return (
    <section id="process" className="py-24 bg-brand-beige">
      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        <div className="text-center md:max-w-2xl mx-auto mb-20">
          <h2 className="text-brand-green font-bold tracking-widest uppercase text-sm mb-3">
            Our Process
          </h2>
          <h3 className="text-3xl md:text-5xl font-extrabold text-brand-dark leading-tight mb-6">
            From Waste to Wealth
          </h3>
          <p className="text-lg text-brand-olive font-medium leading-relaxed">
            Our fully transparent, 3-step process ensures maximum resource recovery
            and effortless compliance for your organization.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12 lg:gap-8">
          {steps.map((step, idx) => (
            <div key={idx} className="flex flex-col relative group">
              {/* Image Placeholder */}
              <div className="relative aspect-[4/3] w-full rounded-2xl bg-gray-200 overflow-hidden mb-8 group-hover:shadow-xl transition-shadow duration-300">
                <div className="absolute inset-0 bg-brand-dark/5 group-hover:bg-transparent transition-colors z-10" />
                
                <img src={step.imgSrc} alt={step.imgAlt} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                
                {/* Step Badge */}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-brand-green font-extrabold text-xl w-12 h-12 flex items-center justify-center rounded-xl shadow-lg z-20 shadow-black/5">
                  {step.num}
                </div>
              </div>

              {/* Text Content */}
              <div className="px-2">
                <h4 className="text-2xl font-bold text-brand-dark mb-4 group-hover:text-brand-green transition-colors">
                  {step.title}
                </h4>
                <p className="text-brand-olive leading-relaxed font-medium">
                  {step.desc}
                </p>
              </div>

              {/* Connector Line (Desktop Only) */}
              {idx < steps.length - 1 && (
                <div className="hidden lg:block absolute top-[35%] -right-12 w-16 h-0.5 bg-gradient-to-r from-gray-300 to-transparent z-0" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
