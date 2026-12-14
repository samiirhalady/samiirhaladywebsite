import { useLocation } from "react-router-dom";
import { WhatsAppIcon } from "@/components/icons/BrandIcons";
import { getContextualWhatsAppMessage } from "@/lib/whatsapp";
import { useConversation } from "@/components/conversion/ConversationContext";

export function FloatingWhatsApp() {
  const location = useLocation();
  const { openConversation } = useConversation();
  const message = getContextualWhatsAppMessage(location.pathname);

  return (
    <button
      type="button"
      onClick={() =>
        openConversation({
          defaultTab: "whatsapp",
          contextTitle: "Quick WhatsApp",
          whatsappPrefill: message,
        })
      }
      aria-label="Chat on WhatsApp with Samiir Halady"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-navy border-2 border-gold px-4 py-2.5 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-105 hover:bg-navy-600 focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2"
    >
      <WhatsAppIcon className="h-6 w-6 shrink-0" />
      <span className="hidden sm:inline">WhatsApp Samiir</span>
    </button>
  );
}
