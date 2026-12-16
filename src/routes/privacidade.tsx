import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "@/components/page-intro";
import { pageHead } from "@/lib/page-head";
import { CONTACT, whatsappLink } from "@/lib/site-data";

export const Route = createFileRoute("/privacidade")({
  component: PrivacyPage,
  head: () => pageHead({ title: "Política de privacidade | Yuji Studio Tattoo", description: "Entenda como o Yuji Studio Tattoo trata dados enviados nos formulários, imagens de referência, cookies e estatísticas de visita.", path: "/privacidade" }),
});

function PrivacyPage() {
  return (
    <><PageIntro eyebrow="Privacidade · LGPD" title="Seus dados," accent="com clareza." description="Esta política explica o que acontece quando você navega pelo site ou envia um pedido ao Yuji Studio Tattoo." />
      <article className="legal-copy section-shell max-w-4xl py-14 text-sm md:py-20">
        <p><strong className="text-foreground">Responsável pelos dados:</strong> Yuji John Kaneda, MEI, CNPJ {CONTACT.cnpj}, Cianorte, Paraná. Para dúvidas ou solicitações sobre seus dados, fale pelo <a href={whatsappLink("Olá, Yuji! Gostaria de falar sobre meus dados pessoais enviados pelo site.")} target="_blank" rel="noreferrer">WhatsApp do estúdio</a>.</p>
        <h2>Dados que você envia</h2>
        <p>No orçamento, coletamos nome, WhatsApp, tipo de tatuagem, descrição da ideia, local do corpo, tamanho, data e período de preferência, se é sua primeira tatuagem e, quando você escolhe enviá-las, até cinco imagens de referência. Na lista das camisetas, coletamos nome, WhatsApp e, opcionalmente, tamanho habitual.</p>
        <p>Usamos esses dados para responder ao pedido, avaliar o projeto, organizar o atendimento, confirmar horários e avisar sobre o lançamento quando você pede esse contato. O envio exige seu consentimento, registrado junto ao pedido.</p>
        <h2>Onde as informações ficam</h2>
        <p>Os pedidos são armazenados no banco de dados do site. As imagens de referência ficam em armazenamento privado, sem acesso público. Cada novo pedido também gera um aviso em texto ao responsável pelo projeto, no endereço que ele usa para entrar na Lovable. O Lovable limita quantos avisos podem ser enviados por hora; o registro do pedido permanece no banco mesmo se um aviso não for enviado.</p>
        <p>Se você escolher abrir o WhatsApp depois de enviar, o resumo do pedido passa a ser tratado também pelo WhatsApp, conforme as políticas desse serviço. O site não envia mensagens automáticas de WhatsApp ou SMS.</p>
        <h2>Estatísticas de visita</h2>
        <p>A Lovable coleta estatísticas para nós. A <a href="https://lovable.dev/privacy" target="_blank" rel="noreferrer">política de privacidade da Lovable</a> explica como ela trata esses dados.</p>
        <p>São registrados páginas visitadas, origem da visita, país, navegador, sistema operacional, tipo de aparelho, tempo de permanência, velocidade de carregamento, erros e cliques. A análise da Lovable não usa cookies, não armazena nada no seu aparelho, não guarda endereços IP e não identifica você. Dados detalhados ficam por 90 dias e resumos diários por um ano.</p>
        <p>Onde pedimos sua escolha antes, cliques e outras ações são registrados somente depois que você aceita. Nos demais locais, eles são registrados até que você recuse. Se o navegador enviar Global Privacy Control, esses dados não são registrados. A escolha fica salva no navegador por 6 meses após a recusa e 12 meses após a aceitação.</p>
        <p>Contamos estatísticas básicas de todos os visitantes, independentemente da escolha no aviso: páginas visitadas, tempo na página, velocidade e erros. Essa contagem não usa cookies e não identifica você.</p>
        <h2>Cookies necessários</h2>
        <p>Nosso provedor de hospedagem define um cookie estritamente necessário. Ele garante que cada página carregada venha da mesma versão do site, não guarda informações sobre você e expira em até 7 dias.</p>
        <p>Você pode aceitar ou recusar a medição adicional e mudar sua escolha em “Configurações de cookies”, no rodapé. Recusar não impede o uso do site.</p>
        <h2>Compartilhamento e conservação</h2>
        <p>Os dados são acessados pelos serviços necessários para hospedar, armazenar e operar o site e pelo responsável pelo atendimento. Não vendemos seus dados. Conservamos as informações pelo tempo necessário para atender ao pedido, cumprir obrigações legais e resolver questões relacionadas ao atendimento.</p>
        <h2>Seus direitos</h2>
        <p>Você pode pedir confirmação de tratamento, acesso, correção ou eliminação dos seus dados, além de revogar o consentimento para contatos futuros. Use o WhatsApp indicado acima. Podemos precisar confirmar sua identidade antes de atender à solicitação.</p>
        <p className="mt-10 text-xs">Última atualização: 16 de dezembro de 2026.</p>
      </article>
    </>
  );
}
