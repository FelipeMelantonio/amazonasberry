import { createFileRoute } from "@tanstack/react-router";
import { BriefcaseBusiness, Leaf, MessageCircle, Phone, Settings, TrendingUp, Users } from "lucide-react";
import careerImg from "@/assets/pote-acai-background.png";

export const Route = createFileRoute("/franquias")({
  head: () => ({
    meta: [
      { title: "Franquias Amazonas Berry" },
      { name: "description", content: "Franquias, carreiras e licenciamento da marca Amazonas Berry." },
    ],
  }),
  component: Franquias,
});

const cards = [
  {
    icon: <Users className="h-5 w-5" />,
    title: "Base de Clientes",
    text: "A Amazonas Berry mantém uma base sólida de clientes fiéis, conquistados pela consistente entrega de qualidade e serviço ao cliente excepcional.",
  },
  {
    icon: <Leaf className="h-5 w-5" />,
    title: "Responsabilidade Social e Ambiental",
    text: "A empresa prioriza práticas sustentáveis em toda a cadeia de produção, desde a colheita do açaí até o descarte responsável de resíduos.",
  },
  {
    icon: <Settings className="h-5 w-5" />,
    title: "Flexibilidade Operacional",
    text: "A Amazonas Berry ajusta sua produção e operações conforme as flutuações sazonais e demandas do mercado, aumentando a produção durante picos de demanda, como na alta temporada ou eventos especiais.",
  },
  {
    icon: <TrendingUp className="h-5 w-5" />,
    title: "Inovação em Processos",
    text: "A empresa investe em inovação não apenas em produtos, mas também em processos operacionais. Isso inclui a implementação de novas tecnologias para otimização da produção e logística.",
  },
];

function Franquias() {
  return (
    <div className="container mx-auto px-4 py-16 md:px-8 md:py-24">
      <div className="grid items-center gap-10 rounded-lg bg-surface p-6 md:grid-cols-2 md:p-10">
        <img src={careerImg} alt="Pote de açaí Amazonas Berry" className="max-h-[440px] w-full object-contain" />
        <div>
          <h1 className="mt-3 font-display text-4xl font-bold md:text-5xl">Trabalhe Conosco</h1>
          <p className="mt-4 text-muted-foreground">
            Junte-se à nós e faça parte de uma equipe comprometida com a excelência e a sustentabilidade.
            Oferecemos um ambiente dinâmico e oportunidades de crescimento. Venha construir um futuro promissor
            conosco!
          </p>
          <a
            href="#"
            className="mt-6 inline-flex items-center gap-2 rounded-md bg-leaf px-6 py-3 font-bold text-leaf-foreground transition hover:bg-leaf/90"
          >
            <BriefcaseBusiness className="h-4 w-4" />
            Entre em contato
          </a>
        </div>
      </div>

      <div className="mx-auto mt-20 max-w-6xl text-center">
        <h2 className="font-display text-5xl font-bold leading-[1.05] md:text-6xl">
          Franquias Amazonas Berry
        </h2>
        <p className="mx-auto mt-6 max-w-4xl text-lg text-muted-foreground">
          Se você busca uma oportunidade de negócio de sucesso no setor de alimentação, torne-se um licenciado da
          marca. Somos uma marca sólida, inovadora e apaixonada por oferecer a melhor experiência em sabores aos
          nossos clientes.
        </p>
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {cards.map((card) => (
          <div
            key={card.title}
            className="group rounded-lg border border-border bg-surface p-6 transition duration-300 hover:-translate-y-1 hover:border-leaf/60 hover:bg-surface-2 hover:shadow-[var(--shadow-brand)]"
          >
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-md bg-brand/20 text-leaf transition group-hover:bg-leaf group-hover:text-leaf-foreground">
              {card.icon}
            </div>
            <h3 className="font-display text-xl font-bold">{card.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{card.text}</p>
          </div>
        ))}
      </div>

      <div className="relative mt-10 overflow-hidden rounded-lg border border-leaf/25 bg-surface p-8 shadow-[var(--shadow-card)] md:p-12">
        <div className="absolute inset-0 bg-gradient-to-br from-brand/35 via-surface to-leaf/10" />
        <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-leaf/10 blur-3xl" />
        <p className="relative max-w-4xl text-lg font-medium text-foreground">
          Ao investir na Amazonas Berry, você tem a vantagem de contar com nosso know-how consolidado no mercado.
          Além disso, oferecemos suporte desde a abertura da parceria até o funcionamento diário do negócio.
        </p>
        <div className="relative mt-8 flex flex-wrap gap-3">
          <a href="#" className="inline-flex items-center gap-2 rounded-md bg-leaf px-6 py-3 font-bold text-leaf-foreground">
            <MessageCircle className="h-4 w-4" /> Entre em contato
          </a>
          <a
            href="tel:1438152514"
            className="inline-flex items-center gap-2 rounded-md border border-border bg-background/40 px-6 py-3 font-semibold text-foreground transition hover:border-leaf hover:text-leaf"
          >
            <Phone className="h-4 w-4" /> 14 3815-2514
          </a>
        </div>
      </div>
    </div>
  );
}
