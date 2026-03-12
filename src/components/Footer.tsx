
export function Footer() {
  return (
    <footer className="bg-brand-dark py-12 border-t border-brand-olive/20 text-brand-beige">
      <div className="container mx-auto px-6 md:px-12 max-w-7xl flex flex-col md:flex-row justify-between items-center gap-8">
        
        {/* Logo & Copyright */}
        <div className="flex flex-col items-center md:items-start gap-4">
          <a href="#home" className="flex items-center gap-2 group">
            <div className="bg-white p-2 rounded-xl shadow-lg border border-white/10 group-hover:shadow-xl group-hover:-translate-y-1 transition-all">
              <img 
                src="/logo-final-png.png" 
                alt="Bintics Logo" 
                className="h-8 w-auto object-contain" 
              />
            </div>
          </a>
          <p className="text-sm font-medium text-brand-beige/50 text-center md:text-left">
            &copy; {new Date().getFullYear()} Bintics Tech Compliance. <br className="md:hidden" />
            All rights reserved.
          </p>
        </div>

        {/* Links */}
        <div className="flex gap-8 text-sm font-medium">
          <a
            href="#"
            className="text-brand-beige/70 hover:text-brand-green transition-colors"
          >
            Privacy Policy
          </a>
          <a
            href="#"
            className="text-brand-beige/70 hover:text-brand-green transition-colors"
          >
            Terms of Service
          </a>
        </div>
      </div>
    </footer>
  );
}
