import { createFileRoute, Link } from "@tanstack/react-router";
import { PageIntro } from "@/components/page-intro";
import { pageHead } from "@/lib/page-head";
import { CONTACT } from "@/lib/site-data";

export const Route = createFileRoute("/termos")({
  component: TermsPage,
  head: () => pageHead({ title: "Termos de uso | Yuji Studio Tattoo", description: "Condições para uso do site, pedidos de orçamento, solicitações de horário, portfólio e lista de interesse das camisetas.", path: "/termos" }),
});

function TermsPage() {
  return (
    <><PageIntro eyebrow="Termos de uso" title="Informação sem" accent="letras miúdas." description="Regras gerais para usar o site e enviar pedidos ao Yuji Studio Tattoo." />
      <article className="legal-copy section-shell max-w-4xl py-14 text-sm md:py-20">
        <p>Este site pertence a Yuji John Kaneda, MEI, CNPJ {CONTACT.cnpj}, responsável pelo Yuji Studio Tattoo, em Cianorte, Paraná.</p>
        <h2>Orçamento não é confirmação</h2>
        <p>O formulário registra uma solicitação. Valores, desenho, disponibilidade, duração da sessão e condições de reserva são analisados individualmente. A data e o período escolhidos são preferências e somente se tornam um agendamento depois da confirmação direta do estúdio.</p>
        <p>Eventual sinal e condições de alteração ou cancelamento devem ser informados e combinados com o cliente antes da reserva. Este site não cobra pagamentos.</p>
        <h2>Idade e saúde</h2>
        <p>Menores de 18 anos são atendidos somente com autorização e presença de responsável, conforme a regra do estúdio. O cliente deve informar alergias, medicamentos e condições de saúde relevantes antes do procedimento. O conteúdo do site é geral e não substitui avaliação profissional ou orientação médica.</p>
        <h2>Referências e arte autoral</h2>
        <p>Imagens de referência ajudam a entender a ideia. Em projetos autorais, o desenho é desenvolvido para o cliente; referências não garantem reprodução idêntica de outro trabalho. O envio de uma ideia não obriga o estúdio a aceitar o projeto.</p>
        <h2>Camisetas em lançamento</h2>
        <p>As camisetas apresentadas estão em lançamento e ainda não estão à venda. A lista de interesse serve apenas para contato sobre novidades. Não constitui compra, reserva, promessa de estoque ou pagamento.</p>
        <h2>Portfólio e propriedade intelectual</h2>
        <p>Fotografias, ilustrações, textos e identidade do estúdio não podem ser copiados ou usados comercialmente sem autorização. O portfólio mostra trabalhos realizados e não garante que um novo projeto terá resultado idêntico, pois pele, corpo e cicatrização variam.</p>
        <h2>Uso responsável</h2>
        <p>Você deve fornecer informações verdadeiras e não enviar conteúdo ilegal, ofensivo ou que viole direitos de terceiros. Podemos recusar pedidos fora dessas condições.</p>
        <h2>Privacidade</h2>
        <p>O tratamento dos dados enviados está descrito na <Link to="/privacidade">política de privacidade</Link>. As orientações gerais de antes e depois do procedimento estão na página de <Link to="/cuidados">cuidados</Link>.</p>
        <p className="mt-10 text-xs">Última atualização: 16 de dezembro de 2026.</p>
      </article>
    </>
  );
}
