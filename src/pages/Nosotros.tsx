import { motion } from "framer-motion";
import { Target, Heart, Award, Lightbulb } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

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

const Nosotros = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-16">
        <section className="py-12 md:py-20 section-light">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-16"
            >
              <p className="text-accent text-sm font-medium tracking-[0.2em] uppercase mb-3">Conócenos</p>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 font-heading">
                Conectando Personas y <span className="text-accent text-transparent bg-clip-text bg-gradient-to-r from-accent to-accent/60">Tecnología</span>
              </h1>
              <p className="text-section-light-foreground/60 max-w-2xl mx-auto font-light text-lg">
                Nuestra misión: <strong className="font-semibold">Innovar para simplificar.</strong> Transformamos ideas complejas en soluciones digitales elegantes y eficientes.
              </p>
            </motion.div>

            {/* Timeline */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="mb-24"
            >
              <h3 className="text-2xl font-heading font-semibold text-center mb-12 text-section-light-foreground">Nuestra Trayectoria</h3>
              <div className="flex flex-wrap justify-center gap-4 md:gap-0 max-w-5xl mx-auto">
                {timeline.map((item, i) => (
                  <motion.div
                    key={item.year}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.15 }}
                    className="flex flex-col items-center flex-1 min-w-[140px] relative"
                  >
                    {i < timeline.length - 1 && (
                      <div className="hidden md:block absolute top-6 left-1/2 w-full h-px border-t border-dashed border-accent/40" />
                    )}
                    <div className="w-12 h-12 rounded-xl bg-accent/10 shadow-[0_0_15px_rgba(var(--accent),0.2)] flex items-center justify-center z-10 mb-4 border border-accent/30 backdrop-blur-sm hover:scale-110 transition-transform">
                      <span className="text-accent text-sm font-bold">{item.year}</span>
                    </div>
                    <p className="text-sm text-section-light-foreground/80 text-center font-medium max-w-[150px]">{item.event}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Values */}
            <div className="mt-20">
              <h3 className="text-2xl font-heading font-semibold text-center mb-12 text-section-light-foreground">Nuestros Valores Fundamentales</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
                {values.map((value, i) => (
                  <motion.div
                    key={value.title}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-card rounded-2xl p-8 text-center shadow-lg border border-border/50 hover:border-accent hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:-translate-y-2 transition-all duration-300 group relative overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto mb-6 group-hover:bg-accent group-hover:text-white transition-all duration-300 shadow-inner relative z-10">
                      <value.icon className="w-8 h-8 text-accent group-hover:text-white transition-colors" />
                    </div>
                    <h3 className="font-heading text-xl font-bold mb-3 text-card-foreground relative z-10">{value.title}</h3>
                    <p className="text-muted-foreground font-light leading-relaxed relative z-10">{value.text}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Nosotros;
