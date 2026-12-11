import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { initConsent, initPhoneClickTracking, initWhatsAppClickTracking } from './lib/consent'

initConsent();
initPhoneClickTracking();
initWhatsAppClickTracking();


createRoot(document.getElementById("root")!).render(<App />);
