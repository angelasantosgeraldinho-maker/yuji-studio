import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { PageIntro } from "@/components/page-intro";
import { PortfolioGallery } from "@/components/portfolio-gallery";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/portfolio")({
  component: PortfolioPage,
  head: () => pageHead({ title: "Portfólio | Yuji Studio Tattoo", description: "Conheça tatuagens de lettering, floral e composições em preto e vermelho criadas por Yuji John Kaneda em Cianorte.", path: "/portfolio" }),
});

function PortfolioPage() {
  return (
    <>
      <PageIntro eyebrow="Portfólio · traços reais" title="Arte que ganha" accent="corpo." description="Uma seleção de trabalhos do Yuji em lettering e composições personalizadas. Toque em uma foto para ver os detalhes." />
      <section className="section-shell py-14 md:py-20"><PortfolioGallery withFilters /></section>
      <section className="border-t border-border bg-card">
        <div className="section-shell flex flex-col gap-6 py-14 md:flex-row md:items-center md:justify-between"><div><p className="eyebrow">Seu próximo desenho</p><h2 className="mt-4 font-display text-4xl">Vamos criar algo seu?</h2></div><Link to="/orcamento" className="button-primary self-start">Pedir orçamento <ArrowUpRight className="size-4" /></Link></div>
      </section>
    </>
  );
}
