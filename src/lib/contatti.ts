export const TEL_LINK = 'tel:+393515663803';
export const TEL_LABEL = '351 566 3803';

export const whatsappLink = (testo: string) =>
  `https://wa.me/393515663803?text=${encodeURIComponent(testo)}`;

// Messaggio WhatsApp già scritto in base alla pagina da cui si parte
const LAVORO_PER_PAGINA: Record<string, string> = {
  '/cucina': 'la cucina',
  '/materiali': 'il bagno',
  '/progettazione': 'il soggiorno',
  '/camera': 'la camera',
  '/cantina': 'la cantina'
};

export function messaggioWhatsApp(pathname: string) {
  const lavoro = LAVORO_PER_PAGINA[pathname.replace(/\/+$/, '')];
  return lavoro
    ? `Ciao, vorrei un preventivo gratuito per ristrutturare ${lavoro}.`
    : 'Ciao, vorrei un preventivo gratuito per una ristrutturazione.';
}
