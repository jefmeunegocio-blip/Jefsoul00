import { motion } from "motion/react";
import { 
  MessageCircle, 
  Camera, 
  Heart, 
  Users, 
  Star, 
  Instagram, 
  Mail, 
  MapPin,
  ChevronRight,
  Quote
} from "lucide-react";

const WHATSAPP_LINK = "https://wa.me/5511959802508";

const services = [
  {
    icon: <Heart className="w-6 h-6" />,
    title: "Gestantes",
    description: "Capturando a beleza e a magia da espera mais doce da vida."
  },
  {
    icon: <Camera className="w-6 h-6" />,
    title: "Newborn",
    description: "Os primeiros dias do seu bebê registrados com todo carinho e segurança."
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: "Família",
    description: "Momentos de conexão e amor que merecem ser eternizados."
  }
];

const gallery = [
  "https://picsum.photos/seed/maternity1/600/800",
  "https://picsum.photos/seed/baby1/600/800",
  "https://picsum.photos/seed/family1/600/800",
  "https://picsum.photos/seed/maternity2/600/800",
  "https://picsum.photos/seed/baby2/600/800",
  "https://picsum.photos/seed/family2/600/800"
];

const testimonials = [
  {
    name: "Mariana Silva",
    text: "A Cris tem um olhar único! As fotos da minha gestação ficaram perfeitas, me senti linda e acolhida.",
    rating: 5
  },
  {
    name: "Juliana Costa",
    text: "Fizemos o ensaio de 1 ano do meu filho e foi uma experiência incrível. Paciência e talento de sobra!",
    rating: 5
  }
];

export default function App() {
  return (
    <div className="min-h-screen max-w-md mx-auto bg-brand-beige shadow-2xl relative overflow-x-hidden font-sans">
      {/* Header */}
      <header className="pt-12 pb-8 px-6 text-center bg-white/50 backdrop-blur-sm sticky top-0 z-50 border-b border-brand-pink/30">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-serif text-3xl font-semibold text-brand-rose tracking-tight"
        >
          Cris Gestantes & Família
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-slate-500 text-sm mt-1 italic"
        >
          Eternizando os momentos mais puros do amor
        </motion.p>
      </header>

      <main className="pb-24">
        {/* Hero / WhatsApp Button */}
        <section className="px-6 py-8">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            className="relative rounded-3xl overflow-hidden aspect-[4/5] mb-8 shadow-xl"
          >
            <img 
              src="https://picsum.photos/seed/cris-photographer/800/1000" 
              alt="Cris Fotógrafa" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <h2 className="text-white text-2xl font-serif font-medium mb-2">
                Vamos eternizar sua história?
              </h2>
            </div>
          </motion.div>

          <motion.a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center justify-center gap-3 bg-brand-rose text-white py-5 rounded-2xl text-lg font-semibold shadow-lg shadow-brand-rose/20 w-full"
          >
            <MessageCircle className="w-6 h-6 fill-current" />
            Agendar meu ensaio agora
          </motion.a>
        </section>

        {/* About */}
        <section className="px-6 py-12 bg-white/30">
          <div className="max-w-xs mx-auto text-center">
            <span className="text-brand-rose text-xs font-bold uppercase tracking-widest mb-4 block">Sobre Mim</span>
            <h3 className="font-serif text-3xl mb-6 text-slate-800">Um olhar sensível para o seu momento</h3>
            <p className="text-slate-600 leading-relaxed">
              Sou apaixonada por registrar a essência das famílias. Meu trabalho vai além de fotos; é sobre capturar a emoção, o toque e a conexão que tornam cada história única.
            </p>
          </div>
        </section>

        {/* Services */}
        <section className="px-6 py-12">
          <span className="text-brand-rose text-xs font-bold uppercase tracking-widest mb-8 block text-center">Nossos Serviços</span>
          <div className="grid gap-6">
            {services.map((service, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="glass-card p-6 rounded-3xl flex items-start gap-4"
              >
                <div className="bg-brand-pink p-3 rounded-2xl text-brand-rose">
                  {service.icon}
                </div>
                <div>
                  <h4 className="font-serif text-xl font-medium mb-1">{service.title}</h4>
                  <p className="text-slate-500 text-sm leading-snug">{service.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Gallery */}
        <section className="py-12">
          <div className="px-6 mb-8 flex justify-between items-end">
            <div>
              <span className="text-brand-rose text-xs font-bold uppercase tracking-widest mb-2 block">Portfólio</span>
              <h3 className="font-serif text-3xl text-slate-800">Galeria de Amor</h3>
            </div>
            <Instagram className="text-brand-rose w-6 h-6 opacity-50" />
          </div>
          
          <div className="flex overflow-x-auto gap-4 px-6 pb-4 no-scrollbar snap-x">
            {gallery.map((img, idx) => (
              <motion.div 
                key={idx}
                className="min-w-[260px] aspect-[3/4] rounded-3xl overflow-hidden snap-center shadow-md"
              >
                <img 
                  src={img} 
                  alt={`Gallery ${idx}`} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            ))}
          </div>
        </section>

        {/* Testimonials */}
        <section className="px-6 py-12 bg-brand-soft-rose/10">
          <span className="text-brand-rose text-xs font-bold uppercase tracking-widest mb-8 block text-center">Depoimentos</span>
          <div className="space-y-6">
            {testimonials.map((t, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-[2rem] shadow-sm relative"
              >
                <Quote className="absolute top-6 right-8 w-8 h-8 text-brand-pink opacity-50" />
                <div className="flex gap-1 mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-brand-rose text-brand-rose" />
                  ))}
                </div>
                <p className="text-slate-700 italic mb-4 leading-relaxed">"{t.text}"</p>
                <p className="font-serif font-bold text-brand-rose">— {t.name}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Final Contact */}
        <section className="px-6 py-16 text-center">
          <h3 className="font-serif text-3xl mb-4 text-slate-800">Pronta para começar?</h3>
          <p className="text-slate-500 mb-10">Entre em contato e vamos planejar o ensaio dos seus sonhos.</p>
          
          <div className="grid gap-4 mb-12">
            <div className="flex items-center gap-4 text-slate-600 justify-center">
              <Mail className="w-5 h-5 text-brand-rose" />
              <span>contato@crisgestantes.com.br</span>
            </div>
            <div className="flex items-center gap-4 text-slate-600 justify-center">
              <MapPin className="w-5 h-5 text-brand-rose" />
              <span>São Paulo, SP e Região</span>
            </div>
          </div>

          <motion.a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 bg-white border-2 border-brand-rose text-brand-rose px-8 py-4 rounded-full font-bold text-lg hover:bg-brand-rose hover:text-white transition-colors"
          >
            Falar com a Cris
            <ChevronRight className="w-5 h-5" />
          </motion.a>
        </section>
      </main>

      {/* Footer */}
      <footer className="px-6 py-8 border-t border-brand-pink/20 text-center text-slate-400 text-xs">
        <p>© 2026 Cris Gestantes & Família. Todos os direitos reservados.</p>
        <p className="mt-2">Feito com carinho para eternizar momentos.</p>
      </footer>

      {/* Floating Action Button (Mobile Only) */}
      <motion.a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        className="fixed bottom-6 right-6 z-[100] bg-green-500 text-white p-4 rounded-full shadow-2xl flex items-center justify-center"
      >
        <MessageCircle className="w-8 h-8 fill-current" />
      </motion.a>
    </div>
  );
}
