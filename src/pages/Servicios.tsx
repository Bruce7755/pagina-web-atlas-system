import { motion } from "framer-motion";
import { Globe, Bot, Monitor, ArrowRight, Code2, Rocket, Layout, Server, Cpu, LineChart } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const fullServices = [
  {
    icon: Globe,
    title: "Web & Apps Móviles",
    subtitle: "Plataformas web y móviles que escalan con tu negocio",
    description: "Diseñamos y desarrollamos sitios web corporativos, sistemas de gestión robustos y aplicaciones móviles nativas y multiplataforma. Nos enfocamos en un rendimiento ultra rápido y experiencias de usuario excepcionales.",
    features: ["Aplicaciones Single Page (SPAs)", "Sistemas de Gestión Internos", "Apps Multiplataforma (iOS & Android)", "Portales Corporativos y E-commerce"],
    tech: ["React", "React Native", "Node.js", "TypeScript", "AWS"],
    color: "from-blue-500/20 to-cyan-500/20",
    iconColor: "text-blue-500"
  },
  {
    icon: Bot,
    title: "Inteligencia Artificial",
    subtitle: "Automatización cognitiva para el futuro",
    description: "Integramos soluciones de inteligencia artificial y machine learning en tus procesos diarios. Desarrollamos desde chatbots inteligentes para atención al cliente hasta modelos predictivos para análisis de datos.",
    features: ["Asistentes Virtuales y Chatbots 24/7", "Análisis Predictivo", "Procesamiento de Lenguaje Natural", "Automatización de Procesos (RPA)"],
    tech: ["OpenAI API", "Python", "TensorFlow", "LangChain"],
    color: "from-purple-500/20 to-pink-500/20",
    iconColor: "text-purple-500"
  },
  {
    icon: Server,
    title: "DevOps",
    subtitle: "Integración y entrega continua",
    description: "Optimizamos el ciclo de vida del desarrollo de software mediante la automatización de procesos, desde la integración continua hasta el despliegue y monitoreo de las aplicaciones en producción.",
    features: ["Pipelines CI/CD", "Infraestructura como Código (IaC)", "Contenedores y Orquestación", "Monitoreo y Alertas"],
    tech: ["Docker", "Kubernetes", "Jenkins", "Terraform", "GitHub Actions"],
    color: "from-amber-500/20 to-orange-500/20",
    iconColor: "text-amber-500"
  },
  {
    icon: Monitor,
    title: "Software de Escritorio",
    subtitle: "Herramientas de máxima potencia local",
    description: "Sistemas robustos que requieren conexión directa con hardware local o que operan en entornos de extrema seguridad y rendimiento donde la conexión a internet es secundaria.",
    features: ["Sistemas POS", "Integración con Hardware Específico", "Sistemas de Alta Seguridad", "Herramientas de Procesamiento en Lote"],
    tech: ["Electron", "C++", ".NET", "Rust"],
    color: "from-slate-500/20 to-gray-500/20",
    iconColor: "text-slate-400"
  },
  {
    icon: LineChart,
    title: "Data Analytics",
    subtitle: "Decisiones basadas en datos",
    description: "Transformamos grandes volúmenes de datos en información valiosa y fácil de interpretar para apoyar la toma de decisiones estratégicas y descubrir nuevas oportunidades de negocio.",
    features: ["Dashboards Interactivos", "Business Intelligence", "Análisis y Diagnóstico", "Almacenamiento de Datos"],
    tech: ["Power BI", "Tableau", "SQL", "Apache Spark", "Snowflake"],
    color: "from-emerald-500/20 to-teal-500/20",
    iconColor: "text-emerald-500"
  }
];

const stats = [
  { icon: Code2, value: "100+", label: "Proyectos Entregados" },
  { icon: Layout, value: "99%", label: "Satisfacción UX" },
  { icon: Server, value: "99.9%", label: "Uptime Garantizado" },
  { icon: Rocket, value: "2x", label: "Aceleración de Procesos" },
];

const Servicios = () => {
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
              <p className="text-accent text-sm font-medium tracking-[0.2em] uppercase mb-3 text-shadow-sm">Nuestra Experiencia</p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 font-heading leading-tight">
                Impulsamos tu <span className="text-gradient">Evolución Digital</span>
              </h1>
              <p className="text-muted-foreground/80 max-w-3xl mx-auto font-light text-lg">
                Ofrecemos un ecosistema completo de servicios tecnológicos diseñados para escalar operaciones, encantar a tus usuarios y prepararte para el futuro.
              </p>
            </motion.div>

            {/* Stats Row */}
            <motion.div 
               initial={{ opacity: 0, scale: 0.95 }}
               animate={{ opacity: 1, scale: 1 }}
               transition={{ delay: 0.2 }}
               className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 max-w-5xl mx-auto mb-24"
            >
               {stats.map((stat, i) => (
                  <div key={i} className="glass p-6 rounded-2xl flex flex-col items-center justify-center text-center border border-border/30 hover:border-accent/30 transition-colors">
                     <stat.icon className="w-8 h-8 text-accent mb-3 opacity-80" />
                     <h4 className="text-3xl font-bold font-heading mb-1">{stat.value}</h4>
                     <p className="text-xs text-muted-foreground uppercase tracking-wider">{stat.label}</p>
                  </div>
               ))}
            </motion.div>

            {/* Services List Detailed */}
            <div className="space-y-32">
              {fullServices.map((service, i) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6 }}
                  className={`flex flex-col md:flex-row gap-12 lg:gap-20 items-center ${i % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
                >
                  <div className="w-full md:w-1/2 relative group">
                     {/* Decorative abstract image container */}
                    <div className={`aspect-[4/3] rounded-3xl bg-gradient-to-br ${service.color} p-1 border border-border/20 shadow-2xl relative overflow-hidden`}>
                       <div className="absolute inset-0 bg-background/40 backdrop-blur-3xl" />
                       <div className="absolute inset-0 flex items-center justify-center scale-[1.5] group-hover:scale-[1.7] transition-transform duration-700 opacity-20">
                          <service.icon className={`w-64 h-64 ${service.iconColor}`} />
                       </div>
                       <div className="relative h-full w-full bg-card/60 backdrop-blur-md rounded-[1.4rem] border border-white/5 flex flex-col p-8 md:p-12 justify-center group-hover:bg-card/40 transition-colors duration-500">
                           <div className="flex gap-4 items-center mb-6">
                              <div className="p-4 rounded-xl bg-background/50 shadow-sm border border-white/10 backdrop-blur-xl">
                                 <service.icon className={`w-10 h-10 ${service.iconColor}`} />   
                              </div>
                              <h3 className="text-2xl lg:text-3xl font-heading font-bold">{service.title}</h3>
                           </div>
                           <p className="text-muted-foreground font-light text-lg mb-8">{service.subtitle}</p>
                           <div className="flex flex-wrap gap-2">
                              {service.tech.map(t => (
                                 <span key={t} className="px-3 py-1 flex items-center gap-1.5 text-xs font-medium bg-background/80 border border-white/5 rounded-full text-foreground/80"><Cpu className="w-3 h-3 text-accent"/> {t}</span>
                              ))}
                           </div>
                       </div>
                    </div>
                  </div>

                  <div className="w-full md:w-1/2">
                    <h4 className="text-accent text-sm font-bold tracking-widest uppercase mb-4">¿Por qué elegirnos?</h4>
                    <p className="text-muted-foreground leading-relaxed text-lg mb-8">
                      {service.description}
                    </p>
                    <ul className="space-y-4 mb-8">
                       {service.features.map(feature => (
                          <li key={feature} className="flex items-center gap-3">
                             <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                                <ArrowRight className="w-3.5 h-3.5 text-accent" />
                             </div>
                             <span className="font-medium text-foreground/90">{feature}</span>
                          </li>
                       ))}
                    </ul>
                    <button className="px-6 py-2.5 rounded-full border-2 border-accent text-accent font-medium hover:bg-accent hover:text-white transition-colors">
                       Cotizar {service.title.split(' ')[0]}
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>

          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Servicios;
