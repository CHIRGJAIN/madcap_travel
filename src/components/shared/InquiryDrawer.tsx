import { useAppStore } from "@/store/useAppStore";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { X, MessageCircle } from "lucide-react";

const InquiryDrawer = () => {
  const { inquiryDrawerOpen, setInquiryDrawerOpen, inquiryList, removeFromInquiry, clearInquiry } = useAppStore();

  return (
    <Sheet open={inquiryDrawerOpen} onOpenChange={setInquiryDrawerOpen}>
      <SheetContent className="bg-card border-border w-full sm:max-w-md">
        <SheetHeader>
          <SheetTitle className="text-xl font-serif text-gradient-gold">Your Inquiry List</SheetTitle>
        </SheetHeader>
        <div className="mt-6 flex flex-col gap-4 flex-1">
          {inquiryList.length === 0 ? (
            <p className="text-muted-foreground text-sm">No packages added yet. Browse our tours and add packages you're interested in.</p>
          ) : (
            <>
              {inquiryList.map((pkg) => (
                <div key={pkg.id} className="flex items-start gap-3 p-3 rounded-xl bg-muted/50 border border-border/50">
                  <img src={pkg.image} alt={pkg.title} className="w-16 h-16 rounded-lg object-cover" />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-sm truncate">{pkg.title}</h4>
                    <p className="text-xs text-muted-foreground">{pkg.duration.nights}N / {pkg.duration.days}D</p>
                    <p className="text-xs text-primary font-medium">{pkg.priceRange}</p>
                  </div>
                  <button onClick={() => removeFromInquiry(pkg.id)} className="text-muted-foreground hover:text-destructive" aria-label="Remove">
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ))}
              <div className="mt-auto space-y-3 pt-4 border-t border-border/50">
                <Button className="w-full bg-[#25D366] hover:bg-[#25D366]/90 text-foreground gap-2">
                  <MessageCircle className="h-4 w-4" />
                  Send Inquiry on WhatsApp
                </Button>
                <Button variant="outline" className="w-full border-border" onClick={clearInquiry}>
                  Clear All
                </Button>
              </div>
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default InquiryDrawer;
