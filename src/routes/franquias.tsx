import { createFileRoute } from "@tanstack/react-router";
import { Users, Leaf, Settings, TrendingUp, Phone, MessageCircle } from "lucide-react";
import berries from "@/assets/acai-berries.jpg";

export const Route = createFileRoute("/franquias")({
  head: () => ({
    meta: [
      { title: "Franquias — Amazonas Berry" },
      { name: "description", content: "Seja um franqueado Amazonas Berry. Conheça nosso modelo de negócio e venha crescer com a gente." },
    ],
  }),
  component: Franquias,
});

const pillars = [
  { icon: <Users className="w-5 h-5" />, title: "Base de Clientes", desc: "A Amazonas Berry mantém uma base sólida de clientes fiéis, conquistados pela consistente entrega de qualidade e serviço ao cliente excepcional." },
  { icon: <Leaf className="w-5 h-5" />, title: "Responsabilidade Social e Ambiental", desc: "A empresa prioriza práticas sustentáveis em toda a cadeia de produção, desde a colheita do açaí até o descarte responsável de resíduos." },
  { icon: <Settings className="w-5 h-5" />, title: "Flexibilidade Operacional", desc: "Ajustamos a produção e operações conforme as flutuações sazonais e demandas do mercado, aumentando a produção em picos de demanda." },
  { icon: <TrendingUp className="w-5 h-5" />, title: "Inovação em Processos", desc: "Investimos em inovação em produtos, processos operacionais e implementação de novas tecnologias para otimização de produção e logística." },
];

function Franquias() {
  return (
    <div className="container mx-auto px-4 md:px-8 py-16 md:py-24">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-leaf">Carreiras & Franquias</p>
        <h1 className="mt-3 font-display text-5xl md:text-6xl font-bold leading-[1.05]">
          Franquias <span className="text-gradient-brand">Amazonas Berry</span>
        </h1>
      </div>

      <div className="mt-12 relative overflow-hidden rounded-3xl">
        <img src={berries} alt="Açaí" width={1280} height={600} className="w-full h-[300px] md:h-[420px] object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
          <p className="max-w-3xl text-lg md:text-xl text-foreground font-medium">
            Se você busca uma oportunidade de negócio de sucesso no setor de alimentação, torne-se um
            licenciado da marca. Somos uma marca sólida, inovadora e apaixonada por oferecer a melhor
            experiência em sabores aos nossos clientes.
          </p>
        </div>
      </div>

      <div className="mt-16 grid sm:grid-cols-2 gap-4">
        {pillars.map((p) => (
          <div key={p.title} className="p-6 md:p-8 rounded-2xl bg-surface border border-border hover:border-leaf/50 transition">
            <div className="w-11 h-11 rounded-xl bg-brand/20 text-leaf flex items-center justify-center mb-4">{p.icon}</div>
            <h3 className="font-display text-xl font-bold">{p.title}</h3>
            <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{p.desc}</p>
          </div>
        ))}
      </div>

      <div className="mt-16 p-10 md:p-16 rounded-3xl bg-gradient-to-br from-brand to-brand-glow text-center">
        <h2 className="font-display text-2xl md:text-4xl font-bold text-white max-w-3xl mx-auto">
          Ao investir na Amazonas Berry, você tem a vantagem de contar com nosso know-how consolidado no mercado.
        </h2>
        <p className="mt-4 text-white/85 max-w-2xl mx-auto">
          Além disso, oferecemos suporte desde a abertura da parceria até o funcionamento diário do negócio.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a href="#" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-leaf text-leaf-foreground font-bold hover:bg-leaf/90">
            <MessageCircle className="w-4 h-4" /> Entre em contato
          </a>
          <span className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/30 text-white font-semibold">
            <Phone className="w-4 h-4" /> ou pelo telefone 14 3815-5514
          </span>
        </div>
      </div>
    </div>
  );
}
