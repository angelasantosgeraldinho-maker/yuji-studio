import { createFileRoute } from "@tanstack/react-router";

import { PageIntro } from "@/components/page-intro";
import { QuoteForm } from "@/components/quote-form";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/orcamento")({
  component: QuotePage,
  head: () => pageHead({ title: "Orçamento e preferência de horário | Yuji Studio", description: "Peça um orçamento de tatuagem autoral ou não autoral, informe tamanho, local, referências e sua data e período de preferência.", path: "/orcamento" }),
});

function QuotePage() {
  return (
    <>
      <PageIntro eyebrow="Orçamento · agendamento por solicitação" title="Sua ideia começa" accent="aqui." description="Preencha os detalhes para o Yuji avaliar seu projeto. O valor, a arte e o horário são confirmados depois, em conversa pelo WhatsApp." />
      <section className="section-shell grid gap-12 py-14 md:py-20 lg:grid-cols-[1fr_19rem]">
        <div className="border border-border bg-card p-5 sm:p-8 md:p-10"><QuoteForm /></div>
        <aside className="space-y-8 lg:pt-2">
          <div><p className="eyebrow">Como funciona</p><ol className="mt-5 space-y-5 text-sm leading-6 text-muted-foreground"><li><strong className="mb-1 block text-foreground">01. Briefing</strong>Você conta a ideia, o tamanho e o local.</li><li><strong className="mb-1 block text-foreground">02. Avaliação</strong>O Yuji analisa a complexidade e responde.</li><li><strong className="mb-1 block text-foreground">03. Confirmação</strong>Valor, arte e condições são alinhados antes da reserva.</li><li><strong className="mb-1 block text-foreground">04. Sessão</strong>O horário só vale depois da confirmação do estúdio.</li></ol></div>
          <div className="border-l-2 border-primary pl-4"><p className="script-note text-primary">sem valor automático</p><p className="mt-3 text-xs leading-6 text-muted-foreground">Cada projeto tem um desenho, uma área do corpo e um tempo de execução diferentes. Por isso, o orçamento é individual.</p></div>
        </aside>
      </section>
    </>
  );
}
