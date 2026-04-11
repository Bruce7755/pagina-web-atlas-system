import { motion } from "framer-motion";
import { Target, Heart, Award, Lightbulb } from "lucide-react";

const values = [
  { icon: Lightbulb, title: "Innovación", text: "Buscamos soluciones creativas que rompan paradigmas." },
  { icon: Heart, title: "Pasión", text: "Cada línea de código refleja nuestro amor por la tecnología." },
  { icon: Award, title: "Calidad", text: "Estándares de excelencia en cada entrega." },
  { icon: Target, title: "Transparencia", text: "Comunicación abierta y honesta en cada proyecto." },
];

const timeline = [
  { year: "2018", event: "Fundación de Atlas System" },
  { year: "2019", event: "Primer proyecto enterprise" },
  { year: "2021", event: "Expansión a IA y Machine Learning" },
  { year: "2023", event: "100+ proyectos completados" },
  { year: "2025", event: "Presencia internacional" },
];

const AboutSection = () => {
  return (
    <section id="nosotros" className="py-24 section-light">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-accent text-sm font-medium tracking-[0.2em] uppercase mb-3">Nosotros</p>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Conectando Personas y Tecnología
          </h2>
          <p className="text-section-light-foreground/60 max-w-2xl mx-auto font-light text-lg">
            Nuestra misión: <strong className="font-semibold">Innovar para simplificar.</strong>
          </p>
        </motion.div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h3 className="text-xl font-heading font-semibold text-center mb-10 text-section-light-foreground">Nuestra Historia</h3>
          <div className="flex flex-wrap justify-center gap-4 md:gap-0 max-w-4xl mx-auto">
            {timeline.map((item, i) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center flex-1 min-w-[120px] relative"
              >
                {i < timeline.length - 1 && (
                  <div className="hidden md:block absolute top-5 left-1/2 w-full h-px bg-accent/30" />
                )}
                <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center z-10 mb-3 border-2 border-accent/40">
                  <span className="text-accent text-xs font-bold">{item.year}</span>
                </div>
                <p className="text-xs text-section-light-foreground/70 text-center font-medium max-w-[130px]">{item.event}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Values */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {values.map((value, i) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-background rounded-xl p-6 text-center border border-border hover:border-accent/40 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-accent/20 transition-colors">
                <value.icon className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-heading font-semibold mb-2 text-foreground">{value.title}</h3>
              <p className="text-sm text-muted-foreground font-light">{value.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
