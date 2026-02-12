import { useState, useEffect, useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Search, MapPin, Clock, Star, Grid3X3, List, SlidersHorizontal } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppCTA from "@/components/shared/WhatsAppCTA";
import LoginModal from "@/components/shared/LoginModal";
import InquiryDrawer from "@/components/shared/InquiryDrawer";
import AnimatedSection from "@/components/shared/AnimatedSection";
import { packages, destinations } from "@/data/mock";
import { useAppStore } from "@/store/useAppStore";
import { useToast } from "@/hooks/use-toast";

const tourTypes = ["All", "Cultural", "Adventure", "Historical", "Wellness"];

const TourPackages = () => {
  const [searchParams] = useSearchParams();
  const [search, setSearch] = useState("");
  const [destination, setDestination] = useState(searchParams.get("destination") || "all");
  const [tourType, setTourType] = useState("All");
  const [sort, setSort] = useState("rating");
  const [view, setView] = useState<"grid" | "list">("grid");
  const { addToInquiry, inquiryList } = useAppStore();
  const { toast } = useToast();

  const filtered = useMemo(() => {
    let result = [...packages];
    if (destination && destination !== "all") result = result.filter(p => p.destination === destination);
    if (tourType !== "All") result = result.filter(p => p.type === tourType);
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(p => p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
    }
    if (sort === "rating") result.sort((a, b) => b.rating - a.rating);
    if (sort === "duration") result.sort((a, b) => a.duration.days - b.duration.days);
    return result;
  }, [destination, tourType, search, sort]);

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-24 pb-20">
        {/* Hero header */}
        <section className="py-12 lg:py-16 border-b border-border/50">
          <div className="container-luxury">
            <AnimatedSection>
              <p className="text-primary text-sm font-medium tracking-widest uppercase mb-3">Explore</p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold mb-8">
                Tour <span className="text-gradient-gold">Packages</span>
              </h1>
            </AnimatedSection>

            <div className="flex flex-col lg:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search packages..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-10 h-11 bg-muted border-border rounded-xl"
                />
              </div>
              <Select value={destination} onValueChange={setDestination}>
                <SelectTrigger className="w-full lg:w-48 h-11 bg-muted border-border rounded-xl">
                  <SelectValue placeholder="Destination" />
                </SelectTrigger>
                <SelectContent className="bg-card border-border">
                  <SelectItem value="all">All Destinations</SelectItem>
                  {destinations.map(d => (
                    <SelectItem key={d.id} value={d.id}>{d.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={sort} onValueChange={setSort}>
                <SelectTrigger className="w-full lg:w-40 h-11 bg-muted border-border rounded-xl">
                  <SelectValue placeholder="Sort" />
                </SelectTrigger>
                <SelectContent className="bg-card border-border">
                  <SelectItem value="rating">Popular</SelectItem>
                  <SelectItem value="duration">Duration</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center justify-between mt-6">
              <div className="flex gap-2 flex-wrap">
                {tourTypes.map(t => (
                  <button
                    key={t}
                    onClick={() => setTourType(t)}
                    className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                      tourType === t
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
              <div className="hidden sm:flex gap-1">
                <button onClick={() => setView("grid")} className={`p-2 rounded-lg ${view === "grid" ? "text-primary" : "text-muted-foreground"}`} aria-label="Grid view">
                  <Grid3X3 className="h-4 w-4" />
                </button>
                <button onClick={() => setView("list")} className={`p-2 rounded-lg ${view === "list" ? "text-primary" : "text-muted-foreground"}`} aria-label="List view">
                  <List className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Results */}
        <section className="py-10">
          <div className="container-luxury">
            <p className="text-sm text-muted-foreground mb-6">{filtered.length} packages found</p>
            <div className={view === "grid" ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" : "flex flex-col gap-4"}>
              {filtered.map((pkg, i) => (
                <motion.div
                  key={pkg.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className={`group rounded-2xl border border-border bg-card overflow-hidden card-hover sheen ${view === "list" ? "flex" : ""}`}
                >
                  <div className={`relative overflow-hidden ${view === "list" ? "w-64 shrink-0" : "h-52"}`}>
                    <img src={pkg.image} alt={pkg.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                    <div className="absolute top-3 right-3 bg-card/80 backdrop-blur px-2 py-1 rounded-lg text-xs font-medium flex items-center gap-1">
                      <Star className="h-3 w-3 text-primary fill-current" /> {pkg.rating}
                    </div>
                  </div>
                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                      <MapPin className="h-3.5 w-3.5 text-primary" />
                      {destinations.find(d => d.id === pkg.destination)?.name}
                      <span className="mx-1">·</span>
                      <Clock className="h-3.5 w-3.5" />
                      {pkg.duration.nights}N / {pkg.duration.days}D
                    </div>
                    <h3 className="text-lg font-serif font-bold mb-2 group-hover:text-primary transition-colors">{pkg.title}</h3>
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {pkg.highlights.slice(0, 3).map(h => (
                        <Badge key={h} variant="secondary" className="text-xs bg-muted text-muted-foreground border-0">{h}</Badge>
                      ))}
                    </div>
                    <div className="mt-auto flex items-center justify-between pt-3 border-t border-border/50">
                      <span className="text-sm font-semibold text-primary">{pkg.priceRange}</span>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="border-border text-xs"
                          onClick={() => {
                            addToInquiry(pkg);
                            toast({ title: "Added!", description: `${pkg.title} added to inquiry list.` });
                          }}
                          disabled={inquiryList.some(p => p.id === pkg.id)}
                        >
                          {inquiryList.some(p => p.id === pkg.id) ? "Added" : "Add to Inquiry"}
                        </Button>
                        <Link to={`/tour-packages/${pkg.id}`}>
                          <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90 text-xs">Details</Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
            {filtered.length === 0 && (
              <div className="text-center py-20">
                <p className="text-xl font-serif text-muted-foreground">No packages found matching your filters.</p>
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

export default TourPackages;
