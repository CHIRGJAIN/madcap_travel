import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, Clock, Star, Sun, ChevronRight, Check, X, MessageCircle } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppCTA from "@/components/shared/WhatsAppCTA";
import LoginModal from "@/components/shared/LoginModal";
import InquiryDrawer from "@/components/shared/InquiryDrawer";
import { packages, destinations } from "@/data/mock";
import { useAppStore } from "@/store/useAppStore";
import { useToast } from "@/hooks/use-toast";

const TourPackageDetail = () => {
  const { id } = useParams<{ id: string }>();
  const pkg = packages.find(p => p.id === id);
  const { addToInquiry, inquiryList } = useAppStore();
  const { toast } = useToast();

  if (!pkg) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-serif mb-4">Package not found</h1>
          <Link to="/tour-packages" className="text-primary">← Back to packages</Link>
        </div>
      </div>
    );
  }

  const dest = destinations.find(d => d.id === pkg.destination);
  const similar = packages.filter(p => p.id !== pkg.id && p.destination === pkg.destination).slice(0, 3);
  const inInquiry = inquiryList.some(p => p.id === pkg.id);

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-20">
        {/* Hero */}
        <section className="relative h-72 sm:h-96 overflow-hidden">
          <img src={pkg.image} alt={pkg.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 container-luxury pb-8">
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
              <Link to="/tour-packages" className="hover:text-primary transition-colors">Packages</Link>
              <ChevronRight className="h-3 w-3" />
              <span className="text-foreground">{pkg.title}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold">{pkg.title}</h1>
          </div>
        </section>

        <section className="py-10">
          <div className="container-luxury">
            <div className="grid lg:grid-cols-3 gap-10">
              {/* Main content */}
              <div className="lg:col-span-2">
                {/* Quick facts */}
                <div className="flex flex-wrap gap-4 mb-8">
                  {[
                    { icon: Clock, label: `${pkg.duration.nights}N / ${pkg.duration.days}D` },
                    { icon: MapPin, label: dest?.name || pkg.destination },
                    { icon: Star, label: `${pkg.rating} Rating` },
                    { icon: Sun, label: `Best: ${pkg.bestSeason}` },
                  ].map((fact) => (
                    <div key={fact.label} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-muted text-sm">
                      <fact.icon className="h-4 w-4 text-primary" />
                      <span>{fact.label}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2 mb-8">
                  {pkg.tags.map(tag => (
                    <Badge key={tag} className="bg-primary/10 text-primary border-0">{tag}</Badge>
                  ))}
                </div>

                <Tabs defaultValue="overview" className="w-full">
                  <TabsList className="bg-muted w-full justify-start flex-wrap h-auto gap-1 p-1">
                    <TabsTrigger value="overview">Overview</TabsTrigger>
                    <TabsTrigger value="itinerary">Itinerary</TabsTrigger>
                    <TabsTrigger value="inclusions">Inclusions</TabsTrigger>
                  </TabsList>
                  <TabsContent value="overview" className="mt-6">
                    <p className="text-muted-foreground leading-relaxed">{pkg.description}</p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {pkg.highlights.map(h => (
                        <Badge key={h} variant="outline" className="border-border">{h}</Badge>
                      ))}
                    </div>
                  </TabsContent>
                  <TabsContent value="itinerary" className="mt-6">
                    <Accordion type="single" collapsible className="w-full">
                      {pkg.itinerary.map((day) => (
                        <AccordionItem key={day.day} value={`day-${day.day}`} className="border-border">
                          <AccordionTrigger className="hover:text-primary">
                            <span className="flex items-center gap-3">
                              <span className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">{day.day}</span>
                              {day.title}
                            </span>
                          </AccordionTrigger>
                          <AccordionContent className="text-muted-foreground pl-11">{day.description}</AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </TabsContent>
                  <TabsContent value="inclusions" className="mt-6">
                    <div className="grid sm:grid-cols-2 gap-8">
                      <div>
                        <h3 className="font-serif font-bold text-lg mb-4 text-secondary">Inclusions</h3>
                        <ul className="space-y-2">
                          {pkg.inclusions.map(item => (
                            <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                              <Check className="h-4 w-4 text-secondary shrink-0 mt-0.5" /> {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h3 className="font-serif font-bold text-lg mb-4 text-destructive">Exclusions</h3>
                        <ul className="space-y-2">
                          {pkg.exclusions.map(item => (
                            <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                              <X className="h-4 w-4 text-destructive shrink-0 mt-0.5" /> {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              </div>

              {/* Sidebar */}
              <div>
                <div className="sticky top-24 rounded-2xl border border-border bg-card p-6 space-y-5">
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground">Starting from</p>
                    <p className="text-2xl font-serif font-bold text-primary">{pkg.priceRange}</p>
                    <p className="text-xs text-muted-foreground">per person</p>
                  </div>
                  <Button
                    className="w-full bg-[#25D366] hover:bg-[#25D366]/90 text-foreground gap-2"
                    onClick={() => toast({ title: "WhatsApp", description: "Opening WhatsApp with your inquiry..." })}
                  >
                    <MessageCircle className="h-4 w-4" /> Request Quote on WhatsApp
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full border-primary text-primary hover:bg-primary/10"
                    onClick={() => {
                      addToInquiry(pkg);
                      toast({ title: inInquiry ? "Already added" : "Added!", description: `${pkg.title} is in your inquiry list.` });
                    }}
                    disabled={inInquiry}
                  >
                    {inInquiry ? "In Inquiry List" : "Send Inquiry"}
                  </Button>
                </div>
              </div>
            </div>

            {/* Similar packages */}
            {similar.length > 0 && (
              <div className="mt-20">
                <h2 className="text-2xl font-serif font-bold mb-8">Similar <span className="text-gradient-gold">Packages</span></h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {similar.map(s => (
                    <Link key={s.id} to={`/tour-packages/${s.id}`} className="group rounded-2xl border border-border bg-card overflow-hidden card-hover">
                      <div className="h-40 overflow-hidden">
                        <img src={s.image} alt={s.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                      </div>
                      <div className="p-4">
                        <h3 className="font-serif font-bold group-hover:text-primary transition-colors">{s.title}</h3>
                        <p className="text-sm text-muted-foreground">{s.duration.nights}N / {s.duration.days}D · {s.priceRange}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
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

export default TourPackageDetail;
