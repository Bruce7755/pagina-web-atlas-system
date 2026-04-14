import { motion } from "framer-motion";
import { Globe, Bot, Monitor, Server, LineChart } from "lucide-react";
import { useRef, useState } from "react";

const services = [
  {
    icon: Globe,
    title: "Web & Apps Móviles",
    short: "Sitios, ERPs & Apps",
    description: "Creamos sitios web, sistemas internos y aplicaciones móviles que escalan con tu negocio y encantan a tus usuarios.",
  },
  {
    icon: Bot,
    title: "IA & Chatbots",
    short: "Asistentes 24/7",
    description: "Ponemos el futuro en tus manos con asistentes inteligentes que responden 24/7 y aprenden de tus datos.",
  },
  {
    icon: Server,
    title: "DevOps",
    short: "Integración Continua",
    description: "Automatizamos el desarrollo y despliegue de tus aplicaciones para asegurar entregas rápidas y confiables.",
  },
  {
    icon: Monitor,
    title: "Software Desktop",
    short: "Máxima Potencia",
    description: "Software robusto y seguro que se instala directamente en tus computadoras para tareas de máxima potencia.",
  },
  {
    icon: LineChart,
    title: "Data Analytics",
    short: "Decisiones Inteligentes",
    description: "Transformamos tus datos en insights accionables para impulsar el crecimiento y la eficiencia de tu negocio.",
  },
];

const ServicesCarousel = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="servicios" className="py-24 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-accent text-sm font-medium tracking-[0.2em] uppercase mb-3">Servicios</p>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Transformando Problemas en{" "}
            <span className="text-gradient">Soluciones Digitales</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto font-light">
            Tu arsenal tecnológico simplificado.
          </p>
        </motion.div>

        <div
          ref={scrollRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6"
        >
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="group relative glass rounded-xl p-6 cursor-pointer transition-all duration-300 hover:border-accent/50 hover:shadow-lg hover:shadow-accent/10 hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                <service.icon className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-heading font-semibold text-lg mb-1">{service.title}</h3>
              <p className="text-sm text-muted-foreground mb-3">{service.short}</p>
              <motion.p
                initial={false}
                animate={{ height: hoveredIndex === i ? "auto" : 0, opacity: hoveredIndex === i ? 1 : 0 }}
                className="text-sm text-muted-foreground font-light overflow-hidden"
              >
                {service.description}
              </motion.p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesCarousel;
