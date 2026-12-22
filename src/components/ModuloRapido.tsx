import { useEffect, useId, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Loader2, MessageCircle, Phone } from 'lucide-react';
import { inviaRichiesta } from '@/lib/richiesta';
import { TEL_LABEL, TEL_LINK, messaggioWhatsApp, whatsappLink } from '@/lib/contatti';

// Modulo breve: nome, telefono e (facoltativo) due parole sul lavoro.
type Props = {
  titolo?: string;
  // Lavoro già noto dalla pagina, per esempio "Cucina": arriva nella mail insieme alla richiesta
  lavoro?: string;
  className?: string;
};

const LAVORI = ['Bagno', 'Cucina', 'Casa completa', 'Altro'];

const campo =
  'w-full rounded-xl border border-border bg-background px-4 py-3 text-base text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20';

const ModuloRapido = ({
  titolo = 'Ti richiamiamo noi, gratis',
  lavoro,
  className = ''
}: Props) => {
  const { pathname } = useLocation();
  const id = useId();
  const [nome, setNome] = useState('');
  const [telefono, setTelefono] = useState('');
  const [scelto, setScelto] = useState('');
  const [descrizione, setDescrizione] = useState('');
  const [privacy, setPrivacy] = useState(false);
  const [errori, setErrori] = useState<{ nome?: string; telefono?: string; privacy?: string }>({});
  const [stato, setStato] = useState<'pronto' | 'invio' | 'inviato' | 'errore'>('pronto');
  const esitoRef = useRef<HTMLDivElement>(null);

  // Porta in vista l'esito: da telefono il pulsante Invia è più in basso
  useEffect(() => {
    if (stato === 'inviato' || stato === 'errore') {
      esitoRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [stato]);

  const invia = async (e: React.FormEvent) => {
    e.preventDefault();
    if (stato === 'invio') return;
    const nuovi: typeof errori = {};
    if (nome.trim().length < 2) nuovi.nome = 'Scrivi il tuo nome';
    if (telefono.replace(/\D/g, '').length < 6) nuovi.telefono = 'Scrivi il numero a cui richiamarti';
    if (!privacy) nuovi.privacy = 'Serve il consenso per poterti richiamare';
    setErrori(nuovi);
    if (Object.keys(nuovi).length > 0) {
      document.getElementById(`${id}-${Object.keys(nuovi)[0]}`)?.focus();
      return;
    }
    setStato('invio');
    try {
      await inviaRichiesta({
        nome: nome.trim(),
        telefono: telefono.trim(),
        lavori: `${lavoro || scelto || 'Non indicato'} (modulo breve, pagina ${pathname})`,
        descrizione: descrizione.trim()
      });
      setStato('inviato');
    } catch (error) {
      console.error('Errore invio richiesta:', error);
      setStato('errore');
    }
  };

  return (
    <section id="richiesta" className={`scroll-mt-20 px-4 ${className}`}>
      <div className="mx-auto max-w-xl rounded-3xl border border-border/50 bg-white p-6 shadow-xl md:p-8">
        {stato === 'inviato' ? (
          <div ref={esitoRef} role="status" className="rounded-xl border border-green-300 bg-green-50 p-5 text-green-800">
            <p className="text-lg font-semibold">Richiesta inviata. Grazie!</p>
            <p>Ti richiamiamo per fissare il sopralluogo gratuito.</p>
          </div>
        ) : (
          <>
            <h2 className="text-2xl font-semibold text-secondary">{titolo}</h2>
            <p className="mb-5 mt-1 text-muted-foreground">
              Lascia nome e telefono: fissiamo il sopralluogo e il preventivo, entrambi gratuiti.
            </p>

            {stato === 'errore' && (
              <div ref={esitoRef} role="alert" className="mb-5 rounded-xl border border-red-300 bg-red-50 p-4 text-red-800">
                <p className="mb-3 font-semibold">La richiesta non è partita. Contattaci direttamente:</p>
                <div className="flex gap-2">
                  <a href={TEL_LINK} className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-primary px-3 py-3 font-semibold text-white">
                    <Phone size={18} /> Chiama
                  </a>
                  <a
                    href={whatsappLink(messaggioWhatsApp(pathname))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-green-600 px-3 py-3 font-semibold text-white"
                  >
                    <MessageCircle size={18} /> WhatsApp
                  </a>
                </div>
              </div>
            )}

            <form onSubmit={invia} noValidate className="space-y-4">
              <div>
                <label htmlFor={`${id}-nome`} className="mb-1 block text-sm font-medium text-secondary">Nome</label>
                <input
                  id={`${id}-nome`}
                  name="name"
                  autoComplete="name"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  aria-invalid={!!errori.nome}
                  className={campo}
                />
                {errori.nome && <p className="mt-1 text-sm text-red-600">{errori.nome}</p>}
              </div>
              <div>
                <label htmlFor={`${id}-telefono`} className="mb-1 block text-sm font-medium text-secondary">Telefono</label>
                <input
                  id={`${id}-telefono`}
                  name="tel"
                  type="tel"
                  autoComplete="tel"
                  value={telefono}
                  onChange={(e) => setTelefono(e.target.value)}
                  aria-invalid={!!errori.telefono}
                  className={campo}
                />
                {errori.telefono && <p className="mt-1 text-sm text-red-600">{errori.telefono}</p>}
              </div>

              {!lavoro && (
                <div role="group" aria-label="Cosa vuoi rifare? (facoltativo)">
                  <p className="mb-2 text-sm font-medium text-secondary">Cosa vuoi rifare? (facoltativo)</p>
                  <div className="flex flex-wrap gap-2">
                    {LAVORI.map((l) => (
                      <button
                        key={l}
                        type="button"
                        aria-pressed={scelto === l}
                        onClick={() => setScelto(scelto === l ? '' : l)}
                        className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                          scelto === l ? 'border-primary bg-primary text-white' : 'border-border bg-background text-secondary'
                        }`}
                      >
                        {l}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <label htmlFor={`${id}-descrizione`} className="mb-1 block text-sm font-medium text-secondary">
                  Due parole sul lavoro (facoltativo)
                </label>
                <textarea
                  id={`${id}-descrizione`}
                  rows={2}
                  maxLength={500}
                  value={descrizione}
                  onChange={(e) => setDescrizione(e.target.value)}
                  className={`${campo} resize-none`}
                />
              </div>

              <div>
                <label className="flex items-start gap-3 text-sm text-muted-foreground">
                  <input
                    id={`${id}-privacy`}
                    type="checkbox"
                    checked={privacy}
                    onChange={(e) => setPrivacy(e.target.checked)}
                    className="mt-0.5 h-5 w-5 shrink-0 accent-[hsl(var(--primary))]"
                  />
                  <span>
                    Accetto la{' '}
                    <Link to="/privacy-policy" target="_blank" className="text-secondary underline">privacy policy</Link>
                  </span>
                </label>
                {errori.privacy && <p className="mt-1 text-sm text-red-600">{errori.privacy}</p>}
              </div>

              <button
                type="submit"
                disabled={stato === 'invio'}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-chiama px-8 py-4 text-lg font-semibold text-white shadow-lg transition-colors disabled:opacity-60"
              >
                {stato === 'invio' && <Loader2 className="h-5 w-5 animate-spin" />}
                {stato === 'invio' ? 'Invio in corso...' : 'Richiamatemi'}
              </button>
              <p className="text-center text-sm text-muted-foreground">
                Oppure chiama il{' '}
                <a href={TEL_LINK} className="font-semibold text-secondary underline-offset-4 hover:underline">{TEL_LABEL}</a>
                {' '}· Lun-Sab 7:00-20:00
              </p>
            </form>
          </>
        )}
      </div>
    </section>
  );
};

export default ModuloRapido;
