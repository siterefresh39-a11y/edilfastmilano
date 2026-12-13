import { Link } from 'react-router-dom';
import { Phone, FileText } from 'lucide-react';

// Blocco ripetuto nelle pagine interne: frase con i vantaggi + Chiama ora + Richiedi preventivo gratuito.
// "stanza" (facoltativa) arriva già spuntata nel modulo della pagina Contatti.
type Props = {
  stanza?: string;
  note?: string;
  className?: string;
};

const CtaChiamaPreventivo = ({
  stanza,
  note = 'Sopralluogo e preventivo gratuiti · Milano e hinterland',
  className = ''
}: Props) => {
  const formLink = stanza ? `/contatti?stanza=${stanza}#contact-form` : '/contatti#contact-form';

  return (
    <div className={`flex flex-col items-center gap-4 ${className}`}>
      {note && <p className="text-base font-medium text-secondary">{note}</p>}
      <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
        <a
          href="tel:+393515663803"
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-green-600 px-8 py-4 text-lg font-semibold text-white shadow-lg transition-colors hover:bg-green-700"
        >
          <Phone className="h-5 w-5" />
          Chiama ora
        </a>
        <Link
          to={formLink}
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-primary to-secondary px-8 py-4 text-lg font-semibold text-white shadow-lg transition-opacity hover:opacity-90"
        >
          <FileText className="h-5 w-5" />
          Richiedi preventivo gratuito
        </Link>
      </div>
    </div>
  );
};

export default CtaChiamaPreventivo;
