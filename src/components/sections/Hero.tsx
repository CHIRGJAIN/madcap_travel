import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowDown, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import StatCounter from "@/components/shared/StatCounter";

const circleImages = [
  "/images/indonesia.jpg",
  "/images/vietnam.jpg",
  "/images/switzerland.jpg",
  "/images/japan.jpg",
  "/images/india.jpg",
  "/images/australia.jpg",
];

const Hero = () => {
  const [activeCircleImage, setActiveCircleImage] = useState(0);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActiveCircleImage((current) => (current + 1) % circleImages.length);
    }, 3500);

    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="/images/hero.jpg"
          alt="Luxury tropical resort at sunset"
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/70 to-background/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/30" />
      </div>

      <div className="container-luxury relative z-10 pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-primary font-medium tracking-widest uppercase text-sm mb-4"
            >
              Your Personal Travel Agent
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-serif font-bold leading-[1.1] mb-6"
            >
              Luxury{" "}
              <span className="text-gradient-gold">International</span>{" "}
              Holiday Experiences
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="text-lg text-muted-foreground max-w-lg mb-8 leading-relaxed"
            >
              Worldwide Holiday Packages & Business Travel - crafted with 43 years
              of excellence for discerning travellers.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="flex flex-wrap gap-4 mb-12"
            >
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 glow-gold text-base px-8 h-12 rounded-xl"
                onClick={() =>
                  document
                    .getElementById("destinations")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Discover More
                <ArrowDown className="ml-2 h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-foreground/20 text-foreground hover:bg-foreground/5 text-base px-8 h-12 rounded-xl"
                onClick={() => {}}
              >
                <Play className="mr-2 h-4 w-4" />
                Watch Tour
              </Button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.6 }}
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4"
            >
              <StatCounter value={43} suffix=" Yrs" label="of Excellence" />
              <StatCounter value={159000} prefix="" label="Happy Travellers" />
              <StatCounter value={100} suffix="+" label="Corporates" />
              <StatCounter value={69} label="Countries" />
              <StatCounter value={100000} suffix="+" label="Curated Packages" />
            </motion.div>
          </div>

          {/* Right - decorative */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="hidden lg:flex items-center justify-center"
          >
            <div className="relative w-96 h-96">
              <div className="absolute inset-0 rounded-full border border-primary/20 animate-[spin_30s_linear_infinite]" />
              <div className="absolute inset-8 rounded-full border border-primary/10 animate-[spin_25s_linear_infinite_reverse]" />
              <div className="absolute inset-16 rounded-full border border-teal/20 animate-[spin_20s_linear_infinite]" />

              <div className="absolute inset-24 rounded-full overflow-hidden border border-white/20 shadow-[0_0_40px_rgba(0,0,0,0.35)]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={circleImages[activeCircleImage]}
                    src={circleImages[activeCircleImage]}
                    alt="Featured travel destination"
                    className="absolute inset-0 w-full h-full object-cover"
                    initial={{ opacity: 0, scale: 1.08 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.03 }}
                    transition={{ duration: 1.1, ease: "easeInOut" }}
                  />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-tr from-background/35 via-transparent to-primary/20" />
              </div>

              {/* Glowing dots */}
              <motion.div
                className="absolute inset-0"
                animate={{ rotate: 360 }}
                transition={{ duration: 22, ease: "linear", repeat: Infinity }}
              >
                {[0, 60, 120, 180, 240, 300].map((deg) => (
                  <div
                    key={deg}
                    className="absolute w-2.5 h-2.5 rounded-full bg-primary glow-gold"
                    style={{
                      top: `${50 - 45 * Math.cos((deg * Math.PI) / 180)}%`,
                      left: `${50 + 45 * Math.sin((deg * Math.PI) / 180)}%`,
                    }}
                  />
                ))}
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
