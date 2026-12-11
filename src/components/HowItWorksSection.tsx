import { Phone, Home, FileText } from 'lucide-react';

const steps = [
  {
    icon: Phone,
    title: 'Chiami o scrivi',
    text: 'Ci racconti cosa vuoi rifare: bagno, cucina o tutta la casa.',
  },
  {
    icon: Home,
    title: 'Sopralluogo gratuito',
    text: 'Veniamo a vedere gli spazi e ascoltiamo le tue esigenze.',
  },
  {
    icon: FileText,
    title: 'Preventivo chiaro',
    text: 'Ricevi un preventivo gratuito e su misura. Nessuna sorpresa.',
  },
];

const HowItWorksSection = () => {
  return (
    <section id="come-funziona" className="py-16 md:py-20 bg-muted/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light text-foreground mb-2">
            Come funziona
          </h2>
          <div className="w-16 h-1 bg-primary mx-auto"></div>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((step, i) => (
            <li
              key={step.title}
              className="flex md:flex-col items-start md:items-center gap-4 md:text-center bg-background rounded-2xl border border-border/30 p-5 shadow-sm"
            >
              <div className="shrink-0 w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                <step.icon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">
                  {i + 1}. {step.title}
                </h3>
                <p className="text-sm text-muted-foreground">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-10 text-center">
          <a
            href="tel:+393515663803"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-green-600 hover:bg-green-700 text-white font-semibold px-8 py-4 text-lg shadow-lg transition-colors"
          >
            <Phone className="w-5 h-5" />
            Chiama ora: 351 566 3803
          </a>
          <p className="text-sm text-muted-foreground mt-3">Lun-Sab 7:00-20:00</p>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
