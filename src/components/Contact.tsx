import { MapPin, Mail, Phone } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-white relative">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-green/5 hidden lg:block rounded-l-[100px]" />
      
      <div className="container mx-auto px-6 md:px-12 max-w-7xl relative z-10 grid lg:grid-cols-2 gap-16 lg:gap-24">
        {/* Contact Info */}
        <div className="flex flex-col justify-center max-w-xl mx-auto lg:mx-0 w-full">
          <h2 className="text-brand-green font-bold tracking-widest uppercase text-sm mb-3">
            Contact Us
          </h2>
          <h3 className="text-3xl md:text-5xl font-extrabold text-brand-dark leading-tight mb-6">
            Let's Automate Your Waste Operations
          </h3>
          <p className="text-lg text-brand-olive font-medium leading-relaxed mb-12">
            Speak to our compliance experts today and start managing your waste with Bintics
            technologies, optimized specifically for large hospitals, malls, and tech parks.
          </p>

          <div className="flex flex-col gap-8">
            <div className="flex items-start gap-4 p-6 rounded-2xl bg-brand-beige border border-gray-100 hover:border-brand-green/20 hover:shadow-lg transition-all">
              <div className="bg-brand-green p-3 rounded-full text-white shadow-sm">
                <MapPin size={24} />
              </div>
              <div>
                <h4 className="text-brand-dark font-bold mb-1">Headquarters</h4>
                <p className="text-brand-olive font-medium">Jaipur, Rajasthan, India</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 rounded-2xl bg-brand-beige border border-gray-100 hover:border-brand-green/20 hover:shadow-lg transition-all">
              <div className="bg-brand-green p-3 rounded-full text-white shadow-sm">
                <Mail size={24} />
              </div>
              <div>
                <h4 className="text-brand-dark font-bold mb-1">Email Us</h4>
                <a href="mailto:contact@bintics.com" className="text-brand-olive font-medium hover:text-brand-green transition-colors">
                  contact@bintics.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 rounded-2xl bg-brand-beige border border-gray-100 hover:border-brand-green/20 hover:shadow-lg transition-all">
              <div className="bg-brand-green p-3 rounded-full text-white shadow-sm">
                <Phone size={24} />
              </div>
              <div>
                <h4 className="text-brand-dark font-bold mb-1">Call Us</h4>
                <a href="tel:+918930257439" className="text-brand-olive font-medium hover:text-brand-green transition-colors">
                  +91 8930257439
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Client Portal Placeholder */}
        <div className="bg-brand-beige p-8 md:p-12 rounded-3xl shadow-2xl shadow-gray-200/50 flex flex-col items-center justify-center w-full max-w-xl mx-auto text-center h-full min-h-[400px]">
          <div className="bg-brand-green/20 p-4 rounded-2xl mb-6">
            <Mail size={32} className="text-brand-green" />
          </div>
          <h4 className="text-2xl font-bold text-brand-dark mb-4">
            Client Portal Upcoming
          </h4>
          <p className="text-brand-olive font-medium leading-relaxed max-w-md">
            We are currently building our next-generation digital waste management portal. 
            In the meantime, please reach out via email or phone to book a demo or contact us.
          </p>
        </div>
      </div>
    </section>
  );
}
