import React from 'react';
import { motion } from 'motion/react';
import { Play, BookOpen, User, Mail, Youtube, Instagram, Twitter, Github, ExternalLink, ChevronRight } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Utility for tailwind classes
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Components ---

const Navbar = () => {
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Video', href: '#videos', icon: Play },
    { name: 'Corsi', href: '#courses', icon: BookOpen },
    { name: 'Chi Sono', href: '#about', icon: User },
    { name: 'Contatti', href: '#contact', icon: Mail },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
      scrolled ? "bg-white/80 backdrop-blur-lg border-bottom border-neutral-200 py-3" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <a href="#" className="font-display font-bold text-2xl tracking-tighter">
          MARIANO<span className="text-neutral-500">PIERANTOZZI</span>
        </a>
        
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a 
              key={item.name} 
              href={item.href}
              className="text-sm font-medium text-neutral-600 hover:text-neutral-900 transition-colors flex items-center gap-2"
            >
              <item.icon size={16} />
              {item.name}
            </a>
          ))}
        </div>

        <button className="bg-neutral-900 text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-neutral-800 transition-all">
          Iscriviti
        </button>
      </div>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <span className="inline-block px-3 py-1 rounded-full bg-neutral-100 text-neutral-600 text-xs font-bold uppercase tracking-widest mb-6">
            Benvenuti nel mio mondo
          </span>
          <h1 className="font-display text-6xl md:text-8xl font-extrabold tracking-tight leading-[0.9] mb-8">
            CREO CONTENUTI CHE <span className="text-neutral-400">ISPIRANO.</span>
          </h1>
          <p className="text-xl text-neutral-600 mb-10 leading-relaxed max-w-2xl">
            Esplora i miei ultimi video, impara con i miei corsi esclusivi e scopri come trasformare la tua passione in realtà.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#videos" className="bg-neutral-900 text-white px-8 py-4 rounded-2xl font-semibold flex items-center gap-2 hover:scale-105 transition-transform">
              Guarda i Video <ChevronRight size={20} />
            </a>
            <a href="#courses" className="bg-white border border-neutral-200 px-8 py-4 rounded-2xl font-semibold hover:bg-neutral-50 transition-colors">
              I Miei Corsi
            </a>
          </div>
        </motion.div>
      </div>
      
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 -z-10 w-1/2 h-full opacity-10">
        <div className="absolute top-20 right-20 w-96 h-96 bg-neutral-400 rounded-full blur-[120px]" />
        <div className="absolute bottom-20 right-40 w-64 h-64 bg-neutral-300 rounded-full blur-[100px]" />
      </div>
    </section>
  );
};

const VideoSection = () => {
  const videos = [
    { id: '1', title: 'Come iniziare su YouTube nel 2024', thumbnail: 'https://picsum.photos/seed/yt1/800/450', views: '12K', publishedAt: '2 giorni fa' },
    { id: '2', title: 'Il mio setup da 5000€', thumbnail: 'https://picsum.photos/seed/yt2/800/450', views: '45K', publishedAt: '1 settimana fa' },
    { id: '3', title: 'Perché ho lasciato il mio lavoro', thumbnail: 'https://picsum.photos/seed/yt3/800/450', views: '89K', publishedAt: '1 mese fa' },
    { id: '4', title: 'Guida definitiva al Video Editing', thumbnail: 'https://picsum.photos/seed/yt4/800/450', views: '23K', publishedAt: '3 mesi fa' },
  ];

  return (
    <section id="videos" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-12">
          <div>
            <h2 className="font-display text-4xl font-bold mb-4">Ultimi Video</h2>
            <p className="text-neutral-500">I contenuti più recenti dal mio canale YouTube.</p>
          </div>
          <a href="#" className="text-sm font-semibold flex items-center gap-1 hover:underline">
            Vai al canale <ExternalLink size={14} />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {videos.map((video, idx) => (
            <motion.div 
              key={video.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-video rounded-2xl overflow-hidden mb-4">
                <img 
                  src={video.thumbnail} 
                  alt={video.title} 
                  className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-xl">
                    <Play fill="black" size={20} />
                  </div>
                </div>
              </div>
              <h3 className="font-semibold text-lg leading-snug mb-2 group-hover:text-neutral-600 transition-colors">
                {video.title}
              </h3>
              <div className="flex items-center gap-2 text-xs text-neutral-400 font-medium">
                <span>{video.views} visualizzazioni</span>
                <span>•</span>
                <span>{video.publishedAt}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CourseSection = () => {
  const courses = [
    { id: '1', title: 'Corso di Power Point', description: 'Impara a creare presentazioni efficaci e professionali per ogni occasione.', price: '€49', image: 'https://picsum.photos/seed/pp/600/400', level: 'Beginner', lessons: 12 },
    { id: '2', title: 'Corso di Excel', description: 'Dalle basi alle tabelle pivot: domina il foglio di calcolo più usato al mondo.', price: '€79', image: 'https://picsum.photos/seed/ex/600/400', level: 'Intermediate', lessons: 25 },
    { id: '3', title: 'Corso di Outlook', description: 'Gestisci al meglio la tua posta elettronica e il tuo calendario lavorativo.', price: '€39', image: 'https://picsum.photos/seed/ol/600/400', level: 'Beginner', lessons: 10 },
    { id: '4', title: 'Geometria Analitica', description: 'Un viaggio completo tra rette, coniche e trasformazioni nel piano cartesiano.', price: '€59', image: 'https://picsum.photos/seed/geo/600/400', level: 'Advanced', lessons: 30 },
  ];

  return (
    <section id="courses" className="py-24 px-6 bg-neutral-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl font-bold mb-4">I Miei Corsi</h2>
          <p className="text-neutral-500 max-w-2xl mx-auto">Percorsi formativi strutturati per aiutarti a raggiungere i tuoi obiettivi professionali.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {courses.map((course, idx) => (
            <motion.div 
              key={course.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl overflow-hidden border border-neutral-200 hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              <div className="h-48 overflow-hidden">
                <img 
                  src={course.image} 
                  alt={course.title} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-neutral-400">{course.level}</span>
                  <span className="text-xs font-bold bg-neutral-100 px-2 py-1 rounded">{course.lessons} lezioni</span>
                </div>
                <h3 className="font-display text-2xl font-bold mb-3">{course.title}</h3>
                <p className="text-neutral-600 text-sm mb-6 flex-1">{course.description}</p>
                <div className="flex items-center justify-between mt-auto pt-6 border-t border-neutral-100">
                  <span className="text-2xl font-bold">{course.price}</span>
                  <button className="bg-neutral-900 text-white px-6 py-2 rounded-xl text-sm font-semibold hover:bg-neutral-800 transition-colors">
                    Scopri di più
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-6 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative z-10 rounded-3xl overflow-hidden aspect-[4/5]"
            >
              <img 
                src="https://picsum.photos/seed/me/800/1000" 
                alt="Chi Sono" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            <div className="absolute -bottom-6 -right-6 w-64 h-64 bg-neutral-100 rounded-3xl -z-10" />
            <div className="absolute -top-6 -left-6 w-32 h-32 border-4 border-neutral-900 rounded-3xl -z-10" />
          </div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-4xl font-bold mb-8">Chi Sono</h2>
            <div className="space-y-6 text-neutral-600 text-lg leading-relaxed">
              <p>
                Ciao! Sono Mariano Pierantozzi, un formatore appassionato di produttività e scienze. Da anni condivido la mia esperienza per aiutare studenti e professionisti a padroneggiare gli strumenti digitali essenziali.
              </p>
              <p>
                La mia missione è rendere semplice l'apprendimento di software come Excel e PowerPoint, oltre a fornire guide chiare su materie scientifiche come la Geometria Analitica.
              </p>
              <div className="pt-8 grid grid-cols-2 gap-8">
                <div>
                  <h4 className="font-display text-3xl font-bold text-neutral-900">250K+</h4>
                  <p className="text-sm text-neutral-500 uppercase tracking-wider font-semibold">Iscritti</p>
                </div>
                <div>
                  <h4 className="font-display text-3xl font-bold text-neutral-900">15M+</h4>
                  <p className="text-sm text-neutral-500 uppercase tracking-wider font-semibold">Visualizzazioni</p>
                </div>
              </div>
              <div className="pt-10 flex gap-4">
                <a href="#" className="p-3 rounded-full bg-neutral-100 hover:bg-neutral-200 transition-colors"><Youtube size={20} /></a>
                <a href="#" className="p-3 rounded-full bg-neutral-100 hover:bg-neutral-200 transition-colors"><Instagram size={20} /></a>
                <a href="#" className="p-3 rounded-full bg-neutral-100 hover:bg-neutral-200 transition-colors"><Twitter size={20} /></a>
                <a href="#" className="p-3 rounded-full bg-neutral-100 hover:bg-neutral-200 transition-colors"><Github size={20} /></a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const ContactSection = () => {
  const [status, setStatus] = React.useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');
    
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setStatus('success');
        (e.target as HTMLFormElement).reset();
      } else {
        setStatus('error');
      }
    } catch (err) {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="py-24 px-6 bg-neutral-900 text-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="font-display text-4xl font-bold mb-8">Lavoriamo Insieme</h2>
            <p className="text-neutral-400 text-lg mb-12 max-w-md">
              Hai un'idea per una collaborazione o vuoi semplicemente salutarmi? Compila il form e ti risponderò il prima possibile.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-2xl bg-white/10"><Mail size={24} /></div>
                <div>
                  <h4 className="font-bold">Email</h4>
                  <p className="text-neutral-400">hello@creatorhub.com</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-2xl bg-white/10"><Youtube size={24} /></div>
                <div>
                  <h4 className="font-bold">YouTube</h4>
                  <p className="text-neutral-400">@creatorhub_official</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white/5 p-8 md:p-12 rounded-[2rem] border border-white/10 backdrop-blur-xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-neutral-500">Nome</label>
                  <input 
                    name="name"
                    required
                    type="text" 
                    placeholder="Il tuo nome"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-white/30 transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-neutral-500">Email</label>
                  <input 
                    name="email"
                    required
                    type="email" 
                    placeholder="la-tua@email.com"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-white/30 transition-colors"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-neutral-500">Messaggio</label>
                <textarea 
                  name="message"
                  required
                  rows={5}
                  placeholder="Come posso aiutarti?"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-white/30 transition-colors resize-none"
                />
              </div>
              <button 
                disabled={status === 'loading'}
                className="w-full bg-white text-neutral-900 py-4 rounded-xl font-bold hover:bg-neutral-200 transition-colors disabled:opacity-50"
              >
                {status === 'loading' ? 'Invio in corso...' : 'Invia Messaggio'}
              </button>
              
              {status === 'success' && (
                <p className="text-emerald-400 text-sm font-medium text-center">Messaggio inviato con successo!</p>
              )}
              {status === 'error' && (
                <p className="text-rose-400 text-sm font-medium text-center">Si è verificato un errore. Riprova.</p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 px-6 border-t border-neutral-100 bg-white">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="font-display font-bold text-xl">
          MARIANO<span className="text-neutral-500">PIERANTOZZI</span>
        </div>
        <p className="text-neutral-400 text-sm">
          © {new Date().getFullYear()} Mariano Pierantozzi. Tutti i diritti riservati.
        </p>
        <div className="flex gap-6 text-neutral-400">
          <a href="#" className="hover:text-neutral-900 transition-colors">Privacy</a>
          <a href="#" className="hover:text-neutral-900 transition-colors">Termini</a>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <VideoSection />
        <CourseSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
