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
  TrendingUp,
  PenLine,
  Mail,
  MessageCircle,
  UserSearch,
  CalendarCheck,
  MonitorPlay,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

/* SVI (Setor Virtual Inteligente): squads de agentes de IA por setor da empresa.
   Só entram aqui funções que a MAVI entrega hoje (decisão do usuário em 2026-12-04). */

const problems = [
  { icon: Wallet, title: "Preciso de um assistente de cobrança", description: "O Agente de Cobrança fala com cada cliente atrasado e o de Lembretes avisa antes do vencimento." },
  { icon: TrendingUp, title: "Preciso de um gestor de tráfego", description: "Lê Meta Ads e Google Ads todo dia, aponta o que gastou sem retorno e propõe os ajustes." },
  { icon: PenLine, title: "Preciso de um copywriter", description: "Escreve anúncios, e-mails e posts no tom da sua marca, a partir das ofertas da semana." },
  { icon: Mail, title: "Preciso de alguém para o e-mail marketing", description: "Segmenta a base, monta as sequências e acompanha abertura e clique de cada envio." },
  { icon: MessageCircle, title: "Preciso de um SDR para responder os leads", description: "Responde na hora, inclusive à noite, qualifica e agenda com o vendedor certo." },
  { icon: UserSearch, title: "Preciso de alguém para prospectar", description: "O BDR busca empresas no perfil do seu cliente ideal e abre a conversa." },
  { icon: CalendarCheck, title: "Preciso de uma atendente para a agenda da clínica", description: "Marca, confirma e remarca horários pelo WhatsApp, a qualquer hora do dia." },
  { icon: HeadphonesIcon, title: "Preciso de alguém para responder o WhatsApp", description: "Tira as dúvidas repetidas e passa para a sua equipe o caso que pede uma pessoa." },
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
      { role: "Agente de Atendimento", text: "Tira dúvidas sobre produtos, prazos e políticas e cuida da agenda: marca, confirma e remarca horários." },
      { role: "Agente de Pedidos", text: "Informa o status do pedido e da entrega quando o cliente pergunta." },
      { role: "Passagem para humano", text: "Reclamação ou caso fora do padrão vai para a sua equipe, com o histórico da conversa." },
    ],
  },
];

/* Matérias reais, conferidas em 2026-12-04. Número e frase saem do texto de cada matéria. */
const press = [
  { outlet: "TI Inside", date: "17 ago 2026", img: "/svi/imprensa-tiinside.webp", w: 900, h: 477, big: "76%", text: "das empresas brasileiras já operam agentes de IA em produção, acima da média global de 62%. Estudo da Sinch com 2.527 líderes de dez países." },
  { outlet: "Exame", date: "29 set 2026", img: "/svi/imprensa-exame.webp", w: 900, h: 421, big: "40%", text: "dos aplicativos corporativos terão agentes de IA até o fim de 2026, segundo o Gartner. Em 2025, eram menos de 5%." },
  { outlet: "Agência Sebrae", date: "17 ago 2026", img: "/svi/imprensa-sebrae.webp", w: 900, h: 563, big: "52%", text: "dos pequenos negócios brasileiros usaram IA nas duas semanas anteriores à pesquisa. Nos Estados Unidos, 21%." },
  { outlet: "Gartner", date: "5 mar 2025", img: "/svi/imprensa-gartner.webp", w: 900, h: 348, big: "80%", text: "dos problemas comuns de atendimento serão resolvidos por agentes de IA sem intervenção humana até 2029, com 30% menos custo operacional." },
];

/* O que o setor virtual assume. Cada linha usa só o que os agentes acima já fazem. */
const handoffs = [
  { task: "Cobrar cliente atrasado", today: "Alguém manda mensagem um por um, quando sobra tempo.", svi: "O Agente de Cobrança fala com cada vencido no WhatsApp ou e-mail, no tom que você definiu." },
  { task: "Lembrar do vencimento", today: "Fica esquecido na correria do mês.", svi: "O Agente de Lembretes avisa antes e reenvia o link de pagamento." },
  { task: "Responder o lead da noite", today: "A resposta sai no dia seguinte.", svi: "O SDR responde na hora, qualifica e agenda com o vendedor certo." },
  { task: "Acompanhar as campanhas", today: "Alguém olha uma vez por semana, ou no fim do mês.", svi: "O Gestor de Tráfego lê Meta Ads e Google Ads todo dia e propõe os ajustes." },
  { task: "Escrever anúncio, e-mail e post", today: "Vira tarefa para depois.", svi: "O Copywriter escreve no tom da marca a partir das ofertas da semana." },
  { task: "Prospectar clientes novos", today: "Ninguém tem tempo de buscar.", svi: "O BDR prospecta empresas no perfil do seu cliente ideal e abre a conversa." },
  { task: "Responder a mesma dúvida no WhatsApp", today: "A equipe repete a resposta o dia inteiro.", svi: "O Agente de Atendimento responde com as informações da sua empresa e passa o caso difícil para uma pessoa." },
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
    question: "Posso ter um agente que não está na lista?",
    answer: "Sim. Os agentes da página são os mais pedidos. Cada setor pode ganhar agentes exclusivos, desenhados no diagnóstico para um processo específico da sua empresa, como a agenda de uma clínica ou a conferência de pedidos de um e-commerce.",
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
        primary={{ label: "Quero um diagnóstico do meu negócio", href: "/contato" }}
        stats={[
          { label: "Setores disponíveis", value: "4" },
          { label: "Agentes", value: "Sob medida" },
          { label: "Implantação", value: "7 a 30 dias" },
          { label: "Funcionamento", value: "24/7" },
        ]}
      />

      <ProblemPicker
        title="Qual dessas vagas a sua empresa precisa abrir?"
        subtitle="Toque nas que você precisa. Cada uma tem um agente pronto para assumir, sem processo seletivo."
        problems={problems} hint="Toque nas vagas que você precisa preencher."
      />

      {/* Imprensa: o mercado já está montando setores com IA */}
      <section className="border-y border-border bg-card py-20 md:py-28">
        <div className="container-mavi">
          <BlockHead
            title="Agentes de IA já saíram do teste e entraram na operação das empresas"
            subtitle="O que as pesquisas mais recentes mostram sobre o Brasil e o mundo."
          />
          <div className="grid gap-x-10 gap-y-14 md:grid-cols-2">
            {press.map((n, i) => (
              <AnimatedSection key={n.outlet} delay={(i % 2) * 90}>
                <figure>
                  <img
                    src={n.img}
                    alt={`Print da matéria de ${n.outlet}`}
                    width={n.w}
                    height={n.h}
                    loading="lazy"
                    className="aspect-[16/9] w-full rounded-2xl border border-border bg-white object-cover object-left-top shadow-md"
                  />
                  <figcaption className="mt-5 grid grid-cols-[auto,1fr] items-start gap-x-5">
                    <span className="text-5xl font-semibold tabular-nums leading-none tracking-tight text-primary">{n.big}</span>
                    <span>
                      <span className="block text-[15px] leading-relaxed text-foreground">{n.text}</span>
                      <span className="mt-1 block text-sm text-muted-foreground">
                        {n.outlet} · {n.date}
                      </span>
                    </span>
                  </figcaption>
                </figure>
              </AnimatedSection>
            ))}
          </div>
          <AnimatedSection className="mt-14 border-t-2 border-foreground pt-6">
            <p className="max-w-3xl text-lg leading-relaxed text-foreground">
              A mesma pesquisa da Sinch mostra que <strong className="font-semibold">80% das empresas brasileiras já precisaram pausar ou reverter uma implantação de IA</strong> por questões de governança. Por isso o SVI vem com regras de aprovação definidas por você e supervisão mensal da MAVI.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Os quatro setores e os agentes de cada um */}
      <section className="bg-background py-20 md:py-28">
        <div className="container-mavi">
          <BlockHead
            title="Quatro setores, cada um com o seu time de agentes"
            subtitle="Estes são os agentes mais pedidos. Cada setor também pode ganhar agentes exclusivos, criados para um processo que só a sua empresa tem."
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
                  <div className="grid gap-1 py-4 sm:grid-cols-[220px,1fr] sm:gap-6">
                    <dt className="flex items-center gap-2 font-semibold text-foreground">
                      <span className="h-2 w-2 shrink-0 rounded-full border-2 border-primary" aria-hidden="true" />
                      Agente exclusivo
                    </dt>
                    <dd className="text-[15px] leading-relaxed text-muted-foreground">Criado sob medida para um processo da sua área de {s.name.toLowerCase()}.</dd>
                  </div>
                </dl>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* O que sai da mesa da equipe + eficiência */}
      <section className="bg-background py-20 md:py-28">
        <div className="container-mavi">
          <BlockHead
            title="O que sai da mesa da sua equipe"
            subtitle="O trabalho repetitivo passa para o agente. A decisão continua com você."
          />
          <AnimatedSection>
            <div className="hidden grid-cols-[1fr,1.2fr,1.5fr] gap-6 border-b-2 border-foreground pb-3 text-sm font-semibold text-muted-foreground md:grid">
              <span>Tarefa</span>
              <span>Hoje</span>
              <span className="text-primary">Com o setor virtual</span>
            </div>
            <dl>
              {handoffs.map((h) => (
                <div key={h.task} className="grid gap-1 border-b border-border py-4 md:grid-cols-[1fr,1.2fr,1.5fr] md:gap-6">
                  <dt className="font-semibold text-foreground">{h.task}</dt>
                  <dd className="text-[15px] leading-relaxed text-muted-foreground"><span className="font-medium md:hidden">Hoje: </span>{h.today}</dd>
                  <dd className="flex gap-2 text-[15px] leading-relaxed text-foreground">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                    {h.svi}
                  </dd>
                </div>
              ))}
            </dl>
          </AnimatedSection>

          <div className="mt-16 grid gap-10 lg:grid-cols-[1.3fr,1fr]">
            <AnimatedSection className="rounded-2xl border border-border bg-card p-7 shadow-sm md:p-9">
              <h3 className="text-2xl font-semibold tracking-tight text-foreground">Horas de setor funcionando por semana</h3>
              <div className="mt-8 space-y-6">
                <div>
                  <div className="flex items-baseline justify-between text-[15px]">
                    <span className="font-semibold text-foreground">Setor virtual</span>
                    <span className="text-3xl font-semibold tabular-nums tracking-tight text-primary">168 h</span>
                  </div>
                  <div className="mt-2 h-3 rounded-full bg-primary" />
                </div>
                <div>
                  <div className="flex items-baseline justify-between text-[15px]">
                    <span className="font-semibold text-foreground">Jornada CLT de uma pessoa</span>
                    <span className="text-3xl font-semibold tabular-nums tracking-tight text-foreground">44 h</span>
                  </div>
                  <div className="mt-2 h-3 w-[26%] rounded-full bg-foreground/70" />
                </div>
              </div>
              <p className="mt-6 text-[15px] leading-relaxed text-muted-foreground">
                O setor virtual atende de madrugada, no fim de semana e no feriado. São quase quatro vezes as horas da jornada semanal prevista na Constituição (art. 7º, XIII).
              </p>
            </AnimatedSection>
            <AnimatedSection delay={100} className="rounded-2xl border border-border bg-card p-7 shadow-sm md:p-9">
              <h3 className="text-2xl font-semibold tracking-tight text-foreground">Abrir uma vaga ou montar o setor</h3>
              <dl className="mt-6">
                <div className="report-row py-3">
                  <dt className="whitespace-nowrap font-semibold text-foreground">Vaga nova</dt>
                  <dd className="text-[15px] text-muted-foreground">Salário, encargos, férias, 13º, treinamento e recomeçar se a pessoa sair</dd>
                </div>
                <div className="report-row py-3">
                  <dt className="whitespace-nowrap font-semibold text-foreground">Setor virtual</dt>
                  <dd className="text-[15px] text-muted-foreground">Setup único e mensalidade fixa por setor, com supervisão da MAVI</dd>
                </div>
              </dl>
              <p className="mt-6 text-[15px] leading-relaxed text-muted-foreground">Sua equipe fica com o que pede uma pessoa: negociar, decidir e cuidar do cliente que precisa de atenção.</p>
            </AnimatedSection>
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
          <Dialog>
            <div className="mt-12 flex flex-col items-center gap-3 text-center">
              <DialogTrigger asChild>
                <Button variant="hero" size="xl" className="rounded-full">
                  <MonitorPlay className="h-5 w-5" aria-hidden="true" />
                  Ver um escritório virtual em ação
                </Button>
              </DialogTrigger>
              <p className="text-sm text-muted-foreground">Demonstração com os quatro setores e dados fictícios.</p>
            </div>
            <DialogContent className="flex h-[90vh] w-[96vw] max-w-none flex-col gap-0 overflow-hidden p-0 sm:rounded-2xl">
              <div className="border-b border-border px-5 py-3 pr-12">
                <DialogTitle className="text-base font-semibold">Escritório virtual · demonstração</DialogTitle>
                <DialogDescription className="mt-1 text-xs">
                  Empresa fictícia com Marketing, Vendas, Financeiro e Atendimento. Clique numa mesa para ver o que cada agente faz.
                </DialogDescription>
              </div>
              <iframe src="/svi/escritorio-demo.html" title="Escritório virtual de demonstração do Setor Virtual Inteligente" className="w-full flex-1 bg-[#14171a]" allow="fullscreen" />
            </DialogContent>
          </Dialog>
        </div>
      </section>

      <DeliverablesBenefits
        title="O que vem em cada setor"
        subtitle="Implantação completa e acompanhamento todo mês."
        features={features}
        cta={{ label: "Agendar diagnóstico", href: "/contato" }}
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
              <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">Varia conforme os agentes de cada setor, inclusive os exclusivos. Cobre a operação, a supervisão da MAVI e o relatório mensal.</p>
              <dl className="mt-6">
                {sectors.map((s) => (
                  <div key={s.name} className="report-row py-3">
                    <dt className="font-semibold text-foreground">{s.name}</dt>
                    <dd className="text-[15px] text-muted-foreground">Conforme os agentes do setor</dd>
                  </div>
                ))}
              </dl>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <FaqBlock title="Perguntas frequentes" subtitle="Tire suas dúvidas sobre o Setor Virtual Inteligente." faqs={faqs} />

      <FinalCta
        title="Descubra onde a sua empresa pode ter agentes de IA"
        text="No diagnóstico, a MAVI olha os processos do seu negócio e mostra onde agentes de IA podem assumir trabalho: em qual setor, em quais tarefas e por onde começar. A primeira conversa é gratuita."
        primary={{ label: "Agendar diagnóstico gratuito", href: "/contato" }}
      />
    </Layout>
  );
}
