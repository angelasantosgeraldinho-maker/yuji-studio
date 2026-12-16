import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Instagram, MapPin, MessageCircle } from "lucide-react";

import { PageIntro } from "@/components/page-intro";
import { artistImage, CONTACT, whatsappLink } from "@/lib/site-data";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/sobre")({
  component: AboutPage,
  head: () => pageHead({ title: "Sobre e contato | Yuji Studio Tattoo", description: "Conheça Yuji John Kaneda e o Yuji Studio Tattoo em Cianorte. Fale pelo WhatsApp ou Instagram e tire dúvidas sobre tatuagem.", path: "/sobre" }),
});

const questions = [
  ["Qual é a idade mínima?", "O atendimento de menores de 18 anos exige autorização e presença de responsável, conforme a regra do estúdio. Fale com o Yuji antes de planejar a sessão."],
  ["Quanto custa uma tatuagem?", "O valor depende do tamanho, da complexidade, dos detalhes e do local do corpo. Envie sua ideia no formulário para receber uma avaliação individual."],
  ["O horário fica marcado ao enviar o formulário?", "Não. Você informa uma data e um período de preferência; o Yuji confirma a disponibilidade pelo WhatsApp."],
  ["Posso enviar referências?", "Sim. Você pode anexar até cinco imagens no orçamento. Para uma tatuagem autoral, elas ajudam a entender a direção sem copiar outro trabalho."],
  ["E se eu tiver alergias ou alguma condição de saúde?", "Conte tudo ao profissional antes da sessão. Quando necessário, procure orientação do seu médico antes de tatuar."],
  ["Como funcionam os retoques?", "A necessidade e as condições de retoque são avaliadas depois da cicatrização. Converse diretamente com o estúdio sobre o seu caso."],
];

function AboutPage() {
  return (
    <>
      <PageIntro eyebrow="O artista por trás do traço" title="Yuji John" accent="Kaneda." description="À frente do Yuji Studio Tattoo, em Cianorte, Yuji transforma palavras, memórias e referências em composições desenhadas para cada pessoa." />
      <section className="section-shell grid items-center gap-10 py-16 md:py-24 lg:grid-cols-2">
        <div className="bg-paper p-4"><img src={artistImage} alt="Retrato ilustrado de Yuji John Kaneda" className="max-h-[42rem] w-full object-contain mix-blend-multiply" /></div>
        <div><p className="script-note text-primary">preto, vermelho & intenção</p><h2 className="mt-6 font-display text-4xl leading-tight md:text-6xl">Desenho com identidade. Cuidado em cada etapa.</h2><p className="mt-6 text-sm leading-8 text-muted-foreground">Seu portfólio reúne lettering, caligrafia e composições em preto e vermelho. Do desenho autoral a uma referência escolhida pelo cliente, cada pedido começa com escuta e avaliação do corpo, do tamanho e da ideia.</p><p className="mt-4 text-sm leading-8 text-muted-foreground">O atendimento acontece com hora marcada e horários flexíveis, sempre confirmados individualmente.</p><Link to="/orcamento" className="button-primary mt-7">Conversar sobre meu projeto <ArrowUpRight className="size-4" /></Link></div>
      </section>
      <section className="border-y border-border bg-card py-16">
        <div className="section-shell grid gap-8 md:grid-cols-3">
          <div><MapPin className="size-5 text-primary" /><p className="eyebrow mt-4">Onde</p><p className="mt-3 font-display text-2xl">Cianorte, Paraná</p><p className="mt-2 text-xs leading-5 text-muted-foreground">O endereço é informado diretamente pelo estúdio.</p></div>
          <a href={whatsappLink("Olá, Yuji! Vim pela página Sobre e quero conversar.")} target="_blank" rel="noreferrer" className="group"><MessageCircle className="size-5 text-primary" /><p className="eyebrow mt-4">WhatsApp</p><p className="mt-3 font-display text-2xl group-hover:text-primary">{CONTACT.whatsappDisplay}</p><p className="mt-2 text-xs text-muted-foreground">Conversar com o estúdio</p></a>
          <a href={CONTACT.instagramUrl} target="_blank" rel="noreferrer" className="group"><Instagram className="size-5 text-primary" /><p className="eyebrow mt-4">Instagram</p><p className="mt-3 font-display text-2xl group-hover:text-primary">{CONTACT.instagram}</p><p className="mt-2 text-xs text-muted-foreground">Acompanhar novos trabalhos</p></a>
        </div>
      </section>
      <section className="section-shell py-16 md:py-24"><div className="grid gap-10 lg:grid-cols-[.7fr_1.3fr]"><div><p className="eyebrow">Dúvidas frequentes</p><h2 className="mt-5 font-display text-5xl">Antes de tatuar.</h2><Link to="/cuidados" className="button-outline mt-6">Ver cuidados <ArrowUpRight className="size-4" /></Link></div><div>{questions.map(([question, answer]) => <details key={question} className="group border-b border-border first:border-t"><summary className="cursor-pointer list-none py-5 font-medium marker:hidden">{question}<span className="float-right text-primary transition-transform group-open:rotate-45">+</span></summary><p className="max-w-2xl pb-6 text-sm leading-7 text-muted-foreground">{answer}</p></details>)}</div></div></section>
    </>
  );
}
