import HeroSection from '@/components/HeroSection';
import Navigation from '@/components/Navigation';
import AboutSection from '@/components/AboutSection';
import HowItWorksSection from '@/components/HowItWorksSection';
import InteractiveHouseSection from '@/components/InteractiveHouseSection';
import WhatsAppButton from '@/components/WhatsAppButton';
import Footer from '@/components/Footer';
import LavoriPrimaDopo from '@/components/LavoriPrimaDopo';
import ModuloRapido from '@/components/ModuloRapido';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { MessageCircle, Phone, Sparkles } from 'lucide-react';
const Index = () => {
  return <div className="relative">
      {/* Hero Section - Full screen with background image */}
      <div id="home">
        <HeroSection />
      </div>

      {/* Navigation - Fixed and appears on scroll */}
      <Navigation />

      {/* Main Content Sections */}
      <main className="relative z-10">
        <LavoriPrimaDopo className="bg-background py-12" titolo="Alcuni nostri lavori" />
        <ModuloRapido className="bg-background pb-12" />
        <HowItWorksSection />
        <AboutSection />
        <InteractiveHouseSection />
      </main>

      {/* CTA Section - Richiedi Preventivo */}
      <section className="relative py-20 bg-gradient-to-br from-primary/5 via-secondary/5 to-background overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.02]" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <div className="relative inline-block mb-8">
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary blur-2xl opacity-20 rounded-full" />
              <h2 className="relative text-3xl md:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Pronto a Trasformare la Tua Casa?
              </h2>
            </div>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
              Richiedi subito un preventivo personalizzato e scopri come possiamo realizzare i tuoi progetti
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="tel:+393515663803"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-2xl bg-chiama text-white font-semibold px-8 sm:px-12 py-4 text-lg shadow-2xl transition-colors"
            >
              <Phone className="w-6 h-6" />
              Chiama ora
            </a>
            <div className="relative group inline-block w-full sm:w-auto flex justify-center">
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary blur-xl opacity-50 rounded-2xl group-hover:opacity-70 transition-opacity duration-300" />
              <a href="#richiesta" className="w-full sm:w-auto">
                <Button 
                  size="lg" 
                  className="relative z-10 bg-gradient-to-r from-primary to-secondary hover:scale-105 transition-all duration-300 px-8 sm:px-12 py-6 text-base sm:text-lg font-semibold shadow-2xl group-hover:shadow-3xl w-full sm:w-auto"
                >
                  <motion.div
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    className="mr-3"
                  >
                    <MessageCircle className="w-6 h-6" />
                  </motion.div>
                  Richiedi Subito un Preventivo
                  <Sparkles className="w-5 h-5 ml-3" />
                </Button>
              </a>
            </div>
            </div>
            
            <p className="text-sm text-muted-foreground mt-6">
              Sopralluogo e preventivo gratuiti · Lun-Sab 7:00-20:00
            </p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <Footer />

      {/* WhatsApp Button */}
      <WhatsAppButton />
    </div>;
};
export default Index;