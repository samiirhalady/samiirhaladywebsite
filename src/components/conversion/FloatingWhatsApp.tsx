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
      className="fixed bottom-3.5 right-3.5 sm:bottom-5 sm:right-5 z-40 inline-flex h-11 w-11 sm:h-auto sm:w-auto items-center justify-center gap-2.5 rounded-full bg-navy border-2 border-gold p-0 sm:px-4 sm:py-2.5 text-sm font-semibold text-white shadow-md sm:shadow-lg opacity-95 hover:opacity-100 transition-transform hover:scale-105 hover:bg-navy-600 focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2"
    >
      <WhatsAppIcon className="h-6 w-6 shrink-0" />
      <span className="hidden sm:inline">WhatsApp Samiir</span>
    </button>
  );
}
