import { useState } from "react";
import { Send } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import AnimatedSection from "@/components/shared/AnimatedSection";
import { subscribeNewsletter } from "@/lib/api";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setLoading(true);
    await subscribeNewsletter(email);
    setLoading(false);
    setEmail("");
    toast({ title: "Subscribed!", description: "You'll receive our best travel deals and inspiration." });
  };

  return (
    <section className="py-20 lg:py-28 section-light">
      <div className="container-luxury">
        <AnimatedSection className="max-w-2xl mx-auto text-center">
          <p className="text-sm font-medium tracking-widest uppercase mb-3" style={{ color: "hsl(var(--teal))" }}>Stay Inspired</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold mb-4" style={{ color: "hsl(var(--section-light-fg))" }}>
            Get Travel Deals & Tips
          </h2>
          <p className="text-base mb-8" style={{ color: "hsl(222 15% 45%)" }}>
            Subscribe to our newsletter for exclusive offers, destination guides, and travel inspiration.
          </p>
          <form onSubmit={handleSubmit} className="flex gap-3 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1 h-12 rounded-xl border"
              style={{ background: "hsl(0 0% 100%)", borderColor: "hsl(var(--gold) / 0.2)", color: "hsl(var(--section-light-fg))" }}
            />
            <Button
              type="submit"
              disabled={loading}
              className="h-12 px-6 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90"
            >
              {loading ? "…" : <Send className="h-4 w-4" />}
            </Button>
          </form>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Newsletter;
