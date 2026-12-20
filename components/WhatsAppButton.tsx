import { MessageCircle } from "lucide-react";
import { contact } from "@/lib/data";

/** Always-visible shortcut to WhatsApp, on every page. */
export default function WhatsAppButton() {
  return (
    <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Chat with ShebaByte on WhatsApp"
      className="fixed right-4 bottom-4 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25d366] text-[#04130a] shadow-[0_10px_30px_-6px_#000] ring-1 ring-white/20 transition hover:scale-105 hover:bg-[#3ee07b] sm:right-6 sm:bottom-6">
      <MessageCircle className="h-6 w-6" aria-hidden />
    </a>
  );
}
