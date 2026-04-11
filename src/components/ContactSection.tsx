import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const services = [
  "Apps Móviles",
  "Páginas Web y Sistemas",
  "Inteligencia Artificial",
  "Juegos Digitales",
  "Software Desktop",
  "Otro",
];

const ContactSection = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", service: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "¡Mensaje enviado!",
      description: "Nos pondremos en contacto contigo pronto.",
    });
    setForm({ name: "", email: "", service: "", message: "" });
  };

  return (
    <section id="contacto" className="py-24 section-light">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-accent text-sm font-medium tracking-[0.2em] uppercase mb-3">Contacto</p>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            ¿Listo para llevar tu idea al siguiente nivel?
          </h2>
          <p className="text-section-light-foreground/60 max-w-xl mx-auto font-light">
            Tu próximo paso es digital.
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3 bg-background rounded-xl p-8 border border-border space-y-6"
          >
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Nombre</label>
              <input
                type="text"
                required
                maxLength={100}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-4 py-3 rounded-lg bg-muted border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all"
                placeholder="Tu nombre completo"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Correo</label>
              <input
                type="email"
                required
                maxLength={255}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-4 py-3 rounded-lg bg-muted border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all"
                placeholder="tu@correo.com"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Servicio de Interés</label>
              <select
                required
                value={form.service}
                onChange={(e) => setForm({ ...form, service: e.target.value })}
                className="w-full px-4 py-3 rounded-lg bg-muted border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all"
              >
                <option value="">Selecciona un servicio</option>
                {services.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Mensaje</label>
              <textarea
                required
                maxLength={1000}
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full px-4 py-3 rounded-lg bg-muted border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all resize-none"
                placeholder="Cuéntanos sobre tu proyecto..."
              />
            </div>
            <Button type="submit" variant="hero" size="lg" className="w-full gap-2">
              <Send className="w-4 h-4" />
              Enviar Mensaje
            </Button>
          </motion.form>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-8"
          >
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                <Mail className="w-5 h-5 text-accent" />
              </div>
              <div>
                <p className="font-medium text-section-light-foreground text-sm">Correo</p>
                <p className="text-section-light-foreground/60 text-sm">contacto@atlassystem.com</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                <Phone className="w-5 h-5 text-accent" />
              </div>
              <div>
                <p className="font-medium text-section-light-foreground text-sm">Teléfono</p>
                <p className="text-section-light-foreground/60 text-sm">+1 (555) 123-4567</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5 text-accent" />
              </div>
              <div>
                <p className="font-medium text-section-light-foreground text-sm">Oficina</p>
                <p className="text-section-light-foreground/60 text-sm">Ciudad de México, MX</p>
              </div>
            </div>

            {/* Map placeholder */}
            <div className="rounded-xl overflow-hidden border border-border h-48 bg-background flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-8 h-8 text-accent/40 mx-auto mb-2" />
                <p className="text-xs text-muted-foreground">Mapa de ubicación</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
