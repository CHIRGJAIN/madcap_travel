import useEmblaCarousel from "embla-carousel-react";
import { useCallback } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { motion } from "framer-motion";
import AnimatedSection from "@/components/shared/AnimatedSection";
import { testimonials } from "@/data/mock";

const Testimonials = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" });
  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <section className="py-20 lg:py-28 section-light">
      <div className="container-luxury">
        <AnimatedSection className="text-center mb-14">
          <p className="text-sm font-medium tracking-widest uppercase mb-3" style={{ color: "hsl(var(--teal))" }}>Testimonials</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold" style={{ color: "hsl(var(--section-light-fg))" }}>
            Google Review Rating <span className="text-gradient-gold">4.8</span>
          </h2>
          <div className="flex items-center justify-center gap-1 mt-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-6 w-6 fill-current" style={{ color: "hsl(var(--gold))" }} />
            ))}
          </div>
        </AnimatedSection>

        <div className="relative">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex gap-6">
              {testimonials.map((t, i) => (
                <motion.div
                  key={t.id}
                  className="min-w-0 flex-[0_0_90%] sm:flex-[0_0_48%] lg:flex-[0_0_33%]"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                >
                  <div className="h-full p-6 rounded-2xl border" style={{ background: "hsl(0 0% 100%)", borderColor: "hsl(var(--gold) / 0.1)" }}>
                    <div className="flex gap-1 mb-4">
                      {[...Array(t.rating)].map((_, j) => (
                        <Star key={j} className="h-4 w-4 fill-current" style={{ color: "hsl(var(--gold))" }} />
                      ))}
                    </div>
                    <p className="text-sm leading-relaxed mb-4" style={{ color: "hsl(222 15% 30%)" }}>"{t.quote}"</p>
                    <div className="border-t pt-4" style={{ borderColor: "hsl(var(--gold) / 0.1)" }}>
                      <p className="font-semibold text-sm font-sans" style={{ color: "hsl(var(--section-light-fg))" }}>{t.name}</p>
                      <p className="text-xs" style={{ color: "hsl(222 15% 50%)" }}>{t.destination}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          <div className="flex justify-center gap-2 mt-8">
            <button onClick={scrollPrev} className="w-10 h-10 rounded-full border flex items-center justify-center transition-colors" style={{ borderColor: "hsl(var(--gold) / 0.3)" }} aria-label="Previous">
              <ChevronLeft className="h-5 w-5" style={{ color: "hsl(var(--section-light-fg))" }} />
            </button>
            <button onClick={scrollNext} className="w-10 h-10 rounded-full border flex items-center justify-center transition-colors" style={{ borderColor: "hsl(var(--gold) / 0.3)" }} aria-label="Next">
              <ChevronRight className="h-5 w-5" style={{ color: "hsl(var(--section-light-fg))" }} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
