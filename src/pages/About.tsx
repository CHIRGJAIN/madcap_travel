import { motion } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppCTA from "@/components/shared/WhatsAppCTA";
import LoginModal from "@/components/shared/LoginModal";
import InquiryDrawer from "@/components/shared/InquiryDrawer";
import AnimatedSection from "@/components/shared/AnimatedSection";
import StatCounter from "@/components/shared/StatCounter";
import { Globe, User, Headphones, CalendarCheck } from "lucide-react";

const values = [
  { icon: Globe, title: "Global Expertise", description: "Deep knowledge of 69+ countries with trusted local partners ensuring authentic, premium experiences in every destination." },
  { icon: User, title: "Personalized Services", description: "Every journey is crafted around your preferences, interests, and travel style. No two itineraries are ever the same." },
  { icon: Headphones, title: "Dedicated CRM Support", description: "Your personal travel consultant is available 24/7 before, during, and after your trip. Always just a call away." },
  { icon: CalendarCheck, title: "Seamless Planning", description: "From visa processing to airport transfers and local guides, every detail is meticulously arranged so you can simply enjoy." },
];

const About = () => (
  <div className="min-h-screen">
    <Navbar />
    <main className="pt-24 pb-20">
      {/* Hero */}
      <section className="py-16 lg:py-24">
        <div className="container-luxury">
          <AnimatedSection className="max-w-3xl">
            <p className="text-primary text-sm font-medium tracking-widest uppercase mb-3">About Us</p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold leading-tight mb-6">
              Luxury Holidays &{" "}
              <span className="text-gradient-gold">Business Travel</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              For over four decades, Vacations Madcap has been the trusted partner for discerning travellers
              seeking extraordinary experiences. From intimate honeymoon getaways to grand corporate events,
              we craft journeys that inspire, delight, and create lasting memories.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 section-light">
        <div className="container-luxury">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <StatCounter value={43} suffix=" Yrs" label="of Excellence" />
            <StatCounter value={69} label="Countries Covered" />
            <StatCounter value={159000} label="Happy Travellers" />
            <StatCounter value={100} suffix="+" label="Corporate Partners" />
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 lg:py-28">
        <div className="container-luxury">
          <AnimatedSection className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-serif font-bold">
              Our <span className="text-gradient-gold">Values</span>
            </h2>
          </AnimatedSection>
          <div className="grid sm:grid-cols-2 gap-8">
            {values.map((val, i) => (
              <motion.div
                key={val.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 rounded-2xl border border-border bg-card"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <val.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-serif font-bold mb-2">{val.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{val.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 section-light">
        <div className="container-luxury">
          <AnimatedSection className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-serif font-bold" style={{ color: "hsl(var(--section-light-fg))" }}>
              Meet the <span className="text-gradient-gold">Team</span>
            </h2>
          </AnimatedSection>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {["Arjun Mehta", "Priya Kapoor", "David Chen", "Sarah Williams"].map((name, i) => (
              <motion.div
                key={name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="w-24 h-24 mx-auto rounded-full mb-4 flex items-center justify-center text-3xl" style={{ background: "hsl(var(--gold) / 0.1)" }}>
                  {name.split(" ").map(n => n[0]).join("")}
                </div>
                <h4 className="font-semibold font-sans text-sm" style={{ color: "hsl(var(--section-light-fg))" }}>{name}</h4>
                <p className="text-xs" style={{ color: "hsl(222 15% 50%)" }}>
                  {["Founder & CEO", "Head of Operations", "Lead Consultant", "Marketing Director"][i]}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
    <Footer />
    <WhatsAppCTA />
    <LoginModal />
    <InquiryDrawer />
  </div>
);

export default About;
