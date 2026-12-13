import { MessageCircle, Phone } from 'lucide-react';

const WhatsAppButton = () => {
  const phoneNumber = "393515663803";
  const message = "Ciao, vi contatto per informazioni riguardo una ristrutturazione";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <>
      {/* Cellulare: barra fissa in basso, larga, con Chiama + WhatsApp */}
      <div className="md:hidden h-20" aria-hidden="true" />
      <div data-callbar className="md:hidden fixed inset-x-0 bottom-0 z-50 flex gap-2 p-3 bg-background/95 backdrop-blur border-t border-border shadow-[0_-4px_12px_rgba(0,0,0,0.08)]">
        <a
          href={`tel:+${phoneNumber}`}
          className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-primary text-white font-semibold py-3 text-base shadow-lg active:opacity-90"
          aria-label="Chiama Edilfast Milano"
        >
          <Phone size={20} />
          Chiama ora · 351 566 3803
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center w-12 rounded-full bg-green-500 text-white shadow-lg active:bg-green-600"
          aria-label="Contattaci su WhatsApp"
        >
          <MessageCircle size={22} />
        </a>
      </div>

      {/* Computer: pulsanti come prima */}
      <a
        href={`tel:+${phoneNumber}`}
        className="hidden md:inline-flex fixed bottom-6 left-6 z-50 items-center gap-2 bg-primary hover:opacity-90 text-white font-semibold px-6 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
        aria-label="Chiama Edilfast Milano"
      >
        <Phone size={24} />
        Chiama
      </a>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="hidden md:block fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
        aria-label="Contattaci su WhatsApp"
      >
        <MessageCircle size={24} />
      </a>
    </>
  );
};

export default WhatsAppButton;
