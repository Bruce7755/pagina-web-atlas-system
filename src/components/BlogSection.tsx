import { motion } from "framer-motion";
import { ArrowRight, Clock } from "lucide-react";

const posts = [
  {
    title: "IA Generativa: Cómo Está Revolucionando los Negocios en 2026",
    excerpt: "Descubre cómo las empresas líderes están usando inteligencia artificial para automatizar procesos y crear experiencias únicas.",
    date: "8 Abr 2026",
    readTime: "5 min",
    tag: "Inteligencia Artificial",
  },
  {
    title: "Apps Multiplataforma: Una Sola Base de Código, Todos los Dispositivos",
    excerpt: "Las ventajas de desarrollar aplicaciones que funcionan en iOS, Android y Web desde un único proyecto.",
    date: "2 Abr 2026",
    readTime: "4 min",
    tag: "Desarrollo Móvil",
  },
  {
    title: "Ciberseguridad para PYMEs: 5 Pasos Esenciales",
    excerpt: "Protege tu empresa de amenazas digitales con estas estrategias simples pero efectivas que cualquier negocio puede implementar.",
    date: "25 Mar 2026",
    readTime: "6 min",
    tag: "Seguridad",
  },
];

const BlogSection = () => {
  return (
    <section id="blog" className="py-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-accent text-sm font-medium tracking-[0.2em] uppercase mb-3">Blog</p>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Explorando las{" "}
            <span className="text-gradient">Tendencias</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto font-light">
            Que mueven el mundo tecnológico.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {posts.map((post, i) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="glass rounded-xl overflow-hidden group cursor-pointer hover:border-accent/30 transition-all duration-300"
            >
              <div className="h-2 bg-gradient-to-r from-accent to-blue-300" />
              <div className="p-6">
                <span className="text-xs font-medium text-accent bg-accent/10 px-2.5 py-1 rounded-full">
                  {post.tag}
                </span>
                <h3 className="font-heading font-semibold text-lg mt-4 mb-3 group-hover:text-accent transition-colors leading-snug">
                  {post.title}
                </h3>
                <p className="text-sm text-muted-foreground font-light mb-4 leading-relaxed">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {post.readTime}
                  </div>
                  <span>{post.date}</span>
                </div>
                <div className="mt-4 flex items-center gap-1 text-accent text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  Leer más <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
