import { Globe2, Users, Leaf, Cpu } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-24 bg-white relative">
      <div className="container mx-auto px-6 md:px-12 max-w-7xl relative z-10">
        <div className="text-center md:max-w-2xl mx-auto mb-16">
          <h2 className="text-brand-green font-bold tracking-widest uppercase text-sm mb-3">
            About Us
          </h2>
          <h3 className="text-3xl md:text-5xl font-extrabold text-brand-dark leading-tight mb-6">
            Bridging the Gap
          </h3>
          <p className="text-lg text-brand-olive font-medium leading-relaxed">
            Our mission is to formalize the unorganized waste sector by bridging
            the gap between informal scrap collection and strict government
            environmental mandates using cutting-edge technology.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              title: "Informal to Formal",
              desc: "Empowering local scrap collectors by integrating them into a tech-driven ecosystem, ensuring fair wages and ethical sourcing.",
              icon: <Users size={32} className="text-brand-green" />,
            },
            {
              title: "Tech-Driven Logging",
              desc: "Digital weight scales and QR tagging eliminate manual errors, providing 100% transparent waste logging.",
              icon: <Cpu size={32} className="text-brand-green" />,
            },
            {
              title: "Govt. Mandates",
              desc: "Automatically sync data with EPR and CPCB portals to meet strict SWM 2026 regulations effortlessly.",
              icon: <Globe2 size={32} className="text-brand-green" />,
            },
            {
              title: "Environmental Impact",
              desc: "Maximizing recycling efficiency and reducing landfill waste, helping your business achieve its net-zero goals.",
              icon: <Leaf size={32} className="text-brand-green" />,
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="group bg-brand-beige rounded-2xl p-8 hover:bg-white border border-transparent hover:border-brand-green/20 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
            >
              <div className="mb-6 p-4 rounded-xl bg-white inline-block shadow-sm group-hover:bg-brand-green/10 transition-colors">
                {item.icon}
              </div>
              <h4 className="text-xl font-bold text-brand-dark mb-4">
                {item.title}
              </h4>
              <p className="text-brand-olive text-sm font-medium leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
