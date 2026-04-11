import { motion } from "framer-motion";
import { TrendingUp, ShoppingCart, GraduationCap, BarChart3, Shield } from "lucide-react";

const projects = [
  {
    icon: ShoppingCart,
    title: "Optimización de Inventario",
    industry: "Retail Global",
    impact: "+30% Eficiencia",
    description: "Sistema integral de gestión de inventario en tiempo real para cadena de retail con 200+ sucursales.",
  },
  {
    icon: GraduationCap,
    title: "Plataforma E-learning",
    industry: "Universidad Líder",
    impact: "50K+ Usuarios",
    description: "Plataforma educativa interactiva con IA adaptativa y análisis de rendimiento estudiantil.",
  },
  {
    icon: BarChart3,
    title: "Dashboard Financiero",
    industry: "Fintech",
    impact: "2x Productividad",
    description: "Panel analítico con visualización de datos en tiempo real y predicciones basadas en machine learning.",
  },
  {
    icon: Shield,
    title: "Sistema de Seguridad IoT",
    industry: "Smart Buildings",
    impact: "99.9% Uptime",
    description: "Plataforma de monitoreo y control de seguridad para edificios inteligentes con sensores IoT.",
  },
];

const ProjectsSection = () => {
  return (
    <section id="proyectos" className="py-24 section-light">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-accent text-sm font-medium tracking-[0.2em] uppercase mb-3">Proyectos</p>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Nuestra Huella Digital
          </h2>
          <p className="text-section-light-foreground/60 max-w-xl mx-auto font-light">
            Proyectos que hacen la diferencia.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group bg-background rounded-xl p-8 border border-border hover:border-accent/50 transition-all duration-300 hover:shadow-xl hover:shadow-accent/5"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                  <project.icon className="w-6 h-6 text-accent" />
                </div>
                <div className="flex items-center gap-1.5 bg-accent/10 text-accent px-3 py-1.5 rounded-full text-xs font-semibold">
                  <TrendingUp className="w-3 h-3" />
                  {project.impact}
                </div>
              </div>
              <h3 className="font-heading font-semibold text-xl mb-1 text-foreground">{project.title}</h3>
              <p className="text-accent text-sm font-medium mb-3">{project.industry}</p>
              <p className="text-muted-foreground text-sm font-light leading-relaxed">{project.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
