import { motion } from "framer-motion";
import { Star } from "lucide-react";

const reviews = [
  {
    name: "María González",
    role: "CEO, RetailPro",
    text: "Atlas System transformó completamente nuestra operación. Su equipo entendió nuestras necesidades desde el primer día y entregaron una solución que superó todas nuestras expectativas.",
    rating: 5,
  },
  {
    name: "Carlos Mendoza",
    role: "CTO, EduTech",
    text: "La plataforma de e-learning que desarrollaron es extraordinaria. 50,000 estudiantes la usan diariamente sin problemas. Profesionalismo de primer nivel.",
    rating: 5,
  },
  {
    name: "Ana Ramírez",
    role: "Directora de Operaciones, FinFlow",
    text: "Desde que implementamos el dashboard de Atlas, nuestra productividad se duplicó. Son verdaderos socios tecnológicos comprometidos con nuestro éxito.",
    rating: 5,
  },
];

const ReviewsSection = () => {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-accent text-sm font-medium tracking-[0.2em] uppercase mb-3">Testimonios</p>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Lo que Dicen de Nuestro{" "}
            <span className="text-gradient">Compromiso</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {reviews.map((review, i) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="glass rounded-xl p-8 hover:border-accent/30 transition-all duration-300"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: review.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-sm text-muted-foreground font-light leading-relaxed mb-6">
                "{review.text}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center font-heading font-bold text-accent text-sm">
                  {review.name[0]}
                </div>
                <div>
                  <p className="text-sm font-semibold">{review.name}</p>
                  <p className="text-xs text-muted-foreground">{review.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
