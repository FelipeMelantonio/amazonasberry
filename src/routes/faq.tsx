import { createFileRoute } from "@tanstack/react-router";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import faqImg from "@/assets/copo-acai-duvidas.webp";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "Dúvidas Frequentes — Amazonas Berry" },
      { name: "description", content: "Confira as dúvidas mais comuns sobre a Amazonas Berry." },
    ],
  }),
  component: Faq,
});

const faqs = [
  {
    q: "De onde vêm os ingredientes utilizados pela Amazonas Berry?",
    a: "A Amazonas Berry utiliza ingredientes de alta qualidade provenientes de fontes sustentáveis, garantindo a transparência sobre a origem de cada componente.",
  },
  {
    q: "Quais são as opções de compra disponíveis na Amazonas Berry?",
    a: "A Amazonas Berry oferece várias opções de compra, incluindo lojas físicas bem localizadas e uma presença online robusta.",
  },
  {
    q: "Quais tamanhos de porções a Amazonas Berry oferece?",
    a: "A Amazonas Berry oferece uma variedade de tamanhos de porções para atender às diferentes necessidades e preferências dos clientes.",
  },
  {
    q: "Como é o atendimento na Amazonas Berry?",
    a: "A equipe é treinada para entender as necessidades dos clientes e proporcionar um atendimento cordial e eficiente.",
  },
  {
    q: "Qual a visão de futura da Amazonas Berry?",
    a: "Com base em seu histórico de crescimento sólido, a Amazonas Berry continua a explorar novas oportunidades de expansão, mantendo o compromisso com a qualidade e a sustentabilidade.",
  },
  {
    q: "Como a Amazonas Berry garante a melhor experiência aos seus clientes?",
    a: "A Amazonas Berry valoriza o feedback dos clientes, utilizando-o para aprimorar produtos e serviços, garantindo uma experiência personalizada.",
  },
];

function Faq() {
  return (
    <div className="container mx-auto px-4 py-16 md:px-8 md:py-24">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-leaf">Dúvidas Frequentes</p>
        <h1 className="mt-3 font-display text-5xl font-bold leading-[1.05] md:text-6xl">
          Confira as dúvidas mais comuns!
        </h1>
      </div>

      <div className="mt-16 grid items-start gap-12 lg:grid-cols-[1fr_420px]">
        <Accordion type="single" collapsible defaultValue="item-0">
          {faqs.map((f, i) => (
            <AccordionItem key={f.q} value={`item-${i}`} className="border-border">
              <AccordionTrigger className="py-5 text-left font-semibold hover:text-leaf hover:no-underline">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <img src={faqImg} alt="Copo de açaí Amazonas Berry" loading="lazy" className="hidden w-full rounded-lg lg:block" />
      </div>
    </div>
  );
}
