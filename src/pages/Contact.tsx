import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Phone, Mail, MapPin, Clock, Send, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppCTA from "@/components/shared/WhatsAppCTA";
import LoginModal from "@/components/shared/LoginModal";
import InquiryDrawer from "@/components/shared/InquiryDrawer";
import AnimatedSection from "@/components/shared/AnimatedSection";
import { submitContactForm } from "@/lib/api";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  phone: z.string().trim().min(6, "Phone is required").max(20),
  message: z.string().trim().min(1, "Message is required").max(1000),
});

type ContactForm = z.infer<typeof contactSchema>;

const contactInfo = [
  { icon: Phone, label: "Phone", value: "+91 12345 67890" },
  { icon: Mail, label: "Email", value: "hello@vacationsmadcap.com" },
  { icon: MapPin, label: "Address", value: "123 Travel Plaza, Connaught Place, New Delhi 110001" },
  { icon: Clock, label: "Hours", value: "Mon – Sat: 9:00 AM – 7:00 PM" },
];

const Contact = () => {
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const { register, handleSubmit, reset, formState: { errors } } = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactForm) => {
    setLoading(true);
    await submitContactForm(data as unknown as Record<string, string>);
    setLoading(false);
    reset();
    toast({ title: "Message Sent!", description: "We'll get back to you within 24 hours." });
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-24 pb-20">
        <section className="py-12 lg:py-16">
          <div className="container-luxury">
            <AnimatedSection className="max-w-2xl mb-12">
              <p className="text-primary text-sm font-medium tracking-widest uppercase mb-3">Get in Touch</p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold mb-4">
                Contact <span className="text-gradient-gold">Us</span>
              </h1>
              <p className="text-muted-foreground">Have a question or ready to plan your dream holiday? We'd love to hear from you.</p>
            </AnimatedSection>

            <div className="grid lg:grid-cols-3 gap-10">
              {/* Contact info cards */}
              <div className="space-y-4">
                {contactInfo.map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="p-5 rounded-2xl border border-border bg-card flex items-start gap-4"
                  >
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <item.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm font-sans">{item.label}</p>
                      <p className="text-sm text-muted-foreground">{item.value}</p>
                    </div>
                  </motion.div>
                ))}

                <Button className="w-full bg-[#25D366] hover:bg-[#25D366]/90 text-foreground gap-2 h-12 rounded-xl mt-4">
                  <MessageCircle className="h-5 w-5" />
                  Chat on WhatsApp
                </Button>
              </div>

              {/* Form */}
              <div className="lg:col-span-2">
                <AnimatedSection>
                  <form onSubmit={handleSubmit(onSubmit)} className="p-6 sm:p-8 rounded-2xl border border-border bg-card space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name *</Label>
                        <Input id="name" {...register("name")} placeholder="John Doe" className="bg-muted border-border h-11 rounded-xl" />
                        {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email *</Label>
                        <Input id="email" type="email" {...register("email")} placeholder="you@example.com" className="bg-muted border-border h-11 rounded-xl" />
                        {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone *</Label>
                      <Input id="phone" {...register("phone")} placeholder="+91 12345 67890" className="bg-muted border-border h-11 rounded-xl" />
                      {errors.phone && <p className="text-xs text-destructive">{errors.phone.message}</p>}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="message">Message *</Label>
                      <Textarea id="message" {...register("message")} placeholder="Tell us about your dream holiday..." rows={5} className="bg-muted border-border rounded-xl resize-none" />
                      {errors.message && <p className="text-xs text-destructive">{errors.message.message}</p>}
                    </div>
                    <Button type="submit" disabled={loading} className="bg-primary text-primary-foreground hover:bg-primary/90 h-12 px-8 rounded-xl gap-2">
                      {loading ? "Sending…" : <><Send className="h-4 w-4" /> Send Message</>}
                    </Button>
                  </form>
                </AnimatedSection>
              </div>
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
};

export default Contact;
