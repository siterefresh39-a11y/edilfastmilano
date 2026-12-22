import { Link } from 'react-router-dom';

// Foto prima/dopo dei lavori già pubblicati sul sito, affiancate (nessun gesto richiesto).
const LAVORI = {
  bagno: { titolo: 'Bagno', testo: 'Nuovi rivestimenti in gres, doccia e doppio lavabo' },
  cucina: { titolo: 'Cucina', testo: 'Nuovo pavimento, rivestimento e mobili' },
  camera: { titolo: 'Camera da letto', testo: 'Nuovo pavimento, velette e faretti LED' }
} as const;

export type Lavoro = keyof typeof LAVORI;

type Props = { lavori?: Lavoro[]; titolo?: string; link?: boolean; className?: string };

const LavoriPrimaDopo = ({
  lavori = ['bagno', 'cucina', 'camera'],
  titolo = 'Prima e dopo',
  link = true,
  className = ''
}: Props) => (
  <section className={`px-4 ${className}`}>
    <div className={`mx-auto ${lavori.length > 1 ? 'max-w-6xl' : 'max-w-xl'}`}>
      <h2 className="mb-5 text-center text-2xl font-semibold text-secondary md:text-3xl">{titolo}</h2>
      <div className={`grid gap-6 ${lavori.length > 1 ? 'md:grid-cols-3' : ''}`}>
        {lavori.map((chiave) => (
          <figure key={chiave} className="overflow-hidden rounded-2xl border border-border/50 bg-white shadow-lg">
            <div className="flex h-56 gap-0.5">
              {(['prima', 'dopo'] as const).map((fase) => (
                <div key={fase} className={`relative ${fase === 'prima' ? 'w-2/5' : 'w-3/5'}`}>
                  <img
                    src={`/lovable-uploads/lavoro-${chiave}-${fase}.webp`}
                    alt={`${LAVORI[chiave].titolo}: ${fase} dei lavori`}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <span className={`absolute left-2 top-2 rounded-full px-3 py-1 text-xs font-semibold text-white ${fase === 'prima' ? 'bg-black/70' : 'bg-green-700'}`}>
                    {fase === 'prima' ? 'Prima' : 'Dopo'}
                  </span>
                </div>
              ))}
            </div>
            <figcaption className="p-4">
              <span className="font-semibold text-secondary">{LAVORI[chiave].titolo}</span>
              <span className="block text-sm text-muted-foreground">{LAVORI[chiave].testo}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      {link && (
        <p className="mt-5 text-center">
          <Link to="/progetti" className="font-medium text-secondary underline underline-offset-4">Guarda i progetti</Link>
        </p>
      )}
    </div>
  </section>
);

export default LavoriPrimaDopo;
