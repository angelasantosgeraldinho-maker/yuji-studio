import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { PageIntro } from "@/components/page-intro";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/cuidados")({
  component: CarePage,
  head: () => pageHead({ title: "Cuidados com sua tatuagem | Yuji Studio Tattoo", description: "Orientações gerais antes e depois da tatuagem e contato para seguir os cuidados indicados pelo Yuji Studio Tattoo.", path: "/cuidados" }),
});

function CarePage() {
  return (
    <><PageIntro eyebrow="Antes e depois da sessão" title="Cuidado também é" accent="parte da arte." description="Estas são orientações gerais. As instruções individuais do profissional que fez seu procedimento devem vir primeiro." />
      <section className="section-shell grid gap-10 py-16 md:grid-cols-2 md:py-24">
        <article className="border border-border bg-card p-7 md:p-10"><p className="eyebrow">Antes</p><h2 className="mt-4 font-display text-4xl">Prepare-se com calma.</h2><ul className="mt-6 space-y-4 text-sm leading-7 text-muted-foreground"><li>Informe alergias, medicamentos e condições de saúde antes da sessão.</li><li>Não consuma bebidas alcoólicas antes do atendimento.</li><li>Faça uma refeição e chegue descansado, salvo orientação diferente do estúdio.</li><li>Use roupa confortável que facilite o acesso ao local.</li><li>Em caso de dúvida de saúde, consulte seu médico antes do procedimento.</li></ul></article>
        <article className="border border-border bg-card p-7 md:p-10"><p className="eyebrow">Depois</p><h2 className="mt-4 font-display text-4xl">Proteja a cicatrização.</h2><ul className="mt-6 space-y-4 text-sm leading-7 text-muted-foreground"><li>Lave as mãos antes de qualquer contato com a área.</li><li>Siga o tempo de cobertura, a limpeza e os produtos indicados pelo profissional.</li><li>Não arranque casquinhas e evite atrito, sol, piscina e mar durante a orientação de cicatrização.</li><li>Não use pomadas ou produtos caseiros sem orientação.</li><li>Se houver reação intensa ou sinais preocupantes, procure atendimento de saúde.</li></ul></article>
      </section>
      <section className="border-t border-border bg-card"><div className="section-shell flex flex-col gap-5 py-12 md:flex-row md:items-center md:justify-between"><p className="max-w-2xl text-sm leading-7 text-muted-foreground">Cada pele e cada procedimento podem exigir cuidados diferentes. Confirme sempre as instruções com o Yuji.</p><Link to="/sobre" className="button-outline">Falar com o estúdio <ArrowUpRight className="size-4" /></Link></div></section>
    </>
  );
}
