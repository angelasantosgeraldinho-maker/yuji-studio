import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/site-data";

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink("Olá, Yuji! Vim pelo site e gostaria de conversar sobre uma tatuagem.")}
      target="_blank"
      rel="noreferrer"
      className="fixed right-4 bottom-4 z-40 flex min-h-12 items-center gap-2 border border-primary-foreground/20 bg-primary px-4 py-3 text-xs font-semibold tracking-wide text-primary-foreground uppercase shadow-2xl transition-transform hover:-translate-y-1 md:right-6 md:bottom-6"
      aria-label="Conversar com Yuji pelo WhatsApp"
    >
      <MessageCircle className="size-5" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
