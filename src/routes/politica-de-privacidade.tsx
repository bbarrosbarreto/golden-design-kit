import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Mail, MessageCircle, ShieldCheck } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";

const TITLE = "Política de Privacidade | Bruno Barreto Imóveis";
const DESCRIPTION = "Saiba como Bruno Barreto trata seus dados no site e nos formulários do Facebook e Instagram, e como exercer seus direitos de privacidade.";
const URL = "https://brunobarretoimoveis.com.br/politica-de-privacidade";
const EMAIL = "brunobarreto.corretor@gmail.com";
const WHATSAPP = "https://wa.me/5561999350888?text=" + encodeURIComponent("Olá, Bruno. Gostaria de fazer uma solicitação sobre meus dados pessoais.");

const SECTIONS = [
  { id: "responsavel", title: "Quem cuida dos seus dados" },
  { id: "coleta", title: "Quais dados recebemos" },
  { id: "meta", title: "Formulários do Facebook e Instagram" },
  { id: "finalidades", title: "Como e por que utilizamos os dados" },
  { id: "compartilhamento", title: "Serviços e compartilhamento" },
  { id: "armazenamento", title: "Armazenamento e conservação" },
  { id: "cookies", title: "Cookies e estatísticas de visitas" },
  { id: "direitos", title: "Seus direitos e exclusão de dados" },
  { id: "contato", title: "Contato e atualizações" },
] as const;

export const Route = createFileRoute("/politica-de-privacidade")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: URL },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: URL }],
  }),
  component: PrivacyPage,
});

function PolicySection({ index, children }: { index: number; children: React.ReactNode }) {
  const section = SECTIONS[index];
  return (
    <section id={section.id} aria-labelledby={`${section.id}-title`} className="scroll-mt-28 border-b border-border pb-10 last:border-0">
      <div className="mb-5 flex items-baseline gap-4">
        <span aria-hidden="true" className="shrink-0 font-body text-xs tracking-widest text-primary">{String(index + 1).padStart(2, "0")}</span>
        <h2 id={`${section.id}-title`} className="font-heading text-2xl leading-snug sm:text-3xl">{section.title}</h2>
      </div>
      <div className="space-y-4 font-body text-[15px] leading-7 text-secondary [&_a]:underline [&_a]:underline-offset-4 [&_a]:transition-colors [&_a:hover]:text-primary [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">{children}</div>
    </section>
  );
}

function PrivacyPage() {
  return (
    <Layout>
      <section className="relative overflow-hidden border-b border-border bg-surface">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-12 h-80 w-80 rounded-full border border-primary/15 sm:right-12 sm:h-[460px] sm:w-[460px]" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-12 top-24 h-56 w-56 rounded-full border border-primary/10 sm:right-28 sm:h-[330px] sm:w-[330px]" />
        <div className="relative mx-auto max-w-6xl px-6 py-16 sm:py-24">
          <div className="mb-7 flex items-center gap-3 font-body text-[11px] font-medium uppercase tracking-[0.22em] text-primary">
            <span className="h-px w-9 bg-primary" aria-hidden="true" /> Transparência em cada relação
          </div>
          <h1 className="max-w-3xl font-heading text-4xl leading-tight sm:text-6xl">Sua privacidade.<br /><span className="font-normal italic">Nosso compromisso.</span></h1>
          <p className="mt-6 max-w-xl font-body text-base leading-7 text-secondary">Política de Privacidade e Tratamento de Dados Pessoais</p>
          <p className="mt-3 max-w-xl font-body text-sm leading-6 text-muted-foreground">Entenda como suas informações são utilizadas e como você pode exercer seus direitos, com clareza e liberdade.</p>
          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 font-body text-xs text-muted-foreground">
            <span>Última atualização: <time dateTime="2026-12-09">9 de dezembro de 2026</time></span>
            <span className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-primary" aria-hidden="true" /> Site · Facebook · Instagram</span>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-14 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-20 lg:py-20">
        <aside className="min-w-0">
          <div className="lg:sticky lg:top-28">
            <p className="mb-5 font-body text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground">Nesta página</p>
            <nav aria-label="Índice da política de privacidade" className="grid gap-1 border-l border-border sm:grid-cols-2 lg:grid-cols-1">
              {SECTIONS.map((section, index) => (
                <a key={section.id} href={`#${section.id}`} className="flex gap-3 border-l border-transparent px-4 py-2.5 font-body text-xs leading-5 text-secondary transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-primary">
                  <span aria-hidden="true" className="text-primary">{String(index + 1).padStart(2, "0")}</span>{section.title}
                </a>
              ))}
            </nav>
            <div className="mt-8 hidden border-t border-border pt-6 lg:block">
              <ShieldCheck className="mb-3 h-6 w-6 text-primary" aria-hidden="true" />
              <p className="font-heading text-lg">Você tem o controle.</p>
              <p className="mt-2 font-body text-xs leading-6 text-muted-foreground">Solicite acesso, correção ou exclusão dos seus dados pelos canais indicados nesta página.</p>
            </div>
          </div>
        </aside>

        <article aria-label="Política de Privacidade" className="min-w-0 space-y-10">
          <PolicySection index={0}>
            <p>Esta política apresenta informações sobre o tratamento de dados pessoais por <strong>Bruno Barreto — Corretor Imobiliário</strong>, que atua sob o nome profissional Bruno Barreto Imóveis, CRECI-DF 34.060, em Brasília/DF, responsável pelo atendimento e controlador dos dados recebidos para essa finalidade.</p>
            <p>Aplica-se aos contatos realizados neste site e aos dados enviados nos formulários de anúncios do Facebook e Instagram. Tem como referência a Lei Geral de Proteção de Dados Pessoais (LGPD — Lei nº 13.709/2018) e os Termos de Anúncios de Cadastro da Meta.</p>
          </PolicySection>
          <PolicySection index={1}>
            <p>Conforme o canal e os campos do formulário, podemos receber:</p>
            <ul>
              <li>Nome, e-mail e telefone ou WhatsApp.</li>
              <li>Mensagem, imóvel de interesse e informações que você fornecer sobre localização, tipo de imóvel, faixa de preço ou disponibilidade para visitas.</li>
              <li>Informações sobre visitas e interações no site, descritas na seção de estatísticas abaixo.</li>
            </ul>
            <p>Forneça apenas as informações necessárias ao atendimento. Não envie documentos pessoais, dados financeiros detalhados ou dados sensíveis em campos de mensagem.</p>
          </PolicySection>
          <PolicySection index={2}>
            <div className="border-l-2 border-primary bg-surface p-5 sm:p-6">
              <p className="font-medium text-foreground">Seu interesse inicia uma conversa, não uma autorização ilimitada.</p>
              <p className="mt-2">Quando você envia um formulário de anúncio do Facebook ou Instagram, os dados informados são disponibilizados pela Meta a Bruno Barreto para responder à sua solicitação e prestar o atendimento imobiliário apresentado no anúncio.</p>
            </div>
            <p>O retorno pode ocorrer por WhatsApp, telefone ou e-mail, conforme os dados fornecidos e o aviso exibido no formulário. A utilização deve permanecer compatível com a finalidade informada no momento da coleta.</p>
            <p>O simples acesso a esta política não representa consentimento. Quando necessário, uma autorização específica deve ser solicitada no próprio formulário. Você pode pedir a interrupção de contatos a qualquer momento.</p>
            <p>A Meta também trata dados nas suas plataformas segundo sua própria <a href="https://www.facebook.com/privacy/policy/" target="_blank" rel="noopener noreferrer">Política de Privacidade</a>. Esta página explica o tratamento relacionado ao atendimento de Bruno Barreto, não substitui a política da Meta.</p>
          </PolicySection>
          <PolicySection index={3}>
            <ul>
              <li>Responder mensagens e esclarecer dúvidas sobre imóveis.</li>
              <li>Apresentar opções relacionadas à solicitação e agendar visitas.</li>
              <li>Dar continuidade a propostas e procedimentos preliminares de contratação solicitados por você.</li>
              <li>Atender obrigações legais e exercer direitos, quando aplicável.</li>
            </ul>
            <p>O atendimento solicitado e as medidas preliminares relacionadas à contratação podem se apoiar no art. 7º, V, da LGPD. O consentimento é utilizado quando exigido para uma finalidade específica; obrigações legais e exercício regular de direitos possuem suas próprias bases legais. Cada uso deve corresponder à situação concreta.</p>
            <p>Comunicações promocionais não relacionadas ao pedido original não se tornam autorizadas apenas pelo envio de um formulário. Quando dependerem de consentimento, será necessária autorização própria, que pode ser revogada.</p>
          </PolicySection>
          <PolicySection index={4}>
            <p>Os contatos recebidos pelos formulários da Meta ficam somente com Bruno Barreto para o atendimento solicitado, sem repasse a parceiros para prospecção ou marketing. O uso desses dados fica limitado às finalidades apresentadas no anúncio e no formulário, respeitando os termos da plataforma.</p>
            <p>Para operar o site e os canais de contato, há serviços externos:</p>
            <ul>
              <li><strong>Supabase:</strong> armazenamento dos contatos enviados pelos formulários do site e autenticação da área administrativa.</li>
              <li><strong>Lovable:</strong> hospedagem do site e estatísticas de visitas descritas abaixo.</li>
              <li><strong>Meta e WhatsApp:</strong> processamento de formulários nas plataformas e das conversas iniciadas nesses canais.</li>
              <li><strong>Google:</strong> fornecimento das fontes do site; páginas de imóveis com vídeo incorporado utilizam YouTube, que pode receber dados de conexão e utilizar cookies segundo suas políticas.</li>
            </ul>
            <p>Esses provedores podem processar informações em outros países, conforme seus serviços e políticas. Eventuais transferências internacionais devem observar as regras aplicáveis da LGPD.</p>
            <p>Qualquer compartilhamento adicional para viabilizar uma proposta ou transação deve ter finalidade informada, base legal adequada e limitar-se aos dados necessários. Obrigações legais ou determinações de autoridades também podem exigir o fornecimento de informações.</p>
          </PolicySection>
          <PolicySection index={5}>
            <p>Os formulários do site registram as informações enviadas no serviço de armazenamento utilizado para o atendimento. Os dados de formulários da Meta e as conversas por WhatsApp também passam pelos respectivos serviços.</p>
            <p>O período de conservação depende da finalidade do contato, do andamento de uma negociação e de obrigações legais aplicáveis. Não há um prazo único para todos os dados. Ao solicitar exclusão, você pode pedir esclarecimentos sobre quais informações ainda precisam ser conservadas e por qual motivo.</p>
            <p>A exclusão e o encerramento do tratamento observam as hipóteses de conservação previstas na LGPD, como cumprimento de obrigação legal. Não é possível prometer eliminação imediata de informações cuja conservação seja legalmente necessária.</p>
          </PolicySection>
          <PolicySection index={6}>
            <p>O provedor de hospedagem define um cookie estritamente necessário para que todas as páginas carregadas durante sua navegação sejam da mesma versão do site. Ele não contém informações sobre você e expira em até 7 dias.</p>
            <p>As estatísticas da Lovable não utilizam cookies, não armazenam informações no seu dispositivo, não conservam endereços IP e não identificam visitantes. A Lovable coleta esses dados para nós. A <a href="https://lovable.dev/privacy" target="_blank" rel="noopener noreferrer">Política de Privacidade da Lovable</a> explica como ela os trata.</p>
            <p>São registrados páginas visitadas, origem das visitas, país, navegador, sistema operacional e tipo de dispositivo, tempo de permanência, velocidade de carregamento, erros e cliques em botões e links. Os dados detalhados são mantidos por 90 dias e os resumos diários por um ano.</p>
            <p>Registramos cliques para todos os visitantes, exceto quando o navegador envia um sinal Global Privacy Control. Contamos estatísticas básicas de visitas para todos os visitantes: páginas visitadas, tempo na página, velocidade de carregamento e erros. Isso não utiliza cookies e não identifica você.</p>
            <p>A autenticação administrativa utiliza armazenamento local do navegador para manter a sessão de quem acessa essa área. Vídeos do YouTube e links externos estão sujeitos às práticas dos seus provedores; consulte a <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Política de Privacidade do Google</a>.</p>
          </PolicySection>
          <PolicySection index={7}>
            <p>Nos termos da LGPD e conforme a situação aplicável, você pode solicitar:</p>
            <ul>
              <li>Confirmação do tratamento e acesso aos seus dados.</li>
              <li>Correção de informações incompletas, inexatas ou desatualizadas.</li>
              <li>Anonimização, bloqueio ou eliminação de dados desnecessários, excessivos ou tratados em desconformidade com a lei.</li>
              <li>Eliminação de dados tratados com consentimento, ressalvadas as hipóteses legais de conservação.</li>
              <li>Informações sobre compartilhamento, portabilidade quando aplicável e consequências de não consentir.</li>
              <li>Revogação do consentimento, oposição quando cabível e interrupção de contatos promocionais.</li>
            </ul>
            <div className="rounded-lg border border-primary/30 bg-surface p-6 sm:p-8">
              <h3 className="font-heading text-xl text-foreground">Quer acessar ou excluir seus dados?</h3>
              <p className="mt-3">Envie sua solicitação por e-mail ou WhatsApp. Informe o nome e o contato usados no formulário e o que deseja solicitar. Não é necessário criar uma conta. Para proteger seus dados, poderá ser solicitada uma confirmação proporcional de identidade.</p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Button asChild variant="primary" className="h-auto min-h-11 whitespace-normal py-3">
                  <a href={`mailto:${EMAIL}?subject=${encodeURIComponent("Solicitação sobre meus dados pessoais")}`}><Mail aria-hidden="true" />Solicitar por e-mail</a>
                </Button>
                <Button asChild variant="outline-gold" className="h-auto min-h-11 whitespace-normal py-3">
                  <a href={WHATSAPP} target="_blank" rel="noopener noreferrer"><MessageCircle aria-hidden="true" />Solicitar pelo WhatsApp</a>
                </Button>
              </div>
              <p className="mt-4 text-xs leading-6 text-muted-foreground">Você também pode apresentar uma petição à Autoridade Nacional de Proteção de Dados (ANPD), conforme os procedimentos disponíveis em <a href="https://www.gov.br/anpd/pt-br" target="_blank" rel="noopener noreferrer">gov.br/anpd</a>.</p>
            </div>
          </PolicySection>
          <PolicySection index={8}>
            <p>Para dúvidas sobre esta política ou solicitações relativas aos seus dados, fale diretamente com Bruno Barreto:</p>
            <div className="space-y-2 border-l border-primary/40 pl-5">
              <p className="font-medium text-foreground">Bruno Barreto — Corretor Imobiliário</p>
              <p>CRECI-DF 34.060 · Brasília/DF</p>
              <p><a className="break-all" href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
              <p><a href={WHATSAPP} target="_blank" rel="noopener noreferrer">WhatsApp: (61) 99935-0888</a></p>
            </div>
            <p>Esta política pode ser atualizada para refletir mudanças no atendimento, nos serviços utilizados ou nas normas aplicáveis. A data da versão vigente estará sempre indicada no início desta página. Novas finalidades que dependam de consentimento exigem autorização específica, não apenas a atualização do texto.</p>
            <div className="flex flex-wrap gap-x-6 gap-y-3 pt-3 text-xs">
              <a href="https://planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1">Consultar a LGPD<ArrowUpRight className="h-3 w-3" aria-hidden="true" /></a>
              <a href="https://www.facebook.com/legal/leadgen/tos" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1">Termos de Anúncios de Cadastro da Meta<ArrowUpRight className="h-3 w-3" aria-hidden="true" /></a>
            </div>
          </PolicySection>
        </article>
      </div>
    </Layout>
  );
}