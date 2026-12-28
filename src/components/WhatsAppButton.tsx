import { Phone } from "lucide-react";

const WhatsAppButton = () => (
  <div className="fixed bottom-[64px] right-4 z-30">
    <a
      href="https://wa.me/919504007442"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with PrepX Infotech on WhatsApp"
      title="WhatsApp PrepX Infotech"
      className="h-9 px-3.5 rounded-md bg-[#1B1D24]/95 border border-white/[0.12] text-[#F2F2F2] hover:border-white/[0.3] hover:bg-[#23262F] shadow-soft flex items-center gap-2 text-xs font-medium transition-colors whitespace-nowrap backdrop-blur-md"
    >
      <Phone className="w-3.5 h-3.5 text-[#A78BFA]" />
      <span>WhatsApp</span>
    </a>
  </div>
);

export default WhatsAppButton;
