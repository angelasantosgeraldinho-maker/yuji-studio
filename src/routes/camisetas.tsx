import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown } from "lucide-react";

import { WaitlistForm } from "@/components/waitlist-form";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/camisetas")({
  component: ShirtsPage,
  head: () => pageHead({ title: "Camisetas em lançamento | Yuji Studio Tattoo", description: "Entre na lista de interesse das camisetas Yuji Studio Tattoo. O lançamento ainda não aconteceu; cadastre seu contato para saber das novidades.", path: "/camisetas" }),
});

function ShirtsPage() {
  return (
    <>
      <section className="grain relative overflow-hidden border-b border-border">
        <div className="section-shell py-16 md:py-24">
          <p className="eyebrow enter-up">Yuji Studio · nova fase</p>
          <h1 className="display-title enter-up mt-7 text-[clamp(4.2rem,14vw,12rem)]">Em<br /><em className="text-primary">lançamento.</em></h1>
          <div className="mt-10 flex items-end justify-between gap-6 border-t border-border pt-6"><p className="max-w-md text-sm leading-7 text-muted-foreground">As camisetas do Yuji Studio ainda não saíram. Sem pré-venda, sem pagamento: apenas uma lista para você ficar por dentro.</p><ArrowDown className="size-6 shrink-0 text-primary" /></div>
        </div>
      </section>
      <section className="section-shell grid gap-12 py-16 md:py-24 lg:grid-cols-[1fr_32rem]">
        <div>
          <p className="script-note text-primary">a arte continua fora da pele</p>
          <h2 className="mt-6 max-w-xl font-display text-4xl leading-tight md:text-6xl">Entre na lista.<br />Descubra primeiro.</h2>
          <div className="launch-lines mt-10">
            <div className="launch-line"><span className="eyebrow">Status</span><strong className="font-display text-2xl text-primary">Em lançamento</strong></div>
            <div className="launch-line"><span className="eyebrow">Vendas</span><span className="text-sm text-muted-foreground">Ainda não abertas</span></div>
            <div className="launch-line"><span className="eyebrow">Cadastro</span><span className="text-sm text-muted-foreground">Somente contato</span></div>
          </div>
        </div>
        <div className="border border-border bg-card p-6 md:p-8"><p className="eyebrow">Lista de interesse</p><h3 className="mt-4 font-display text-3xl">Avise-me quando lançar</h3><p className="mt-3 mb-7 text-sm leading-6 text-muted-foreground">Deixe seus dados para receber notícias sobre o lançamento.</p><WaitlistForm /></div>
      </section>
    </>
  );
}
