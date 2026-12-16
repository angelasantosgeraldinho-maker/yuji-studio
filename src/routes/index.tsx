import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Check, MapPin } from "lucide-react";

import { OrbitHero } from "@/components/ui/orbit-cards-hero";
import { PortfolioGallery } from "@/components/portfolio-gallery";
import { pageHead } from "@/lib/page-head";
import { CONTACT } from "@/lib/site-data";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => pageHead({
    title: "Yuji Studio Tattoo | Tatuagem autoral em Cianorte",
    description: "Portfólio de Yuji John Kaneda, tatuagens autorais e lettering em Cianorte. Peça seu orçamento e entre na lista das camisetas em lançamento.",
    path: "/",
    schema: {
      "@context": "https://schema.org", "@type": "TattooParlor", name: CONTACT.studio,
      description: "Estúdio de tatuagem autoral e lettering em Cianorte, Paraná.",
      telephone: "+55 44 99957-4807", address: { "@type": "PostalAddress", addressLocality: "Cianorte", addressRegion: "PR", addressCountry: "BR" },
      sameAs: [CONTACT.instagramUrl],
    },
  }),
});

function Index() {
  return (
    <>
      <OrbitHero />

      <section className="border-b border-border bg-card" aria-label="Informações do atendimento">
        <div className="section-shell grid gap-4 py-6 text-xs tracking-wide text-muted-foreground sm:grid-cols-3">
          <p className="flex items-center gap-2"><Check className="size-4 text-primary" /> Materiais descartáveis</p>
          <p className="flex items-center gap-2"><Check className="size-4 text-primary" /> Atendimento com hora marcada</p>
          <p className="flex items-center gap-2"><MapPin className="size-4 text-primary" /> Cianorte, Paraná</p>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="section-shell">
          <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div><p className="eyebrow">Trabalhos selecionados</p><h2 className="display-title section-heading mt-5">Cada pele.<br /><em className="text-primary">Uma história.</em></h2></div>
            <Link to="/portfolio" className="button-outline self-start md:self-auto">Portfólio completo <ArrowRight className="size-4" /></Link>
          </div>
          <PortfolioGallery />
        </div>
      </section>

      <section className="grain overflow-hidden border-y border-border bg-card py-20 md:py-28">
        <div className="section-shell grid items-center gap-12 lg:grid-cols-[1.25fr_.75fr]">
          <div>
            <p className="eyebrow">Yuji Studio · em breve</p>
            <h2 className="display-title mt-6 text-[clamp(4rem,11vw,10rem)]">Camisetas<br /><em className="text-primary">em lançamento.</em></h2>
          </div>
          <div>
            <p className="script-note text-primary">da pele para o cotidiano</p>
            <p className="mt-5 text-sm leading-7 text-muted-foreground">Uma nova extensão do universo visual do estúdio está a caminho. As camisetas ainda não foram lançadas — deixe seu contato para saber quando a novidade chegar.</p>
            <Link to="/camisetas" className="button-primary mt-7">Entrar na lista de interesse <ArrowUpRight className="size-4" /></Link>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="section-shell grid gap-12 lg:grid-cols-2">
          <div><p className="eyebrow">Do primeiro traço à sessão</p><h2 className="display-title mt-5 text-5xl md:text-7xl">Seu projeto,<br />passo a passo.</h2><p className="mt-6 max-w-md text-sm leading-7 text-muted-foreground">Você conta a ideia. O Yuji avalia o desenho, o tamanho e o local do corpo antes de confirmar valor e horário.</p><Link to="/orcamento" className="button-primary mt-7">Começar meu orçamento <ArrowUpRight className="size-4" /></Link></div>
          <ol>
            {["Conte sua ideia e envie referências", "Receba a avaliação do projeto", "Aprove a arte e as condições", "Confirme a sessão pelo WhatsApp"].map((step, index) => (
              <li key={step} className="flex items-center gap-6 border-b border-border py-6 first:border-t"><span className="font-display text-4xl text-primary">0{index + 1}</span><span className="text-sm md:text-base">{step}</span></li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
