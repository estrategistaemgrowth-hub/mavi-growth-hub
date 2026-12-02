import { Layout } from "@/components/Layout";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { AnimatedSection } from "@/components/AnimatedSection";
import { ServiceHero, ProblemPicker, DeliverablesBenefits, FaqBlock, FinalCta, BlockHead } from "@/components/service/ServiceBlocks";
import { SEO, generateBreadcrumbSchema, generateFAQSchema, generateServiceSchema } from "@/components/SEO";
import { 
  Bot,
  MessageSquare,
  AlertCircle,
  Clock,
  Users,
  Zap,
  Brain,
  RefreshCw,
  Workflow,
  HeadphonesIcon,
  TrendingUp,
  Target
} from "lucide-react";

const problems = [
  { icon: Clock, title: "Time sobrecarregado?", description: "Equipe perdendo tempo com tarefas repetitivas." },
  { icon: AlertCircle, title: "Leads esfriando?", description: "Demora no atendimento fazendo você perder vendas." },
  { icon: Users, title: "Atendimento inconsistente?", description: "Qualidade variando conforme quem atende." },
  { icon: MessageSquare, title: "WhatsApp caótico?", description: "Mensagens perdidas e sem rastreabilidade." },
];

const features = [
  "Implantação de chatbots inteligentes",
  "Fluxos de nutrição de leads automatizados",
  "Integrações com CRM e ferramentas externas",
  "Automação de atendimento 24/7",
  "Qualificação automática de leads por IA",
  "Integração com RD Station, HubSpot e Pipedrive",
  "Transcrição de áudios do WhatsApp",
  "Follow-up automático de vendas",
];

const benefits = [
  { icon: Zap, title: "Resposta imediata", description: "Atendimento instantâneo 24/7, mesmo fora do horário comercial." },
  { icon: Brain, title: "IA que qualifica", description: "Inteligência artificial que identifica os melhores leads." },
  { icon: TrendingUp, title: "Escala sem custo", description: "Atenda mais clientes sem aumentar a equipe." },
  { icon: Target, title: "Zero leads perdidos", description: "Cada contato é capturado e acompanhado até a venda." },
];

const automations = [
  { icon: MessageSquare, title: "Chatbot WhatsApp", description: "Atendimento automático com IA no WhatsApp Business" },
  { icon: Workflow, title: "Fluxos de nutrição", description: "Sequências automatizadas de e-mail e mensagens" },
  { icon: HeadphonesIcon, title: "Atendimento 24/7", description: "Suporte ininterrupto sem precisar de equipe" },
  { icon: RefreshCw, title: "Follow-up automático", description: "Lembretes e recontatos que não deixam lead esfriar" },
];

const stats = [
  { end: 70, prefix: "-", suffix: "%", label: "Tempo de resposta" },
  { end: 40, prefix: "+", suffix: "%", label: "Taxa de conversão" },
  { end: 24, prefix: "", suffix: "/7", label: "Atendimento ativo" },
  { end: 0, prefix: "", suffix: "", label: "Leads perdidos", isZero: true },
];

const faqs = [
  {
    question: "Preciso ter um time técnico para usar as automações?",
    answer: "Não! Configuramos tudo e entregamos funcionando. Você só precisa acompanhar os resultados. Oferecemos treinamento para que seu time saiba operar o dia a dia."
  },
  {
    question: "O chatbot consegue responder perguntas complexas?",
    answer: "Sim, nossos chatbots usam IA (GPT) e são treinados com informações do seu negócio. Para casos que exigem atendimento humano, a conversa é transferida automaticamente."
  },
  {
    question: "Funciona com qualquer CRM?",
    answer: "Integramos com os CRMs mais usados, como RD Station, HubSpot e Pipedrive. Se você já usa outro, avaliamos a integração no diagnóstico."
  },
  {
    question: "Como funciona a automação de WhatsApp?",
    answer: "Utilizamos a API oficial do WhatsApp Business para garantir estabilidade e segurança. O chatbot atende, qualifica e, quando necessário, transfere para um atendente humano."
  },
  {
    question: "Quanto tempo leva para implementar?",
    answer: "Automações básicas ficam prontas em 7 a 14 dias. Projetos mais complexos com múltiplas integrações levam de 3 a 4 semanas para implementação completa."
  },
];

export default function ServicoAutomacao() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Início", url: "/" },
    { name: "Serviços", url: "/servicos" },
    { name: "Automação e IA", url: "/servicos/automacao" },
  ]);

  const faqSchema = generateFAQSchema(faqs);

  const serviceSchema = generateServiceSchema({
    name: "Automação e IA para Vendas - Chatbots e Fluxos",
    description: "Chatbots inteligentes, automação de WhatsApp e fluxos de nutrição para escalar vendas sem aumentar equipe.",
    url: "/servicos/automacao",
  });

  const combinedSchema = {
    "@context": "https://schema.org",
    "@graph": [breadcrumbSchema, faqSchema, serviceSchema],
  };

  return (
    <Layout>
      <SEO
        title="Automação e IA para Vendas - Chatbots e Fluxos"
        description="Chatbots inteligentes com IA, automação de WhatsApp e fluxos de nutrição. Atendimento 24/7, qualificação automática e integração com CRM."
        canonical="/servicos/automacao"
        schemaMarkup={combinedSchema}
      />

      <ServiceHero
        icon={Bot}
        badge="Automação & IA"
        title={<>Escale vendas com <span className="text-primary">inteligência artificial</span></>}
        lead="Implantamos chatbots, fluxos automatizados e integrações com CRM para escalar suas vendas e suporte sem aumentar a equipe."
        primary={{ label: "Quero automatizar meu negócio", href: "/contato" }}
        secondary={{ label: "Ver cases", href: "/cases" }}
        stats={stats.map((s) => ({
          label: s.label,
          value: s.isZero ? "0" : <AnimatedCounter end={s.end} prefix={s.prefix} suffix={s.suffix} />,
        }))}
      />

      <ProblemPicker
        title="Isso soa familiar?"
        subtitle="Se você enfrenta algum desses problemas, podemos ajudar."
        problems={problems}
      />

      {/* Tipos de automação */}
      <section className="bg-background py-20 md:py-28">
        <div className="container-mavi">
          <BlockHead title="Tipos de automação" subtitle="Soluções para cada necessidade do seu negócio." />
          <div className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
            {automations.map((a) => (
              <AnimatedSection key={a.title} className="border-t-2 border-foreground py-6">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-secondary text-muted-foreground">
                  <a.icon className="h-[18px] w-[18px]" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <h3 className="mb-2 mt-5 text-lg font-semibold tracking-tight text-foreground">{a.title}</h3>
                <p className="text-[15px] leading-relaxed text-muted-foreground">{a.description}</p>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <DeliverablesBenefits
        title="O que entregamos"
        subtitle="Automação inteligente para atendimento e vendas."
        features={features}
        cta={{ label: "Solicitar Proposta", href: "/contato" }}
        benefitsTitle="Benefícios para o seu negócio"
        benefits={benefits}
      />

      {/* Casos de uso: contexto, o que a automação faz, resultado */}
      <section className="bg-background py-20 md:py-28">
        <div className="container-mavi">
          <BlockHead title="Casos de uso" subtitle="Veja como a automação transforma diferentes operações." />
          <div className="border-t-2 border-foreground">
            {[
              {
                tag: "E-commerce",
                title: "Recuperação de carrinho",
                text: "Chatbot que identifica abandonos de carrinho e envia mensagens personalizadas com incentivos para concluir a compra.",
                result: "+25% de recuperação",
              },
              {
                tag: "Serviços",
                title: "Qualificação de leads",
                text: "IA que qualifica leads automaticamente, fazendo perguntas estratégicas e direcionando apenas os mais quentes para o time comercial.",
                result: "-60% de leads frios",
              },
              {
                tag: "Suporte",
                title: "Atendimento 24/7",
                text: "Chatbot que responde dúvidas frequentes, rastreia pedidos e resolve problemas simples sem intervenção humana.",
                result: "-70% de tickets",
              },
            ].map((c) => (
              <AnimatedSection key={c.title}>
                <div className="grid gap-3 border-b border-border py-7 md:grid-cols-[160px,1fr,220px] md:items-center md:gap-10">
                  <span className="w-fit rounded-full bg-secondary px-3 py-1 text-sm font-medium text-muted-foreground">{c.tag}</span>
                  <div>
                    <h3 className="text-lg font-semibold tracking-tight text-foreground">{c.title}</h3>
                    <p className="mt-1 text-[15px] leading-relaxed text-muted-foreground">{c.text}</p>
                  </div>
                  <p className="flex items-center gap-2 text-xl font-semibold tabular-nums tracking-tight text-foreground md:justify-end">
                    <TrendingUp className="h-[18px] w-[18px] shrink-0 text-muted-foreground" strokeWidth={1.5} aria-hidden="true" />
                    {c.result}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <FaqBlock title="Perguntas frequentes" subtitle="Tire suas dúvidas sobre automação e IA." faqs={faqs} />

      <FinalCta
        title="Quer automatizar seu atendimento?"
        text="Converse com nosso time e descubra como a automação com IA pode transformar seu negócio."
        primary={{ label: "Falar com especialista", href: "/contato" }}
        secondary={{ label: "Ver cases", href: "/cases" }}
      />
    </Layout>
  );
}
