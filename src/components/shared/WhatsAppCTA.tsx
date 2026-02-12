import { MessageCircle } from "lucide-react";

const WhatsAppCTA = () => (
  <a
    href="https://wa.me/911234567890?text=Hi%2C%20I%27m%20interested%20in%20a%20tour%20package"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Chat on WhatsApp"
    className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-foreground shadow-lg transition-transform hover:scale-110 active:scale-95"
  >
    <MessageCircle className="h-7 w-7 fill-current" />
  </a>
);

export default WhatsAppCTA;
