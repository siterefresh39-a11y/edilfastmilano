import { useEffect, useState } from 'react';
import { ChevronDown, Phone } from 'lucide-react';
const HeroSection = () => {
  const [scrollY, setScrollY] = useState(0);
  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const opacity = Math.max(0, 1 - scrollY / 600);
  const scale = Math.max(1, 1 + scrollY / 2000);
  return <section className="relative h-screen overflow-hidden bg-secondary">
      <div className="absolute inset-0 bg-no-repeat transition-all duration-1000 ease-out
                      bg-cover bg-center" 
            style={{
              backgroundImage: `url(/lovable-uploads/hero-bagno.webp)`,
              opacity: opacity,
              transform: `scale(${scale})`
            }}>
        <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/30" />
      </div>
      
      
      <img
        src="/lovable-uploads/logo-edilfast.webp"
        alt="Edilfast Milano"
        className="absolute left-1/2 top-5 z-10 h-20 -translate-x-1/2 rounded-xl shadow-lg"
      />

      {/* Testo e pulsanti principali */}
      <div className="absolute inset-x-0 bottom-0 z-10 px-4 pb-36 pt-24 bg-gradient-to-t from-black/90 via-black/60 to-transparent text-center">
        <h1 className="text-3xl md:text-5xl font-semibold text-white mb-3">
          Ristrutturazioni a Milano
        </h1>
        <p className="text-base md:text-xl text-white/90 mb-6 max-w-2xl mx-auto">
          Bagni, cucine e appartamenti. Sopralluogo e preventivo gratuiti.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
          <a
            href="tel:+393515663803"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-chiama text-white font-semibold px-8 py-4 text-lg shadow-lg transition-colors"
          >
            <Phone className="w-5 h-5" />
            Chiama ora
          </a>
          <a
            href="#richiesta"
            className="w-full sm:w-auto inline-flex items-center justify-center rounded-full bg-white text-secondary hover:bg-white/90 font-semibold px-4 sm:px-8 py-4 text-lg shadow-lg transition-colors"
          >
            Fatti richiamare: preventivo gratuito
          </a>
        </div>
        <p className="mt-4 text-sm md:text-base text-white/90">
          <a href="tel:+393515663803" className="font-semibold underline-offset-4 hover:underline">
            351 566 3803
          </a>
          <span className="mx-2">·</span>
          Lun-Sab 7:00-20:00
        </p>
      </div>

      {/* Scroll indicator */}
      <div className="hidden" style={{
      opacity: opacity
    }}>
        <div className="flex flex-col items-center space-y-2 text-white/80">
          <div className="text-sm font-light tracking-wider">SCROLL</div>
          <div className="w-px h-8 bg-white/60"></div>
          <ChevronDown size={24} className="text-white/80" />
        </div>
      </div>
    </section>;
};
export default HeroSection;
