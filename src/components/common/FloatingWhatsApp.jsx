import { MessageCircle } from "lucide-react";
import { waLink } from "../../utils/constants";

const FloatingWhatsApp = () => (
  <aside aria-label="Quick contact"><a href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"
     className="fixed bottom-5 right-5 z-40 w-14 h-14 rounded-full bg-[#25D366] text-white grid place-items-center shadow-lg hover:scale-105 transition-transform">
    <MessageCircle className="w-7 h-7" />
  </a></aside>
);
export default FloatingWhatsApp;
