import { createFileRoute, Link } from "@tanstack/react-router";
import { Sparkles, Heart, Store, Leaf, ArrowRight } from "lucide-react";
import berries from "@/assets/acai-berries.jpg";
import bowl from "@/assets/product-acai-bowl.jpg";
import { SectionHeading } from "@/components/SectionHeading";

export const Route = createFileRoute("/sobre")({
  head: () => ({
    meta: [
      { title: "Sobre Nós — Amazonas Berry" },
      { name: "description", content: "Conheça a história da Amazonas Berry e nossos 10+ anos de experiência com o melhor açaí." },
    ],
  }),
  component: Sobre,
});

function Sobre() {
  return (
    <div className="container mx-auto px-4 md:px-8 py-16 md:py-24">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-leaf">Quem somos</p>
        <h1 className="mt-3 font-display text-5xl md:text-6xl font-bold leading-[1.05]">
          Sobre a <span className="text-gradient-brand">Amazonas Berry</span>
        </h1>
      </div>

      <div className="mt-16 grid lg:grid-cols-2 gap-12 items-center">
        <img src={berries} alt="Açaí" loading="lazy" width={1280} height={960} className="rounded-3xl w-full" />
        <div className="space-y-4 text-muted-foreground leading-relaxed">
          <p>
            Na Amazonas Berry, nosso foco é oferecer açaí de qualidade superior, diretamente da Amazônia,
            garantindo o sabor autêntico e os nutrientes essenciais da fruta. Com
            <strong className="text-foreground"> 10 anos de experiência</strong>, somos um compromisso
            inabalável com a excelência, estamos continuamente inovando e expandindo nossas operações para
            atender à crescente demanda por nossos produtos únicos.
          </p>
          <p>
            Nosso objetivo é garantir a satisfação do cliente através de um açaí excepcional e um serviço
            de primeira classe, consolidando nossa posição como líderes no mercado da fruta.
          </p>
        </div>
      </div>

      <div className="mt-20 grid lg:grid-cols-2 gap-12 items-center">
        <div className="lg:order-2">
          <img src={bowl} alt="Bowl de açaí" loading="lazy" width={1024} height={1024} className="rounded-3xl w-full" />
        </div>
        <div className="space-y-4 text-muted-foreground leading-relaxed">
          <p>
            Ao longo dos anos, a empresa vem experimentando um crescimento consistente no número de lojas,
            expandindo sua presença de forma significativa. A Amazonas Berry é reconhecida pelo mercado pela
            qualidade excepcional do seu açaí.
          </p>
          <p>
            Utilizando métodos de produção sustentáveis e ingredientes naturais de alta qualidade, a empresa
            garante um produto final que se destaca pelo seu sabor autêntico.
          </p>
          <p>
            Além do açaí tradicional, a empresa investe em inovação, oferecendo variedades que atendem às
            preferências diversificadas dos consumidores, como opções orgânicas, sem açúcar adicionado e
            combinações com frutas tropicais.
          </p>
        </div>
      </div>

      <SectionHeading
        eyebrow="Nossos pilares"
        title={<>O que nos torna <span className="text-gradient-brand">únicos</span></>}
        align="center"
      />
      <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Pillar icon={<Sparkles className="w-5 h-5" />} title="Personalização de Produtos">
          Ampla gama de produtos de açaí, incluindo opções com frutas tropicais e versões orgânicas.
        </Pillar>
        <Pillar icon={<Heart className="w-5 h-5" />} title="Atendimento Excepcional">
          Forte foco na experiência do cliente, garantindo cada interação positiva e satisfatória.
        </Pillar>
        <Pillar icon={<Store className="w-5 h-5" />} title="Ambiente Aconchegante">
          Nossas lojas são projetadas para uma experiência positiva durante a visita.
        </Pillar>
        <Pillar icon={<Leaf className="w-5 h-5" />} title="Sustentabilidade">
          Práticas sustentáveis em toda a cadeia de produção, desde a colheita até o descarte.
        </Pillar>
      </div>

      <div className="mt-20 p-10 md:p-16 rounded-3xl bg-gradient-to-br from-brand to-brand-glow text-center">
        <h2 className="font-display text-3xl md:text-5xl font-bold text-white">Pronto para provar?</h2>
        <Link
          to="/produtos"
          className="mt-6 inline-flex items-center gap-2 px-7 py-4 rounded-full bg-leaf text-leaf-foreground font-bold hover:bg-leaf/90 transition"
        >
          Faça seu pedido <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}

function Pillar({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div className="p-6 rounded-2xl bg-surface border border-border">
      <div className="w-11 h-11 rounded-xl bg-brand/20 text-leaf flex items-center justify-center mb-4">{icon}</div>
      <h3 className="font-display text-base font-bold">{title}</h3>
      <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{children}</p>
    </div>
  );
}
