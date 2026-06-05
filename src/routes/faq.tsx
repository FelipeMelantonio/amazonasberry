import { createFileRoute } from "@tanstack/react-router";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import shop from "@/assets/product-acai-cup.jpg";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "Dúvidas Frequentes — Amazonas Berry" },
      { name: "description", content: "Tire suas dúvidas sobre os produtos, atendimento e serviços da Amazonas Berry." },
    ],
  }),
  component: Faq,
});

const faqs = [
  { q: "De onde vêm os ingredientes utilizados pela Amazonas Berry?", a: "Nossos ingredientes vêm diretamente da Amazônia, garantindo qualidade, frescor e o sabor autêntico do açaí. Trabalhamos com fornecedores que praticam a colheita sustentável." },
  { q: "Quais são as opções de compra disponíveis na Amazonas Berry?", a: "Você pode comprar diretamente pelo nosso site, no balcão das lojas físicas ou por delivery via iFood e WhatsApp." },
  { q: "Quais tamanhos de porções a Amazonas Berry oferece?", a: "Temos copos de 230ml, 270ml, 500ml e 720ml, além do nosso famoso potão de 1L e 2L para levar para casa." },
  { q: "Como é o atendimento na Amazonas Berry?", a: "Nosso atendimento é nossa marca. Treinamos cada colaborador para garantir uma experiência calorosa, ágil e personalizada." },
  { q: "Qual a visão de futuro da Amazonas Berry?", a: "Crescer de forma sustentável, expandindo nossa rede de franquias e levando o melhor açaí do Brasil para cada vez mais cidades." },
  { q: "Como a Amazonas Berry garante a melhor experiência aos seus clientes?", a: "Com ingredientes selecionados, ambiente acolhedor, atendimento excepcional e uma operação cada vez mais conectada ao cliente." },
];

function Faq() {
  return (
    <div className="container mx-auto px-4 md:px-8 py-16 md:py-24">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-leaf">FAQ</p>
        <h1 className="mt-3 font-display text-5xl md:text-6xl font-bold leading-[1.05]">
          Dúvidas <span className="text-gradient-brand">Frequentes</span>
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">Confira as dúvidas mais comuns sobre a Amazonas Berry.</p>
      </div>

      <div className="mt-16 grid lg:grid-cols-[1fr_400px] gap-12 lg:gap-16 items-start">
        <Accordion type="single" collapsible defaultValue="item-0">
          {faqs.map((f, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="border-border">
              <AccordionTrigger className="text-left font-semibold py-5 hover:text-leaf hover:no-underline">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="hidden lg:block sticky top-24">
          <img src={shop} alt="Açaí Amazonas Berry" loading="lazy" width={1024} height={1024} className="rounded-3xl w-full" />
        </div>
      </div>
    </div>
  );
}
