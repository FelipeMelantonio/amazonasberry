import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Sparkles, Heart, Store, MapPin, Phone, Clock, ChevronRight } from "lucide-react";
import heroImg from "@/assets/hero-acai.jpg";
import berriesImg from "@/assets/acai-berries.jpg";
import shopImg from "@/assets/shop-interior.jpg";
import { ProductCarousel } from "@/components/ProductCarousel";
import { SectionHeading } from "@/components/SectionHeading";
import { products } from "@/data/products";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Amazonas Berry — O açaí mais cremoso do Brasil" },
      { name: "description", content: "Peça online o açaí natural mais delicioso da cidade. Bowls, sorvetes, milk-shakes e potões direto da Amazônia." },
      { property: "og:title", content: "Amazonas Berry — O açaí mais cremoso do Brasil" },
      { property: "og:description", content: "Peça online o açaí natural mais delicioso da cidade." },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      <Sobre />
      <ProdutosSection />
      <FaqSection />
      <FranquiasTeaser />
      <OndeEncontrarTeaser />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative -mt-16 min-h-[92vh] flex items-center overflow-hidden">
      <img
        src={heroImg}
        alt="Açaí cremoso"
        width={1920}
        height={1280}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background/70 to-background/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/60" />

      <div className="container relative mx-auto px-4 md:px-8 pt-32 pb-16">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-leaf/20 border border-leaf/30 text-leaf text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3 h-3" /> Direto da Amazônia
          </span>
          <h1 className="mt-6 font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.95]">
            O açaí e sorvete mais
            <span className="block text-gradient-brand">cremosos do Brasil</span>
            estão aqui!
          </h1>
          <p className="mt-6 max-w-xl text-lg text-foreground/80">
            Peça agora pelo nosso site e receba em casa, ou venha provar a experiência completa em nossa loja.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              to="/produtos"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-leaf text-leaf-foreground font-bold text-base hover:bg-leaf/90 transition shadow-[var(--shadow-brand)]"
            >
              Faça seu pedido <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/sobre"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-full border border-border text-foreground font-semibold text-base hover:bg-surface transition"
            >
              Conheça a marca
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-6 max-w-lg">
            <Stat n="10+" label="anos de mercado" />
            <Stat n="20+" label="sabores" />
            <Stat n="15+" label="toppings" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ n, label }: { n: string; label: string }) {
  return (
    <div>
      <p className="font-display text-3xl md:text-4xl font-bold text-gradient-brand">{n}</p>
      <p className="text-xs text-muted-foreground uppercase tracking-wider mt-1">{label}</p>
    </div>
  );
}

function Sobre() {
  return (
    <section className="container mx-auto px-4 md:px-8 py-24 md:py-32">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <div className="relative">
          <img
            src={berriesImg}
            alt="Açaí da Amazônia"
            loading="lazy"
            width={1280}
            height={960}
            className="rounded-3xl shadow-[var(--shadow-card)] w-full"
          />
          <div className="absolute -bottom-6 -right-6 hidden md:block bg-leaf text-leaf-foreground rounded-2xl p-6 max-w-[200px] shadow-[var(--shadow-brand)]">
            <p className="font-display text-3xl font-bold leading-none">10+</p>
            <p className="text-sm font-semibold mt-1">anos levando o melhor açaí até você</p>
          </div>
        </div>

        <div>
          <SectionHeading
            eyebrow="Sobre a Amazonas Berry"
            title={<>O verdadeiro açaí, do <span className="text-gradient-brand">jeito que você ama</span></>}
          />
          <div className="mt-6 space-y-4 text-muted-foreground">
            <p>
              Na Amazonas Berry, nosso foco é oferecer açaí de qualidade superior, diretamente da
              Amazônia, garantindo o sabor autêntico e os nutrientes essenciais da fruta. Com
              <strong className="text-foreground"> 10 anos de experiência</strong> e um compromisso
              inabalável com a excelência, estamos continuamente inovando e expandindo nossas operações.
            </p>
            <p>
              Ao longo dos anos, a empresa vem experimentando um crescimento consistente no número
              de lojas, expandindo sua presença de forma significativa, reconhecida pelo mercado pela
              qualidade excepcional do seu açaí e pelo uso de ingredientes naturais.
            </p>
          </div>

          <div className="mt-10 grid sm:grid-cols-3 gap-4">
            <Pillar icon={<Sparkles className="w-5 h-5" />} title="Personalização">
              Ampla gama de produtos, incluindo opções com açaí, frutas tropicais e versões orgânicas.
            </Pillar>
            <Pillar icon={<Heart className="w-5 h-5" />} title="Atendimento">
              Foco em experiência do cliente, cada interação positiva e satisfatória.
            </Pillar>
            <Pillar icon={<Store className="w-5 h-5" />} title="Ambiente">
              Lojas aconchegantes, projetadas para uma experiência positiva.
            </Pillar>
          </div>
        </div>
      </div>
    </section>
  );
}

function Pillar({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div className="p-5 rounded-2xl bg-surface border border-border hover:border-brand/50 transition-colors">
      <div className="w-10 h-10 rounded-xl bg-brand/20 text-leaf flex items-center justify-center mb-3">
        {icon}
      </div>
      <h3 className="font-display text-base font-bold">{title}</h3>
      <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">{children}</p>
    </div>
  );
}

function ProdutosSection() {
  return (
    <section className="py-24 md:py-32 relative">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
          <SectionHeading
            eyebrow="Nossos Produtos"
            title={<>Do potinho ao potão, no <span className="text-gradient-brand">tamanho perfeito</span> pra você</>}
            description="Açaí cremoso, sorvetes artesanais, milk-shakes gourmet e muito mais. Escolha, personalize e peça em poucos cliques."
          />
          <Link
            to="/produtos"
            className="inline-flex items-center gap-1 text-leaf font-semibold hover:gap-2 transition-all"
          >
            Ver catálogo completo <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <ProductCarousel products={products} />
      </div>
    </section>
  );
}

const faqs = [
  {
    q: "De onde vêm os ingredientes utilizados pela Amazonas Berry?",
    a: "Nossos ingredientes vêm diretamente da Amazônia, garantindo qualidade, frescor e o sabor autêntico do açaí. Trabalhamos com fornecedores que praticam a colheita sustentável.",
  },
  {
    q: "Quais são as opções de compra disponíveis na Amazonas Berry?",
    a: "Você pode comprar diretamente pelo nosso site, no balcão das lojas físicas ou por delivery via iFood e WhatsApp.",
  },
  {
    q: "Quais tamanhos de porções a Amazonas Berry oferece?",
    a: "Temos copos de 230ml, 270ml, 500ml e 720ml, além do nosso famoso potão de 1L e 2L para levar para casa.",
  },
  {
    q: "Como é o atendimento na Amazonas Berry?",
    a: "Nosso atendimento é nossa marca. Treinamos cada colaborador para garantir uma experiência calorosa, ágil e personalizada.",
  },
  {
    q: "Qual a visão de futuro da Amazonas Berry?",
    a: "Crescer de forma sustentável, expandindo nossa rede de franquias e levando o melhor açaí do Brasil para cada vez mais cidades.",
  },
  {
    q: "Como a Amazonas Berry garante a melhor experiência aos seus clientes?",
    a: "Com ingredientes selecionados, ambiente acolhedor, atendimento excepcional e uma operação cada vez mais conectada ao cliente.",
  },
];

function FaqSection() {
  return (
    <section className="container mx-auto px-4 md:px-8 py-24 md:py-32">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <div>
          <SectionHeading
            eyebrow="Dúvidas Frequentes"
            title={<>Confira as dúvidas <span className="text-gradient-brand">mais comuns</span></>}
            description="Tirou todas? Se ainda restou alguma, chama a gente no WhatsApp."
          />
          <Accordion type="single" collapsible className="mt-8">
            {faqs.map((f, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border-border">
                <AccordionTrigger className="text-left font-semibold hover:text-leaf hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className="lg:order-first">
          <div className="relative rounded-3xl overflow-hidden aspect-[4/5] max-w-md mx-auto bg-gradient-to-br from-brand/40 to-leaf/20 p-8">
            <img
              src={shopImg}
              alt="Loja Amazonas Berry"
              loading="lazy"
              width={1280}
              height={960}
              className="absolute inset-0 w-full h-full object-cover opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
            <div className="absolute bottom-8 left-8 right-8">
              <p className="font-display text-2xl font-bold">Ambiente acolhedor</p>
              <p className="text-sm text-foreground/80 mt-1">para você curtir o melhor açaí com quem você ama.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FranquiasTeaser() {
  return (
    <section className="container mx-auto px-4 md:px-8">
      <div className="relative overflow-hidden rounded-3xl p-10 md:p-16 bg-gradient-to-br from-brand to-brand-glow shadow-[var(--shadow-brand)]">
        <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-leaf/30 blur-3xl" />
        <div className="relative grid md:grid-cols-2 gap-8 items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-leaf">Franquias</p>
            <h2 className="mt-3 font-display text-3xl md:text-5xl font-bold text-white leading-tight">
              Seja um franqueado Amazonas Berry
            </h2>
            <p className="mt-4 text-white/85 max-w-lg">
              Junte-se a uma marca sólida, inovadora e apaixonada por oferecer a melhor experiência em
              sabores aos clientes.
            </p>
          </div>
          <div className="flex md:justify-end">
            <Link
              to="/franquias"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-background text-foreground font-bold hover:bg-leaf hover:text-leaf-foreground transition"
            >
              Quero ser franqueado <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function OndeEncontrarTeaser() {
  return (
    <section className="container mx-auto px-4 md:px-8 pt-24">
      <SectionHeading
        eyebrow="Onde Encontrar"
        title={<>Venha provar a <span className="text-gradient-brand">experiência completa</span></>}
        align="center"
      />
      <div className="mt-10 grid md:grid-cols-3 gap-4 max-w-4xl mx-auto">
        <InfoCard icon={<MapPin className="w-5 h-5" />} title="Endereço">
          R. Milton Merlk Jaqueta, 191<br />Vl Carmelo — Botucatu/SP
        </InfoCard>
        <InfoCard icon={<Phone className="w-5 h-5" />} title="WhatsApp">
          (11) 94109-1607
        </InfoCard>
        <InfoCard icon={<Clock className="w-5 h-5" />} title="Horário">
          Todos os dias<br />11h às 21h45
        </InfoCard>
      </div>
      <div className="mt-8 text-center">
        <Link to="/onde-encontrar" className="inline-flex items-center gap-1 text-leaf font-semibold hover:gap-2 transition-all">
          Ver no mapa <ChevronRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}

function InfoCard({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div className="p-6 rounded-2xl bg-surface border border-border text-center">
      <div className="w-11 h-11 mx-auto rounded-xl bg-brand/20 text-leaf flex items-center justify-center mb-3">
        {icon}
      </div>
      <h3 className="font-display font-bold text-base">{title}</h3>
      <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{children}</p>
    </div>
  );
}
