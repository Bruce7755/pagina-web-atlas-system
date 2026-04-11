import { motion } from "framer-motion";
import { TrendingUp, ShoppingCart, GraduationCap, BarChart3, Shield, ArrowUpRight, Plane, Coffee } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const fullProjects = [
  {
    icon: ShoppingCart,
    title: "EcoMart App - Optimización de Inventario",
    industry: "Retail Global",
    impact: "+30% Eficiencia",
    description: "Sistema integral de gestión de inventario en tiempo real para cadena de supermercados ecológicos con más de 200 sucursales en todo el país. Implementamos algoritmos de predicción de demanda estacional.",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=800&h=600",
    tags: ["React Native", "Node.js", "PostgreSQL"],
    color: "from-green-500/80 to-emerald-700/80"
  },
  {
    icon: GraduationCap,
    title: "EduLearn - Plataforma E-learning",
    industry: "Educación Superior",
    impact: "50K+ Alumnos",
    description: "Plataforma educativa interactiva con IA adaptativa. Mide el rendimiento de respuesta de los estudiantes y adapta el material de evaluación. Implementación de streaming en tiempo real para clases magistrales.",
    image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&q=80&w=800&h=600",
    tags: ["React", "Python", "WebRTC"],
    color: "from-blue-500/80 to-indigo-700/80"
  },
  {
    icon: BarChart3,
    title: "FinDash - IA Predictiva Financiera",
    industry: "Fintech & Banca",
    impact: "2.5x Retorno",
    description: "Panel analítico corporativo de altísimo rendimiento capaz de procesar millones de transacciones por segundo. Utiliza machine learning para detectar anomalías y prevenir el fraude con un 99.8% de precisión.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800&h=600",
    tags: ["Vue.js", "Go", "TensorFlow"],
    color: "from-violet-500/80 to-purple-700/80"
  },
  {
    icon: Shield,
    title: "Sentinel - Sistema de Seguridad IoT",
    industry: "Smart Buildings",
    impact: "100% Uptime",
    description: "Centro de control y monitoreo de seguridad unificado para edificios corporativos con integración total a ecosistemas IoT, cámaras con reconocimiento facial y sensores de riesgo automatizados.",
    image: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&q=80&w=800&h=600",
    tags: ["C++", "React", "AWS IoT"],
    color: "from-rose-500/80 to-red-700/80"
  },
  {
    icon: Plane,
    title: "AeroBooking - Gestor de Vuelos",
    industry: "Aerolíneas Comerciales",
    impact: "+40% Ventas",
    description: "Motor completo de reservas y experiencia de cliente para importante aerolínea. Rediseño completo de flujo de facturación (Check-in) reduciendo el tiempo operativo del usuario de 8 minutos a 45 segundos.",
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&q=80&w=800&h=600",
    tags: ["Next.js", "GraphQL", "Redis"],
    color: "from-sky-500/80 to-blue-700/80"
  },
  {
    icon: Coffee,
    title: "CafePoint - ERP Gastronómico",
    industry: "Restaurantes & Franquicias",
    impact: "Ahorro del 25%",
    description: "Solución de software de venta de punto físico (POS) conectado en la nube con pasarelas de pago y tracking de logística para riders. Diseño oscuro enfocado en la vista nocturna en ambientes tenues.",
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=800&h=600",
    tags: ["Electron", "React", "Firebase"],
    color: "from-amber-600/80 to-orange-800/80"
  }
];

const Proyectos = () => {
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
              className="text-center mb-20"
            >
              <p className="text-accent text-sm font-medium tracking-[0.2em] uppercase mb-3 text-shadow-sm">Portafolio</p>
              <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold mb-6 font-heading">
                Nuestra <span className="text-gradient">Huella Digital</span>
              </h1>
              <p className="text-muted-foreground/80 max-w-2xl mx-auto font-light text-lg">
                Casos de éxito donde la tecnología, estrategia y el diseño de élite se encuentran. Transforma la forma en la que el mundo ve tu negocio.
              </p>
            </motion.div>

            {/* Grid de Proyectos */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 max-w-7xl mx-auto">
              {fullProjects.map((project, i) => (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="group flex flex-col bg-card rounded-3xl overflow-hidden border border-border/40 hover:border-accent/40 shadow-sm hover:shadow-[0_20px_60px_rgb(0,0,0,0.15)] transition-all duration-500 ease-out"
                >
                  {/* Contenedor de Imagen */}
                  <div className="relative aspect-[16/9] w-full overflow-hidden">
                     {/* Imagen real usando Unsplash para dar impacto visual profesional */}
                     <img 
                        src={project.image} 
                        alt={project.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                     />
                     {/* Overlay Gradiente y Efectos */}
                     <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500`} />
                     <div className={`absolute inset-0 bg-gradient-to-tr ${project.color} mix-blend-multiply opacity-60 group-hover:opacity-40 transition-opacity duration-500`} />
                     
                     {/* Tags Sobre Imagen */}
                     <div className="absolute top-6 left-6 flex flex-wrap gap-2 z-10">
                        <span className="flex items-center gap-1.5 bg-background/80 backdrop-blur-md text-foreground px-4 py-1.5 rounded-full text-xs font-bold border border-white/10 shadow-lg">
                           <TrendingUp className="w-3.5 h-3.5 text-accent" />
                           {project.impact}
                        </span>
                     </div>

                     {/* Icono Redondo */}
                     <div className="absolute top-6 right-6 w-12 h-12 bg-background/20 backdrop-blur-md rounded-full border border-white/20 flex items-center justify-center z-10 group-hover:bg-accent/40 group-hover:border-accent transition-colors duration-300 shadow-xl">
                        <project.icon className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
                     </div>
                  </div>

                  {/* Contenido */}
                  <div className="p-8 lg:p-10 flex flex-col flex-grow relative bg-card dark:bg-[#0a0a0a]">
                     <div className="flex justify-between items-start mb-4">
                        <div>
                           <p className="text-accent text-sm font-bold uppercase tracking-wider mb-2">{project.industry}</p>
                           <h3 className="font-heading font-bold text-2xl lg:text-3xl text-card-foreground group-hover:text-accent transition-colors">
                              {project.title}
                           </h3>
                        </div>
                        {/* Boton Link */}
                        <div className="hidden sm:flex w-10 h-10 rounded-full bg-accent/10 items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all transform group-hover:rotate-12 cursor-pointer flex-shrink-0">
                           <ArrowUpRight className="w-5 h-5" />
                        </div>
                     </div>
                     
                     <p className="text-muted-foreground font-light leading-relaxed mb-8 flex-grow">
                        {project.description}
                     </p>

                     {/* Project Tech Stack Tags */}
                     <div className="flex flex-wrap gap-2 pt-6 border-t border-border/50">
                        {project.tags.map(tag => (
                           <span key={tag} className="text-xs font-medium text-muted-foreground bg-muted hover:bg-accent/10 hover:text-accent cursor-default px-3 py-1.5 rounded-md transition-colors">
                              {tag}
                           </span>
                        ))}
                     </div>
                  </div>

                </motion.div>
              ))}
            </div>

            {/* Call to action at bottom */}
            <motion.div 
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               className="mt-32 max-w-4xl mx-auto text-center bg-accent/5 lg:p-16 p-8 rounded-[2.5rem] border border-accent/10"
            >
               <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6">¿Tienes un proyecto en mente?</h2>
               <p className="text-muted-foreground text-lg font-light mb-10 max-w-xl mx-auto">Nuestro equipo de ingenieros y diseñadores están listos para construir el futuro de tu negocio.</p>
               <button className="px-10 py-4 text-base font-semibold border-2 border-accent bg-accent text-accent-foreground rounded-full hover:bg-transparent hover:text-accent transition-all shadow-[0_0_40px_rgba(var(--accent),0.2)]">
                  Iniciar Proyecto
               </button>
            </motion.div>

          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Proyectos;
