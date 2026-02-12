import { Plane, Globe, Headphones, FileCheck, Map, Briefcase } from "lucide-react";
import { motion } from "framer-motion";
import AnimatedSection from "@/components/shared/AnimatedSection";
import { services } from "@/data/mock";

const iconMap: Record<string, React.ElementType> = {
  Plane, Globe, Headphones, FileCheck, Map, Briefcase,
};

const Services = () => (
  <section className="py-20 lg:py-28">
    <div className="container-luxury">
      <AnimatedSection className="text-center mb-14">
        <p className="text-primary text-sm font-medium tracking-widest uppercase mb-3">What We Offer</p>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold">
          Our <span className="text-gradient-gold">Services</span>
        </h2>
      </AnimatedSection>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((svc, i) => {
          const Icon = iconMap[svc.icon] || Globe;
          return (
            <motion.div
              key={svc.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="group p-6 rounded-2xl border border-border bg-card card-hover sheen"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <Icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-serif font-bold mb-2">{svc.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{svc.description}</p>
            </motion.div>
          );
        })}
      </div>
    </div>
  </section>
);

export default Services;
