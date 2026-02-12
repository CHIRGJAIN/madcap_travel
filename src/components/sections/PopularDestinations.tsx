import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import AnimatedSection from "@/components/shared/AnimatedSection";
import { destinations } from "@/data/mock";

const PopularDestinations = () => (
  <section id="destinations" className="py-20 lg:py-28">
    <div className="container-luxury">
      <AnimatedSection className="text-center mb-14">
        <p className="text-primary text-sm font-medium tracking-widest uppercase mb-3">Explore the World</p>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold">
          Popular Destinations of <span className="text-gradient-gold">2024</span>
        </h2>
      </AnimatedSection>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {destinations.map((dest, i) => (
          <motion.div
            key={dest.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.6 }}
          >
            <Link
              to={`/tour-packages?destination=${dest.id}`}
              className="group block relative h-80 rounded-2xl overflow-hidden card-hover sheen"
            >
              <img
                src={dest.image}
                alt={dest.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="flex items-center gap-2 mb-1">
                  <MapPin className="h-4 w-4 text-primary" />
                  <span className="text-xs text-primary font-medium">{dest.tourCount} Tours</span>
                </div>
                <h3 className="text-xl font-serif font-bold text-foreground">{dest.name}</h3>
                <p className="text-sm text-muted-foreground">{dest.description}</p>
              </div>
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-background/40">
                <span className="bg-primary text-primary-foreground px-6 py-2.5 rounded-xl text-sm font-medium">
                  View Packages
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      <AnimatedSection className="text-center mt-12">
        <Link
          to="/tour-packages"
          className="inline-flex items-center gap-2 text-primary font-medium hover:text-primary/80 transition-colors text-lg"
        >
          View All Packages →
        </Link>
      </AnimatedSection>
    </div>
  </section>
);

export default PopularDestinations;
