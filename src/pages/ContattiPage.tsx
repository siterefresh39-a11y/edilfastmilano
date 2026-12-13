import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Mail, Phone, MapPin, Clock, Loader2, MessageCircle } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useToast } from '@/hooks/use-toast';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { trackFormConversion } from '@/lib/consent';

// Form validation schema
const formSchema = z.object({
  name: z.string().min(2, 'Il nome deve avere almeno 2 caratteri'),
  surname: z.string().optional(),
  email: z.string().email('Inserisci un indirizzo email valido').optional().or(z.literal('')),
  phone: z.string().min(6, 'Inserisci un numero di telefono per essere richiamato'),
  interestedRooms: z.array(z.string()),
  projectDescription: z.string().optional(),
  privacy: z.boolean().refine(val => val === true, 'Devi accettare la privacy policy')
});

type FormData = z.infer<typeof formSchema>;

// Pacchetti delle pagine servizio (arrivano nell'indirizzo: ?stanza=cucina&pacchetto=premium)
const PACKAGE_LABELS: Record<string, string> = {
  'standard': 'Standard',
  'premium': 'Premium',
  'super-premium': 'Super Premium'
};

const WHATSAPP_URL = `https://wa.me/393515663803?text=${encodeURIComponent('Ciao, ho provato a inviare la richiesta dal sito ma non è partita. Vorrei un preventivo per una ristrutturazione')}`;

const ContattiPage = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [sendError, setSendError] = useState(false);
  const errorRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const { toast } = useToast();

  // Stanza e pacchetto scelti nella pagina servizio, se il visitatore arriva da lì
  const searchParams = new URLSearchParams(location.search);
  const preselectedRoom = searchParams.get('stanza') || '';
  const preselectedPackage = PACKAGE_LABELS[searchParams.get('pacchetto') || ''] || '';

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      surname: '',
      email: '',
      phone: '',
      interestedRooms: ['cucina', 'salotto', 'bagno', 'camera', 'cantina'].includes(preselectedRoom) ? [preselectedRoom] : [],
      projectDescription: '',
      privacy: false
    }
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Smooth scroll to contact form when hash is present
  useEffect(() => {
    if (location.hash === '#contact-form' && formRef.current) {
      setTimeout(() => {
        formRef.current?.scrollIntoView({ 
          behavior: 'smooth',
          block: 'start'
        });
      }, 100);
    }
  }, [location.hash]);

  // Endpoint del modulo (Google Apps Script)
  const FORM_ENDPOINT = 'https://script.google.com/macros/s/AKfycbzL8XiGlfkvGtci58zz1OSXiUNhz_jmIAbeqFuwADoj4cAS9KC76H_LC6892wCC9pDV3w/exec';

  const roomOptions = [
    { id: 'cucina', label: 'Cucina' },
    { id: 'salotto', label: 'Salotto' },
    { id: 'bagno', label: 'Bagno' },
    { id: 'camera', label: 'Camera da letto' },
    { id: 'cantina', label: 'Cantina' },
    { id: 'casa-completa', label: 'Casa completa' },
    { id: 'altro', label: 'Altro' }
  ];

  const contactInfo = [
    {
      icon: Phone,
      title: 'Telefono',
      value: '+39 351 566 3803',
      action: 'tel:+393515663803'
    },
    {
      icon: Mail,
      title: 'Email',
      value: 'edilfastmilan@gmail.com',
      action: 'mailto:edilfastmilan@gmail.com'
    },
    {
      icon: MessageCircle,
      title: 'WhatsApp',
      value: 'Scrivici su WhatsApp',
      action: 'https://wa.me/393515663803?text=' + encodeURIComponent('Ciao, vi contatto per informazioni riguardo una ristrutturazione')
    },
    {
      icon: Clock,
      title: 'Orari',
      value: 'Lun-Sab 7:00 - 20:00',
      action: null
    }
  ];

  // Handle form submission
  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    setSendError(false);
    
    try {
      // Format interested rooms for email
      const formattedRooms = data.interestedRooms
        .map(roomId => roomOptions.find(option => option.id === roomId)?.label)
        .filter(Boolean)
        .join(', ') || 'Non indicato';
      const roomsWithPackage = preselectedPackage
        ? `${formattedRooms} (pacchetto scelto sul sito: ${preselectedPackage})`
        : formattedRooms;

      // Prepare email data
      const emailData = {
      nome: data.name,
      cognome: data.surname || '-',
      email: data.email || '',
      telefono: data.phone,
      lavori_richiesti: roomsWithPackage,
      descrizione: data.projectDescription || 'Nessuna descrizione fornita'
    };

      // Invio tramite Google Apps Script
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(emailData)
      });
      const result = await response.json();
      if (!result.ok) {
        throw new Error('Invio non riuscito');
      }

      // Success feedback
      toast({
        title: "Messaggio inviato!",
        description: "Ti ricontatteremo presto per discutere del tuo progetto.",
      });

      // Conversione "richiesta preventivo" per Google Ads (solo se l'utente ha dato il consenso)
      trackFormConversion();

      // Reset form
      form.reset();
      setSubmitted(true);
      
    } catch (error) {
      console.error('Error sending email:', error);
      setSendError(true);
      // Porta in vista il riquadro con Chiama e WhatsApp (da telefono il visitatore è in fondo al modulo)
      setTimeout(() => errorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 50);
      toast({
        title: "Errore nell'invio",
        description: "Chiamaci o scrivici su WhatsApp: trovi i pulsanti qui sotto.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative bg-background">
      <Navigation />
      
      <main className="pt-16">
        <section
          ref={sectionRef}
          className="min-h-screen bg-background flex items-center py-12 lg:py-24"
        >
          <div className="max-w-7xl mx-auto px-6">
            <div
              className={`text-center mb-10 lg:mb-20 transition-all duration-1000 ${
                isVisible 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-12'
              }`}
            >
              <h1 className="text-5xl lg:text-6xl font-light text-secondary mb-6">
                Preventivo e sopralluogo
                <span className="block text-primary font-medium">gratuiti a Milano</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Lascia nome e telefono: ti richiamiamo per fissare il sopralluogo.
                {' '}Preferisci parlare subito?{' '}
                <a href="tel:+393515663803" className="font-semibold text-primary underline-offset-4 hover:underline">
                  Chiama il 351 566 3803
                </a>
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-16">
              {/* Contact Information */}
              <div
                className={`order-2 lg:order-1 transition-all duration-1000 delay-300 ${
                  isVisible 
                    ? 'opacity-100 translate-y-0' 
                    : 'opacity-0 translate-y-12'
                }`}
              >
                <div className="space-y-8">
                  {contactInfo.map((info, index) => (
                    <div
                      key={info.title}
                      className={`flex items-center space-x-6 transition-all duration-700 ${
                        isVisible 
                          ? 'opacity-100 translate-x-0' 
                          : 'opacity-0 -translate-x-12'
                      }`}
                      style={{ transitionDelay: `${(index + 1) * 200}ms` }}
                    >
                      <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary-muted rounded-2xl flex items-center justify-center flex-shrink-0">
                        <info.icon className="w-8 h-8 text-white" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-secondary mb-1">
                          {info.title}
                        </h3>
                        {info.action ? (
                          <a 
                            href={info.action}
                            {...(info.action.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                            className="text-muted-foreground hover:text-primary transition-colors duration-300"
                          >
                            {info.value}
                          </a>
                        ) : (
                          <p className="text-muted-foreground">{info.value}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Contact Form */}
              <div
                id="contact-form"
                ref={formRef}
                className={`order-1 lg:order-2 transition-all duration-1000 delay-500 ${
                  isVisible 
                    ? 'opacity-100 translate-y-0' 
                    : 'opacity-0 translate-y-12'
                }`}
              >
                <div className="bg-white rounded-3xl p-8 shadow-2xl border border-border/50">
                  {preselectedPackage && preselectedRoom && !submitted && (
                    <div className="mb-6 rounded-xl border border-primary/30 bg-primary/5 p-4 text-sm text-secondary">
                      Hai scelto: <span className="font-semibold">{roomOptions.find(r => r.id === preselectedRoom)?.label || preselectedRoom}</span>, pacchetto <span className="font-semibold">{preselectedPackage}</span>. È già indicato qui sotto: lascia nome e telefono e ti richiamiamo.
                    </div>
                  )}
                  {sendError && (
                    <div ref={errorRef} role="alert" className="mb-6 rounded-xl border border-red-300 bg-red-50 p-4 text-red-800">
                      <p className="font-semibold">La richiesta non è partita.</p>
                      <p className="text-sm mb-3">Ci scusiamo: contattaci direttamente, ti rispondiamo noi.</p>
                      <div className="flex flex-col sm:flex-row gap-2">
                        <a
                          href="tel:+393515663803"
                          className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-primary text-white font-semibold py-3 px-4"
                        >
                          <Phone size={18} />
                          Chiama 351 566 3803
                        </a>
                        <a
                          href={WHATSAPP_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-green-500 text-white font-semibold py-3 px-4"
                        >
                          <MessageCircle size={18} />
                          Scrivi su WhatsApp
                        </a>
                      </div>
                    </div>
                  )}
                  {submitted && (
                    <div role="status" className="mb-6 rounded-xl border border-green-300 bg-green-50 p-4 text-green-800">
                      <p className="font-semibold">Richiesta inviata. Grazie!</p>
                      <p className="text-sm">Ti richiamiamo al più presto per fissare il sopralluogo gratuito.</p>
                    </div>
                  )}
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                      {/* Nome e Cognome */}
                      <div className="grid md:grid-cols-2 gap-6">
                        <FormField
                          control={form.control}
                          name="name"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-sm font-medium text-secondary">
                                Nome *
                              </FormLabel>
                              <FormControl>
                                <Input
                                  {...field}
                                  placeholder="Il tuo nome"
                                  className="px-4 py-3 rounded-xl border border-border bg-background focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-300"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        
                        <FormField
                          control={form.control}
                          name="surname"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-sm font-medium text-secondary">
                                Cognome
                              </FormLabel>
                              <FormControl>
                                <Input
                                  {...field}
                                  placeholder="Il tuo cognome"
                                  className="px-4 py-3 rounded-xl border border-border bg-background focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-300"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      {/* Email */}
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-sm font-medium text-secondary">
                              Email
                            </FormLabel>
                            <FormControl>
                              <Input
                                {...field}
                                type="email"
                                placeholder="la-tua-email@esempio.it"
                                className="px-4 py-3 rounded-xl border border-border bg-background focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-300"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      {/* Telefono */}
                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-sm font-medium text-secondary">
                              Telefono *
                            </FormLabel>
                            <FormControl>
                              <Input
                                {...field}
                                type="tel"
                                placeholder="Es. 351 123 4567"
                                className="px-4 py-3 rounded-xl border border-border bg-background focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-300"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      {/* Selezione stanze */}
                      <FormField
                        control={form.control}
                        name="interestedRooms"
                        render={() => (
                          <FormItem>
                            <FormLabel className="text-sm font-medium text-secondary">
                              Che lavoro ti interessa? (facoltativo)
                            </FormLabel>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-3">
                              {roomOptions.map((room) => (
                                <FormField
                                  key={room.id}
                                  control={form.control}
                                  name="interestedRooms"
                                  render={({ field }) => (
                                    <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                                      <FormControl>
                                        <Checkbox
                                          checked={field.value?.includes(room.id)}
                                          onCheckedChange={(checked) => {
                                            const updatedValue = checked
                                              ? [...(field.value || []), room.id]
                                              : field.value?.filter((value) => value !== room.id) || [];
                                            field.onChange(updatedValue);
                                          }}
                                        />
                                      </FormControl>
                                      <FormLabel className="text-sm font-normal cursor-pointer">
                                        {room.label}
                                      </FormLabel>
                                    </FormItem>
                                  )}
                                />
                              ))}
                            </div>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      {/* Descrizione progetto */}
                      <FormField
                        control={form.control}
                        name="projectDescription"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-sm font-medium text-secondary">
                              Descrivi brevemente i lavori che vorresti realizzare
                            </FormLabel>
                            <FormControl>
                              <Textarea
                                {...field}
                                rows={4}
                                placeholder="Descrivi il tuo progetto..."
                                className="px-4 py-3 rounded-xl border border-border bg-background focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-300 resize-none"
                                maxLength={500}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      {/* Privacy Policy */}
                      <FormField
                        control={form.control}
                        name="privacy"
                        render={({ field }) => (
                          <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                            <FormControl>
                              <Checkbox
                                checked={field.value}
                                onCheckedChange={field.onChange}
                              />
                            </FormControl>
                            <div className="space-y-1 leading-none">
                              <FormLabel className="text-sm text-muted-foreground cursor-pointer">
                                Accetto la{' '}
                                <a href="/privacy-policy" className="text-primary hover:underline">
                                  privacy policy
                                </a>
                                {' '}*
                              </FormLabel>
                              <FormMessage />
                            </div>
                          </FormItem>
                        )}
                      />

                      {/* Submit Button */}
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="group relative w-full px-8 py-4 bg-gradient-to-r from-primary to-primary-muted text-white rounded-2xl font-medium tracking-wide hover:shadow-2xl transition-all duration-300 overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <span className="relative z-10 flex items-center justify-center">
                          {isSubmitting ? (
                            <>
                              <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                              Invio in corso...
                            </>
                          ) : (
                            'Invia Richiesta'
                          )}
                        </span>
                        {!isSubmitting && (
                          <div className="absolute inset-0 bg-white/20 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                        )}
                      </button>
                    </form>
                  </Form>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default ContattiPage;
