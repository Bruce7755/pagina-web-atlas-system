import { motion } from "framer-motion";
import { ArrowRight, Clock, Calendar, Search } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const posts = [
  {
    title: "IA Generativa: Cómo Está Revolucionando los Negocios en 2026",
    excerpt: "Descubre cómo las empresas líderes están usando modelos de lenguaje e inteligencia artificial para automatizar procesos, analizar datos complejos y crear experiencias únicas para sus usuarios.",
    date: "8 Abr 2026",
    readTime: "5 min",
    tag: "Inteligencia Artificial",
    imageGrad: "from-blue-500 to-indigo-600",
  },
  {
    title: "Apps Multiplataforma: Una Sola Base de Código, Todos los Dispositivos",
    excerpt: "Las ventajas de desarrollar aplicaciones utilizando frameworks modernos como React Native o Flutter. Optimiza el tiempo y el presupuesto de tu próximo proyecto tecnológico.",
    date: "2 Abr 2026",
    readTime: "4 min",
    tag: "Desarrollo Móvil",
    imageGrad: "from-emerald-500 to-teal-600",
  },
  {
    title: "Ciberseguridad para PYMEs: 5 Pasos Esenciales",
    excerpt: "Protege tu empresa de las últimas amenazas digitales del 2026 con estas estrategias simples pero efectivas que cualquier negocio puede implementar rápidamente.",
    date: "25 Mar 2026",
    readTime: "6 min",
    tag: "Seguridad",
    imageGrad: "from-rose-500 to-red-600",
  },
  {
    title: "El Futuro del Comercio Electrónico: Experiencias 3D y AR",
    excerpt: "Cómo la realidad aumentada y las previsualizaciones 3D están transformando la forma en que compramos en internet, reduciendo fricciones y aumentando las ventas.",
    date: "15 Mar 2026",
    readTime: "7 min",
    tag: "E-Commerce",
    imageGrad: "from-purple-500 to-fuchsia-600",
  },
  {
    title: "Migración a la Nube: Cuándo y Por Qué Hacerlo",
    excerpt: "Análisis detallado sobre los indicadores que señalan que tu infraestructura necesita modernizarse. Ejemplos prácticos de transición hacia AWS y Azure.",
    date: "5 Mar 2026",
    readTime: "8 min",
    tag: "Cloud Computing",
    imageGrad: "from-sky-400 to-blue-500",
  },
  {
    title: "Diseño UX/UI Centrado en el Usuario: Más allá de lo Visual",
    excerpt: "Por qué las mejores interfaces no solo son bonitas, sino que entienden profundamente la psicología humana. Metodologías de investigación aplicadas al diseño.",
    date: "28 Feb 2026",
    readTime: "5 min",
    tag: "Diseño UX/UI",
    imageGrad: "from-amber-400 to-orange-500",
  },
];

const Blog = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-24 pb-20">
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4">
            
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-16"
            >
              <p className="text-accent text-sm font-medium tracking-[0.2em] uppercase mb-3 text-shadow-sm">Nuestro Blog</p>
              <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold mb-6 font-heading">
                Conocimiento <span className="text-gradient">Abierto</span>
              </h1>
              <p className="text-muted-foreground/80 max-w-2xl mx-auto font-light text-lg mb-10">
                Ideas, guías y casos de estudio sobre tecnología, diseño y desarrollo de software para el mundo empresarial moderno.
              </p>
              
              {/* Fake Search Bar */}
              <div className="max-w-md mx-auto relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-muted-foreground group-focus-within:text-accent transition-colors" />
                </div>
                <input
                  type="text"
                  className="block w-full pl-10 pr-3 py-3 border border-border/50 rounded-2xl bg-muted/30 focus:bg-background focus:ring-2 focus:ring-accent/50 focus:border-accent shadow-sm transition-all text-sm"
                  placeholder="Buscar artículos por tema o palabra clave..."
                />
              </div>
            </motion.div>

            {/* Featured Post (Optional layout break) */}
            <div className="mb-16">
               {/* Could add a featured post here, but grid is fine */}
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
              {posts.map((post, i) => (
                <motion.article
                  key={post.title}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                  className="group cursor-pointer flex flex-col bg-card border border-border/40 rounded-2xl overflow-hidden hover:shadow-[0_10px_40px_rgb(0,0,0,0.15)] hover:border-accent/40 transition-all duration-300"
                >
                  <div className={`h-48 w-full bg-gradient-to-br ${post.imageGrad} opacity-80 group-hover:opacity-100 transition-opacity flex items-center justify-center relative overflow-hidden`} >
                     <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors"></div>
                     {/* Decorative patterns can go here */}
                     <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
                  </div>
                  
                  <div className="p-8 flex flex-col flex-grow">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-xs font-semibold text-accent bg-accent/10 px-3 py-1 rounded-full border border-accent/20 shadow-sm">
                        {post.tag}
                      </span>
                    </div>
                    
                    <h3 className="font-heading font-bold text-xl mb-3 group-hover:text-accent transition-colors leading-tight text-card-foreground">
                      {post.title}
                    </h3>
                    
                    <p className="text-sm text-muted-foreground font-light mb-6 flex-grow leading-relaxed">
                      {post.excerpt}
                    </p>
                    
                    <div className="pt-4 border-t border-border/50 flex items-center justify-between text-xs text-muted-foreground/80 font-medium">
                      <div className="flex items-center gap-4">
                        <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" /> {post.date}</span>
                        <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> {post.readTime}</span>
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>

            {/* Load More Button */}
            <motion.div 
               initial={{ opacity: 0 }}
               whileInView={{ opacity: 1 }}
               viewport={{ once: true }}
               className="mt-16 flex justify-center"
            >
              <button className="px-8 py-3 rounded-full bg-accent text-accent-foreground font-medium text-sm hover:bg-accent/90 hover:scale-105 transition-all shadow-[0_0_20px_rgba(var(--accent),0.3)]">
                Cargar más artículos
              </button>
            </motion.div>

          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Blog;
