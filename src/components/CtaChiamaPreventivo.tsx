import { useLocation } from 'react-router-dom';
import { MessageCircle, Phone } from 'lucide-react';
import { TEL_LINK, messaggioWhatsApp, whatsappLink } from '@/lib/contatti';

// Blocco ripetuto nelle pagine interne: frase con i vantaggi + Chiama + WhatsApp + link al modulo breve della pagina.
type Props = {
  note?: string;
  // false nelle pagine senza modulo breve
  modulo?: boolean;
  className?: string;
};

const CtaChiamaPreventivo = ({
  note = 'Sopralluogo e preventivo gratuiti · Milano e hinterland',
  modulo = true,
  className = ''
}: Props) => {
  const { pathname } = useLocation();

  return (
    <div className={`flex flex-col items-center gap-3 ${className}`}>
      {note && <p className="text-base font-medium text-secondary">{note}</p>}
      <div className="flex w-full max-w-md gap-3">
        <a
          href={TEL_LINK}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-chiama px-3 py-4 text-lg font-semibold text-white shadow-lg transition-colors"
        >
          <Phone className="h-5 w-5" />
          Chiama ora
        </a>
        <a
          href={whatsappLink(messaggioWhatsApp(pathname))}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-green-600 px-3 py-4 text-lg font-semibold text-white shadow-lg transition-colors hover:bg-green-700"
        >
          <MessageCircle className="h-5 w-5" />
          WhatsApp
        </a>
      </div>
      {modulo && (
        <a href="#richiesta" className="font-medium text-secondary underline underline-offset-4">
          Oppure fatti richiamare
        </a>
      )}
    </div>
  );
};

export default CtaChiamaPreventivo;
