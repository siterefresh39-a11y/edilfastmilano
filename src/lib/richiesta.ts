// Invio delle richieste di preventivo (Google Apps Script), usato da tutti i moduli del sito.
import { trackFormConversion } from '@/lib/consent';

const FORM_ENDPOINT = 'https://script.google.com/macros/s/AKfycbzL8XiGlfkvGtci58zz1OSXiUNhz_jmIAbeqFuwADoj4cAS9KC76H_LC6892wCC9pDV3w/exec';

export type Richiesta = {
  nome: string;
  telefono: string;
  lavori: string;
  descrizione?: string;
};

// Lancia un errore se la richiesta non è partita.
export async function inviaRichiesta({ nome, telefono, lavori, descrizione }: Richiesta) {
  const response = await fetch(FORM_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({
      nome,
      cognome: '-',
      email: '',
      telefono,
      lavori_richiesti: lavori || 'Non indicato',
      descrizione: descrizione || 'Nessuna descrizione fornita'
    })
  });
  const result = await response.json();
  if (!result.ok) throw new Error('Invio non riuscito');
  // Conversione "richiesta preventivo" per Google Ads (solo se l'utente ha dato il consenso)
  trackFormConversion();
}
