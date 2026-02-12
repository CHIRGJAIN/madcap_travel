import { Globe, User, Headphones, CalendarCheck, Shield, Sparkles } from "lucide-react";
import AnimatedSection from "@/components/shared/AnimatedSection";
import { motion } from "framer-motion";

const features = [
  { icon: Globe, title: "Global Expertise", description: "In-depth knowledge of 69+ countries with trusted local partners worldwide." },
  { icon: User, title: "Personalized Services", description: "Every itinerary is tailored to your preferences, pace, and travel style." },
  { icon: Headphones, title: "Dedicated CRM Support", description: "24/7 personal consultant available before, during, and after your trip." },
  { icon: CalendarCheck, title: "Seamless Planning", description: "From visa processing to airport transfers — we handle every detail." },
];

const chips = [
  { icon: Shield, text: "Best Support 24/7" },
  { icon: Sparkles, text: "Ultimate Tour Flexibility" },
];

const WhyChooseUs = () => (
  <section className="py-20 lg:py-28 section-light">
    <div className="container-luxury">
      <div className="grid lg:grid-cols-2 gap-14 items-center">
        <div>
          <AnimatedSection>
            <p className="text-sm font-medium tracking-widest uppercase mb-3" style={{ color: "hsl(var(--teal))" }}>
              Why Choose Us
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold leading-tight mb-6" style={{ color: "hsl(var(--section-light-fg))" }}>
              Tailored & bespoke services for{" "}
              <span className="text-gradient-gold">unforgettable</span> journeys
            </h2>
          </AnimatedSection>

          <div className="space-y-6">
            {features.map((feat, i) => (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="flex gap-4"
              >
                <div className="shrink-0 w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: "hsl(var(--gold) / 0.1)" }}>
                  <feat.icon className="h-6 w-6" style={{ color: "hsl(var(--gold))" }} />
                </div>
                <div>
                  <h3 className="font-semibold font-sans text-base mb-1" style={{ color: "hsl(var(--section-light-fg))" }}>{feat.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: "hsl(222 15% 45%)" }}>{feat.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <AnimatedSection delay={0.4} className="flex flex-wrap gap-3 mt-8">
            {chips.map((chip) => (
              <span
                key={chip.text}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border"
                style={{ borderColor: "hsl(var(--teal) / 0.3)", color: "hsl(var(--teal))", background: "hsl(var(--teal) / 0.05)" }}
              >
                <chip.icon className="h-4 w-4" />
                {chip.text}
              </span>
            ))}
          </AnimatedSection>
        </div>

        <AnimatedSection delay={0.2} className="hidden lg:block">
          <div className="relative">
            <div className="w-full aspect-square rounded-3xl overflow-hidden" style={{ background: "linear-gradient(135deg, hsl(var(--gold) / 0.08), hsl(var(--teal) / 0.08))" }}>
              <div className="w-full h-full flex items-center justify-center">
                <div className="text-center space-y-4">
                  <div className="text-8xl">✈️</div>
                  <div className="text-6xl animate-float" style={{ animationDelay: "0.5s" }}>🧳</div>
                  <div className="text-4xl animate-float" style={{ animationDelay: "1s" }}>🎫</div>
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </div>
  </section>
);

export default WhyChooseUs;
