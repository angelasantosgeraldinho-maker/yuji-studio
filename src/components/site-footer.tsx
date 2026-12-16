import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Instagram, MessageCircle } from "lucide-react";

import { CONTACT, whatsappLink } from "@/lib/site-data";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="section-shell py-12 md:py-16">
        <div className="grid gap-12 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <p className="script-note text-primary">arte com identidade</p>
            <h2 className="mt-4 max-w-md font-display text-4xl leading-tight">YUJI STUDIO<br />TATTOO</h2>
            <p className="mt-5 max-w-sm text-sm leading-7 text-muted-foreground">
              Tatuagem autoral, lettering e composições personalizadas em Cianorte, Paraná.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={CONTACT.instagramUrl} target="_blank" rel="noreferrer" className="button-outline min-h-11 px-4 py-2">
                <Instagram className="size-4" /> Instagram
              </a>
              <a href={whatsappLink("Olá, Yuji! Vim pelo site e gostaria de conversar.")} target="_blank" rel="noreferrer" className="button-outline min-h-11 px-4 py-2">
                <MessageCircle className="size-4" /> WhatsApp
              </a>
            </div>
          </div>
          <div>
            <p className="eyebrow">Explore</p>
            <div className="mt-5 flex flex-col items-start gap-3 text-sm text-muted-foreground">
              <Link className="transition-colors hover:text-foreground" to="/portfolio">Portfólio</Link>
              <Link className="transition-colors hover:text-foreground" to="/camisetas">Camisetas em lançamento</Link>
              <Link className="transition-colors hover:text-foreground" to="/orcamento">Orçamento e horário</Link>
              <Link className="transition-colors hover:text-foreground" to="/sobre">Sobre e contato</Link>
              <Link className="transition-colors hover:text-foreground" to="/cuidados">Cuidados</Link>
            </div>
          </div>
          <div>
            <p className="eyebrow">Informações</p>
            <div className="mt-5 flex flex-col items-start gap-3 text-sm text-muted-foreground">
              <Link className="transition-colors hover:text-foreground" to="/privacidade">Política de privacidade</Link>
              <Link className="transition-colors hover:text-foreground" to="/termos">Termos de uso</Link>
              <button
                type="button"
                className="text-left transition-colors hover:text-foreground"
                onClick={() => window.dispatchEvent(new Event("yuji:cookie-settings"))}
              >
                Configurações de cookies
              </button>
              <a className="inline-flex items-center gap-1 transition-colors hover:text-foreground" href={whatsappLink("Olá, Yuji! Preciso de ajuda com o site.")} target="_blank" rel="noreferrer">
                Falar com o estúdio <ArrowUpRight className="size-3" />
              </a>
            </div>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-2 border-t border-border pt-6 text-[0.68rem] leading-5 tracking-wide text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p>Yuji John Kaneda · MEI · CNPJ {CONTACT.cnpj}</p>
          <p>© {new Date().getFullYear()} Yuji Studio Tattoo</p>
        </div>
      </div>
    </footer>
  );
}
