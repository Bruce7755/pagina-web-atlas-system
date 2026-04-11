import { motion } from "framer-motion";

const clients = [
  "TechCorp", "GlobalRetail", "EduPlatform", "FinServe", "SmartBuild",
  "DataFlow", "CloudNine", "SecureNet", "InnoTech", "DigiPrime",
];

const ClientsSection = () => {
  return (
    <section className="py-20 overflow-hidden">
      <div className="container mx-auto px-4 mb-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-muted-foreground text-sm font-medium tracking-[0.2em] uppercase">
            Socios Tecnológicos en el Crecimiento
          </p>
        </motion.div>
      </div>

      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-background to-transparent z-10" />
        <div className="flex animate-slide-logos">
          {[...clients, ...clients].map((client, i) => (
            <div
              key={`${client}-${i}`}
              className="flex-shrink-0 mx-10 flex items-center justify-center h-16 px-8 rounded-lg border border-border/30 hover:border-accent/40 transition-all duration-300 group cursor-pointer"
            >
              <span className="font-heading text-lg font-semibold text-muted-foreground/40 group-hover:text-foreground transition-colors duration-300 whitespace-nowrap">
                {client}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientsSection;
