import { Layout } from "@/components/Layout";
import { AnimatedSection } from "@/components/AnimatedSection";
import { ServiceHero, ProblemPicker, DeliverablesBenefits, FaqBlock, FinalCta, BlockHead } from "@/components/service/ServiceBlocks";
import { SEO, generateBreadcrumbSchema, generateFAQSchema, generateServiceSchema } from "@/components/SEO";
import {
  Bot,
  Wallet,
  Megaphone,
  Handshake,
  HeadphonesIcon,
  ShieldCheck,
  UserRound,
  FileBarChart,
  Clock,
} from "lucide-react";

/* SVI (Setor Virtual Inteligente): squads de agentes de IA por setor da empresa.
   Só entram aqui funções que a MAVI entrega hoje (decisão do usuário em 2026-12-04). */

const problems = [
  { icon: Wallet, title: "Cobrança sempre para depois?", description: "Atraso vira inadimplência e ninguém tem tempo de falar com cada cliente." },
  { icon: Megaphone, title: "Campanha sem acompanhamento?", description: "Ninguém olha o resultado todo dia e o dinheiro mal gasto só aparece no fim do mês." },
  { icon: Handshake, title: "Lead esperando resposta?", description: "Quem pede orçamento à noite só é atendido no dia seguinte, já falando com o concorrente." },
  { icon: HeadphonesIcon, title: "WhatsApp lotado de pergunta repetida?", description: "A equipe responde a mesma dúvida vinte vezes por dia e o cliente espera horas." },
];

const sectors = [
  {
    n: "01",
    icon: Wallet,
    name: "Financeiro",
    title: "Setor Financeiro",
    promise: "O dinheiro entra no dia certo.",
    agents: [
      { role: "Agente de Cobrança", text: "Acompanha os vencidos e conversa com cada cliente pelo WhatsApp ou e-mail, no tom que você definir." },
      { role: "Agente de Lembretes", text: "Avisa antes do vencimento e reenvia o link de pagamento quando o cliente pede." },
      { role: "Agente de Gestão", text: "Organiza recebidos, atrasados e previstos num resumo para o dono do negócio." },
    ],
  },
  {
    n: "02",
    icon: Megaphone,
    name: "Marketing",
    title: "Setor de Marketing",
    promise: "Campanha olhada todo dia, não só no fim do mês.",
    agents: [
      { role: "Copywriter", text: "Escreve anúncios, e-mails e posts no tom da sua marca, a partir das ofertas da semana." },
      { role: "Gestor de Tráfego", text: "Lê Meta Ads e Google Ads diariamente, aponta o que gastou sem retorno e propõe os ajustes." },
      { role: "Analista de E-mail", text: "Segmenta a base, monta as sequências e acompanha abertura e clique de cada envio." },
    ],
  },
  {
    n: "03",
    icon: Handshake,
    name: "Vendas",
    title: "Setor de Vendas",
    promise: "Nenhum lead fica sem resposta.",
    agents: [
      { role: "SDR", text: "Responde quem chegou, faz as perguntas de qualificação e agenda com o vendedor certo." },
      { role: "BDR", text: "Prospecta empresas no perfil do seu cliente ideal e abre a conversa." },
      { role: "Closer", text: "Em venda simples, conduz até o pagamento. Em venda consultiva, prepara a reunião e faz o follow-up para o seu vendedor." },
    ],
  },
  {
    n: "04",
    icon: HeadphonesIcon,
    name: "Atendimento",
    title: "Setor de Atendimento",
    promise: "O cliente tem resposta a qualquer hora.",
    agents: [
      { role: "Agente de Atendimento", text: "Tira dúvidas sobre produtos, prazos e políticas, treinado com as informações da sua empresa." },
      { role: "Agente de Pedidos", text: "Informa o status do pedido e da entrega quando o cliente pergunta." },
      { role: "Passagem para humano", text: "Reclamação ou caso fora do padrão vai para a sua equipe, com o histórico da conversa." },
    ],
  },
];

const features = [
  "Diagnóstico dos processos e ferramentas do setor",
  "Agentes treinados com os materiais da sua empresa",
  "Integração com WhatsApp Business (API oficial)",
  "Integração com RD Station, HubSpot e Pipedrive",
  "Leitura de Meta Ads e Google Ads",
  "Regras de aprovação definidas por você",
  "Supervisão e ajuste mensal pela equipe MAVI",
  "Relatório mensal de cada setor",
];

const benefits = [
  { icon: ShieldCheck, title: "Limites definidos por você", description: "Desconto, parcelamento e mudança de verba passam pela sua aprovação antes de acontecer." },
  { icon: UserRound, title: "Uma pessoa quando precisa", description: "O que foge do padrão vai para a sua equipe, com o histórico completo da conversa." },
  { icon: Clock, title: "Funciona fora do horário", description: "O setor virtual responde à noite, no fim de semana e no feriado." },
  { icon: FileBarChart, title: "Tudo no relatório", description: "Todo mês você vê o que cada setor fez e os ajustes feitos nos agentes." },
];

const steps = [
  { tag: "Diagnóstico", title: "Mapeamos o setor", text: "Processos, ferramentas e regras do seu negócio. Definimos quais agentes entram e o que cada um pode fazer sozinho.", when: "Primeira conversa" },
  { tag: "Implantação", title: "Montamos e testamos", text: "Treinamos os agentes com os seus materiais, conectamos às ferramentas e testamos com casos reais antes de ligar para os clientes.", when: "Setup" },
  { tag: "Operação", title: "Acompanhamos todo mês", text: "A MAVI lê as conversas e os números, ajusta os agentes e apresenta o relatório do setor.", when: "Mensalidade" },
];

const faqs = [
  {
    question: "O que é o Setor Virtual Inteligente (SVI)?",
    answer: "É um time de agentes de IA montado para um setor da sua empresa: financeiro, marketing, vendas ou atendimento. Cada agente tem uma função, trabalha nas ferramentas que você já usa e chama uma pessoa da equipe quando o caso pede. A MAVI implanta e supervisiona todo mês.",
  },
  {
    question: "Preciso contratar os quatro setores?",
    answer: "Não. Você começa pelo setor que mais pesa hoje e adiciona os outros quando quiser. Cada setor tem a sua mensalidade.",
  },
  {
    question: "Como o SVI é cobrado?",
    answer: "Um setup único, que varia conforme o porte da empresa e a quantidade de integrações, mais uma mensalidade por setor contratado. Os valores saem na proposta, depois do diagnóstico.",
  },
  {
    question: "Quanto tempo leva para o setor começar a funcionar?",
    answer: "De 7 a 30 dias. Setores com poucas integrações ficam prontos em uma ou duas semanas; operações com CRM, WhatsApp e mídia paga conectados levam de 3 a 4 semanas.",
  },
  {
    question: "Os agentes substituem a minha equipe?",
    answer: "Eles assumem o trabalho repetitivo do setor. Você define o que o agente resolve sozinho, o que precisa de aprovação e o que vai para uma pessoa. Reclamações e casos fora do padrão sempre chegam à sua equipe com o histórico da conversa.",
  },
  {
    question: "O agente closer fecha venda sozinho?",
    answer: "Em venda simples, como pedido pelo WhatsApp ou produto de ticket baixo, ele conduz até o pagamento. Em venda consultiva, ele prepara a reunião, faz o follow-up e registra as objeções para o seu vendedor fechar. O setor de vendas segue a metodologia comercial que a sua empresa já usa.",
  },
  {
    question: "Preciso ter um time técnico?",
    answer: "Não. A MAVI configura tudo e entrega o setor funcionando. Você acompanha pelos relatórios e aprova o que estiver nas regras de aprovação.",
  },
  {
    question: "Funciona com o CRM que eu já uso?",
    answer: "Integramos com RD Station, HubSpot e Pipedrive. Se você usa outro, avaliamos a integração no diagnóstico.",
  },
  {
    question: "Como funciona no WhatsApp?",
    answer: "Usamos a API oficial do WhatsApp Business para garantir estabilidade e segurança. O agente atende, qualifica e, quando necessário, transfere para uma pessoa da sua equipe.",
  },
];

export default function ServicoAutomacao() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Início", url: "/" },
    { name: "Serviços", url: "/servicos" },
    { name: "Setor Virtual Inteligente (SVI)", url: "/servicos/setor-virtual" },
  ]);

  const faqSchema = generateFAQSchema(faqs);

  const serviceSchema = generateServiceSchema({
    name: "Setor Virtual Inteligente (SVI): agentes de IA por setor",
    description: "Times de agentes de IA para financeiro, marketing, vendas e atendimento, implantados e supervisionados pela MAVI.",
    url: "/servicos/setor-virtual",
  });

  const combinedSchema = {
    "@context": "https://schema.org",
    "@graph": [breadcrumbSchema, faqSchema, serviceSchema],
  };

  return (
    <Layout>
      <SEO
        title="Setor Virtual Inteligente (SVI): agentes de IA por setor"
        description="Agentes de IA para financeiro, marketing, vendas e atendimento, implantados e supervisionados pela MAVI. Setup conforme o porte e mensalidade por setor."
        canonical="/servicos/setor-virtual"
        schemaMarkup={combinedSchema}
      />

      <ServiceHero
        icon={Bot}
        badge="Setor Virtual Inteligente · SVI"
        title={<>Um setor inteiro da sua empresa <span className="text-primary">trabalhando com IA</span>, sem abrir vaga</>}
        lead="O SVI coloca um time de agentes de IA dentro do seu financeiro, marketing, vendas ou atendimento. A MAVI implanta, treina com os dados do seu negócio e acompanha todo mês."
        primary={{ label: "Quero montar meu setor virtual", href: "/contato" }}
        stats={[
          { label: "Setores disponíveis", value: "4" },
          { label: "Agentes por setor", value: "até 3" },
          { label: "Implantação", value: "7 a 30 dias" },
          { label: "Funcionamento", value: "24/7" },
        ]}
      />

      <ProblemPicker
        title="Qual setor da sua empresa pede mais uma pessoa?"
        subtitle="Toque no que acontece aí. Cada um tem um setor virtual pronto para assumir."
        problems={problems}
      />

      {/* Os quatro setores e os agentes de cada um */}
      <section className="bg-background py-20 md:py-28">
        <div className="container-mavi">
          <BlockHead
            title="Quatro setores, cada um com o seu time de agentes"
            subtitle="Você contrata o setor de que precisa agora e adiciona os outros depois. Cada agente tem uma função, como um funcionário."
          />
          <div className="grid gap-x-12 lg:grid-cols-2">
            {sectors.map((s) => (
              <AnimatedSection key={s.name} className="border-t-2 border-foreground pb-10 pt-6">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="flex items-center gap-3 text-2xl font-semibold tracking-tight text-foreground">
                    <span className="grid h-10 w-10 place-items-center rounded-lg bg-secondary text-muted-foreground">
                      <s.icon className="h-[18px] w-[18px]" strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    {s.title}
                  </h3>
                  <span className="text-sm font-semibold tabular-nums text-primary">{s.n}</span>
                </div>
                <p className="mt-3 text-lg text-muted-foreground">{s.promise}</p>
                <dl className="mt-5">
                  {s.agents.map((a) => (
                    <div key={a.role} className="grid gap-1 border-b border-border py-4 sm:grid-cols-[220px,1fr] sm:gap-6">
                      <dt className="flex items-center gap-2 font-semibold text-foreground">
                        <span className="h-2 w-2 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                        {a.role}
                      </dt>
                      <dd className="text-[15px] leading-relaxed text-muted-foreground">{a.text}</dd>
                    </div>
                  ))}
                </dl>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Prova: escritórios virtuais já montados. Só a Save Educação está ao vivo; RTB e Íris são demonstração. */}
      <section className="border-y border-border bg-card py-20 md:py-28">
        <div className="container-mavi">
          <BlockHead
            title="Escritórios virtuais que a MAVI já montou"
            subtitle="Cada mesa é um agente. O painel mostra o que cada um está fazendo, setor por setor."
          />
          <div className="grid gap-8 md:grid-cols-3">
            {[
              { src: "/svi/escritorio-save-educacao.webp", w: 836, h: 438, live: true, alt: "Escritório virtual da Save Educação com setores financeiro, marketing, vendas e gestão", tag: "Ao vivo", name: "Save Educação.", text: "Dados reais: cobrança, lembretes, e-mail de campanhas, radar de leads, vendas de pós e relatórios." },
              { src: "/svi/escritorio-rtb.webp", w: 1022, h: 546, live: false, alt: "Escritório virtual da RTB com atendimento, qualidade, conteúdo e vendas", tag: "Demonstração", name: "RTB.", text: "Atendimento, qualidade, conteúdo e vendas." },
              { src: "/svi/escritorio-iris-saveid.webp", w: 830, h: 476, live: false, alt: "Íris, escritório virtual de prospecção da SAVE ID", tag: "Leads fictícios", name: "SAVE ID · Íris.", text: "Prospecção com 10 agentes, da triagem à reunião marcada." },
            ].map((o, i) => (
              <AnimatedSection key={o.name} delay={i * 90}>
                <figure>
                  <img src={o.src} alt={o.alt} width={o.w} height={o.h} loading="lazy" className="aspect-[16/10] w-full rounded-2xl border border-border object-cover object-center shadow-sm" />
                  <figcaption className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
                    {o.live ? (
                      <span className="mr-2 inline-flex items-center gap-1.5 rounded-full bg-primary px-2.5 py-0.5 text-xs font-semibold text-primary-foreground">
                        <span className="h-1.5 w-1.5 rounded-full bg-white" aria-hidden="true" />
                        {o.tag}
                      </span>
                    ) : (
                      <span className="mr-2 inline-block rounded-full border border-border px-2.5 py-0.5 text-xs font-semibold text-muted-foreground">{o.tag}</span>
                    )}
                    <strong className="font-semibold text-foreground">{o.name}</strong> {o.text}
                  </figcaption>
                </figure>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <DeliverablesBenefits
        title="O que vem em cada setor"
        subtitle="Implantação completa e acompanhamento todo mês."
        features={features}
        cta={{ label: "Solicitar proposta", href: "/contato" }}
        benefitsTitle="Você continua no controle"
        benefits={benefits}
      />

      {/* Como funciona */}
      <section className="border-y border-border bg-card py-20 md:py-28">
        <div className="container-mavi">
          <BlockHead title="Do diagnóstico ao setor rodando" subtitle="De 7 a 30 dias, conforme o porte da empresa e a quantidade de integrações." />
          <div className="grid gap-x-10 gap-y-8 md:grid-cols-3">
            {steps.map((st, i) => (
              <AnimatedSection key={st.tag} delay={i * 90} className="border-t-2 border-foreground pt-6">
                <span className="text-sm font-medium text-muted-foreground">
                  <span className="font-semibold tabular-nums text-primary">{i + 1}.</span> {st.tag}
                </span>
                <h3 className="mb-2 mt-4 text-xl font-semibold tracking-tight text-foreground">{st.title}</h3>
                <p className="text-[15px] leading-relaxed text-muted-foreground">{st.text}</p>
                <p className="mt-4 text-sm font-semibold text-foreground">{st.when}</p>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Investimento: modelo, sem valores */}
      <section className="bg-background py-20 md:py-28">
        <div className="container-mavi">
          <BlockHead title="Como é o investimento" subtitle="Um setup único e uma mensalidade por setor contratado. Os valores saem na proposta, depois do diagnóstico." />
          <div className="grid gap-6 lg:grid-cols-2">
            <AnimatedSection className="rounded-2xl border border-border bg-card p-7 shadow-sm md:p-9">
              <h3 className="text-2xl font-semibold tracking-tight text-foreground">Setup conforme o porte</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">Pago uma vez. Cobre o diagnóstico, a montagem dos agentes, as integrações e os testes.</p>
              <dl className="mt-6">
                {[
                  { k: "Pequena", v: "1 setor, poucas integrações" },
                  { k: "Média", v: "2 setores ou CRM já em uso" },
                  { k: "Grande", v: "3 ou mais setores, volume alto" },
                ].map((r) => (
                  <div key={r.k} className="report-row py-3">
                    <dt className="font-semibold text-foreground">{r.k}</dt>
                    <dd className="text-[15px] text-muted-foreground">{r.v}</dd>
                  </div>
                ))}
              </dl>
            </AnimatedSection>
            <AnimatedSection delay={100} className="rounded-2xl border border-border bg-card p-7 shadow-sm md:p-9">
              <h3 className="text-2xl font-semibold tracking-tight text-foreground">Mensalidade por setor</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">Cobre a operação dos agentes, a supervisão da MAVI e o relatório mensal. Comece por um setor e adicione os outros quando quiser.</p>
              <dl className="mt-6">
                {sectors.map((s) => (
                  <div key={s.name} className="report-row py-3">
                    <dt className="font-semibold text-foreground">{s.name}</dt>
                    <dd className="text-[15px] tabular-nums text-muted-foreground">{s.agents.filter((a) => a.role !== "Passagem para humano").length} agentes</dd>
                  </div>
                ))}
              </dl>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <FaqBlock title="Perguntas frequentes" subtitle="Tire suas dúvidas sobre o Setor Virtual Inteligente." faqs={faqs} />

      <FinalCta
        title="Comece por um setor"
        text="Na conversa de diagnóstico, a gente mapeia qual setor da sua empresa dá retorno mais rápido com agentes de IA e como ele ficaria montado."
        primary={{ label: "Agendar diagnóstico", href: "/contato" }}
      />
    </Layout>
  );
}
