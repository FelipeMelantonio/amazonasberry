import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  Images,
  MapPin,
  MessageCircle,
  Phone,
  Users,
  Leaf,
  Settings,
  TrendingUp,
} from "lucide-react";
import heroImg from "@/assets/pote-acai-background.png";
import logo from "@/assets/logo-308x123.webp";
import sobreImg1 from "@/assets/copo-acai-1.png";
import sobreImg2 from "@/assets/copo-acai-2.png";
import acaiFruta1 from "@/assets/acai-fruta-1.webp";
import acaiFruta2 from "@/assets/acai-fruta-2.webp";
import acaiFruta3 from "@/assets/acai-fruta-3.webp";
import acaiCarousel1 from "@/assets/copo-acai-carrossel1.png";
import acaiCarousel2 from "@/assets/copo-acai-carrossel-2.png";
import milkshake1 from "@/assets/milkshake-carrossel-1.webp";
import milkshake2 from "@/assets/milkshake-carrossel-2.webp";
import faqImg from "@/assets/copo-acai-duvidas.webp";
import mosaicAcai from "@/assets/acai-na-praia-mosaico.webp";
import mosaicBeach from "@/assets/beach-tennis-mosaico.webp";
import mosaicAtletas from "@/assets/atletas-amazonas-mosaico.webp";
import mosaicAcompanhamentos from "@/assets/copo-acompanhamentos-mosaico.webp";
import mosaicIfood from "@/assets/peca-no-ifood-mosaico.webp";
import mosaicPicole from "@/assets/picole-mosaico.webp";
import careerImg from "@/assets/pote-acai-background.png";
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
      { title: "Amazonas Berry — O açaí natural mais delicioso da cidade" },
      {
        name: "description",
        content:
          "O açaí natural mais delicioso da cidade. Conheça produtos, dúvidas frequentes, franquias e onde encontrar a Amazonas Berry.",
      },
      { property: "og:title", content: "Amazonas Berry" },
      { property: "og:description", content: "O açaí natural mais delicioso da cidade!" },
    ],
  }),
  component: Home,
});

const acaiFeatures = [
  "Embalagens e tamanhos de 220 ml, 1.5L, 5L e 10L fechados.",
  "Oferecemos o sabor exótico do cupuaçu, uma opção tropical deliciosa.",
  "Temos copos de 270ml, 350ml, 500ml e 720 ml.",
  "Aproveite uma grande variedade de complementos.",
  "Crie sua combinação perfeita em nosso self-service.",
];

const sorveteFeatures = [
  "Gelatos com mais de 20 sabores rotacionais.",
  "Picolés de sabores variados que atendem a qualquer gosto.",
  "Exclusivos milk-shakes gourmet.",
  "Nossos produtos são artesanais, cremosos e de fabricação própria!",
  "Personalize seu sorvete com uma variedade de toppings.",
];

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

const franchiseCards = [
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

function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      <Sobre />
      <ProdutosSection />
      <PedidoBanner />
      <FaqSection />
      <MosaicSection />
      <CarreirasSection />
      <FranquiasSection />
      <OndeEncontrarTeaser />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative -mt-16 flex min-h-[100svh] items-center overflow-hidden">
      <img
        src={heroImg}
        alt="Pote de açaí Amazonas Berry"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background/78 to-background/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/50" />

      <div className="container relative mx-auto px-4 pb-16 pt-32 md:px-8">
        <div className="max-w-3xl">
          <img
            src={logo}
            alt="Amazonas Berry"
            width={308}
            height={123}
            className="h-20 w-auto object-contain md:h-28"
          />
          <h1 className="mt-8 max-w-4xl font-display text-5xl font-bold leading-[0.98] md:text-7xl lg:text-8xl">
            O açaí natural mais delicioso da cidade!
          </h1>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="/produtos"
              className="inline-flex items-center gap-2 rounded-md bg-leaf px-7 py-4 text-base font-bold text-leaf-foreground shadow-[var(--shadow-brand)] transition hover:bg-leaf/90"
            >
              Faça o seu pedido <ArrowRight className="h-5 w-5" />
            </a>
            <a
              href="#sobre"
              className="inline-flex items-center gap-2 rounded-md border border-border px-7 py-4 text-base font-semibold text-foreground transition hover:bg-surface"
            >
              Sobre a Amazonas Berry
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Sobre() {
  return (
    <section className="container mx-auto px-4 py-16 md:px-8 md:py-24">
      <div id="sobre" className="scroll-mt-28">
        <SectionHeading
          eyebrow="Sobre a Amazonas Berry"
          title="Sobre a Amazonas Berry"
          align="center"
        />
      </div>

      <div className="mt-12 grid items-center gap-12 lg:grid-cols-2">
        <ProductImage src={sobreImg1} alt="Copo de açaí Amazonas Berry" />
        <div className="space-y-4 text-muted-foreground">
          <p>
            Na Amazonas Berry, nosso foco é oferecer açaí de qualidade superior, diretamente da
            Amazônia, garantindo o sabor autêntico e os nutrientes essenciais da fruta. Com 10 anos
            de experiência e um compromisso inabalável com a excelência, estamos continuamente
            inovando e expandindo nossas operações para atender à crescente demanda por nossos
            produtos únicos.
          </p>
          <p>
            Nosso objetivo é garantir a satisfação do cliente através de um açaí excepcional e um
            serviço de primeira classe, consolidando nossa posição como líderes no mercado de açaí.
          </p>
        </div>
      </div>

      <div className="mt-16 grid items-center gap-12 lg:grid-cols-2">
        <div className="space-y-4 text-muted-foreground lg:order-1">
          <p>
            Ao longo dos anos, a empresa tem experimentado um crescimento consistente no número de
            lojas, expandindo sua presença de forma significativa. A Amazonas Berry é reconhecida
            pelo mercado pela qualidade excepcional do seu açaí.
          </p>
          <p>
            Utilizando métodos de produção sustentáveis e ingredientes naturais de alta qualidade, a
            empresa garante um produto final que se destaca pela textura e sabor autênticos.
          </p>
          <p>
            Além do açaí tradicional, a empresa investe em inovação, oferecendo variedades que
            atendem às preferências diversificadas dos consumidores, como opções orgânicas, sem
            açúcar adicionado e combinações com frutas tropicais.
          </p>
        </div>
        <ProductImage
          src={sobreImg2}
          alt="Copo de açaí com acompanhamentos"
          className="lg:order-2"
        />
      </div>

      <div className="mt-16 grid gap-5 md:grid-cols-3">
        <Pillar
          image={acaiFruta1}
          icon={<Settings className="h-5 w-5" />}
          eyebrow="Escolha livre"
          title="Personalização de Produtos"
        >
          Oferecemos uma ampla gama de produtos de açaí, isso inclui opções como açaí puro,
          misturado com frutas tropicais ou em versões orgânicas.
        </Pillar>
        <Pillar
          image={acaiFruta2}
          icon={<Users className="h-5 w-5" />}
          eyebrow="Cuidado real"
          title="Atendimento Excepcional"
        >
          Colocamos um forte foco na experiência do cliente, garantindo que cada interação seja
          positiva e satisfatória.
        </Pillar>
        <Pillar
          image={acaiFruta3}
          icon={<Leaf className="h-5 w-5" />}
          eyebrow="Loja acolhedora"
          title="Ambiente aconchegante e Agradável"
        >
          Nossas lojas são projetadas para criar uma atmosfera acolhedora e agradável para uma
          experiência positiva durante a visita.
        </Pillar>
      </div>
    </section>
  );
}

function ProdutosSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-8">
        <div id="produtos" className="scroll-mt-28">
          <SectionHeading
            eyebrow="Nossos Produtos"
            title="Nossos Produtos"
            description="Do potinho ao potão, o seu Açaí Polpanorte no tamanho perfeito para toda ocasião."
            align="center"
          />
        </div>

        <div className="mt-14 grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h3 className="font-display text-3xl font-bold">O melhor açaí do mercado</h3>
            <p className="mt-4 text-muted-foreground">
              Descubra a delícia do açaí combinado com ingredientes frescos e naturais. A Amazonas
              Berry oferece uma variedade de produtos para satisfazer seu paladar e promover uma
              alimentação saudável.
            </p>
            <FeatureList items={acaiFeatures} />
          </div>
          <CarouselShowcase
            images={[acaiCarousel1, acaiCarousel2]}
            alt="Açaí Amazonas Berry"
            metric="+15"
            label="Toppings e Frutas da Época"
          />
        </div>

        <div className="mt-20 grid items-center gap-10 lg:grid-cols-2">
          <CarouselShowcase
            images={[milkshake1, milkshake2]}
            alt="Milk-shake Amazonas Berry"
            metric="+20"
            label="Sabores Rotacionais"
          />
          <div>
            <h3 className="font-display text-3xl font-bold">
              Uma variedade de sorvetes e milk-shakes
            </h3>
            <p className="mt-4 text-muted-foreground">
              Na nossa loja, os sorvetes e milk-shakes são uma verdadeira paixão. Produzidos com
              ingredientes de alta qualidade e um toque de criatividade, nossos sorvetes são uma
              experiência deliciosa que agrada a todos os paladares.
            </p>
            <FeatureList items={sorveteFeatures} />
          </div>
        </div>

        <div className="mt-16">
          <ProductCarousel products={products} />
          <div className="mt-8 text-center">
            <a
              href="/produtos"
              className="inline-flex items-center gap-2 rounded-md border border-leaf/40 bg-surface px-6 py-3 font-bold text-foreground transition hover:border-leaf hover:text-leaf"
            >
              Ver catálogo completo <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function PedidoBanner() {
  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      <img
        src={heroImg}
        alt="Açaí cremoso Amazonas Berry"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-background/55" />
      <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/55 to-background/20" />
      <div className="container relative mx-auto px-4 text-center md:px-8">
        <img
          src={logo}
          alt="Amazonas Berry"
          width={308}
          height={123}
          className="mx-auto h-20 w-auto object-contain md:h-28"
        />
        <h2 className="mx-auto mt-8 max-w-5xl font-display text-4xl font-bold leading-tight text-white md:text-6xl">
          O açaí e sorvete mais cremosos do Brasil estão aqui!
        </h2>
        <a
          href="/produtos"
          className="mt-8 inline-flex items-center gap-2 rounded-md bg-leaf px-7 py-4 font-bold text-leaf-foreground transition hover:bg-leaf/90"
        >
          Faça o seu pedido <ArrowRight className="h-5 w-5" />
        </a>
      </div>
    </section>
  );
}

function FaqSection() {
  return (
    <section className="container mx-auto px-4 py-16 md:px-8 md:py-24">
      <div id="duvidas" className="scroll-mt-28">
        <SectionHeading
          eyebrow="Dúvidas Frequentes"
          title="Confira as dúvidas mais comuns!"
          align="center"
        />
      </div>
      <div className="mt-14 grid items-center gap-12 lg:grid-cols-[1fr_420px]">
        <Accordion type="single" collapsible className="mx-auto w-full max-w-[860px]">
          {faqs.map((f, i) => (
            <AccordionItem key={f.q} value={`item-${i}`} className="border-border">
              <AccordionTrigger className="py-5 text-left font-semibold hover:text-leaf hover:no-underline">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        <img
          src={faqImg}
          alt="Copo de açaí Amazonas Berry"
          className="hidden w-full rounded-lg object-cover lg:block"
        />
      </div>
    </section>
  );
}

function MosaicSection() {
  const images = [
    mosaicPicole,
    mosaicAcompanhamentos,
    mosaicAcai,
    mosaicBeach,
    mosaicIfood,
    mosaicAtletas,
  ];

  return (
    <section id="experiencia" className="scroll-mt-24 px-4 md:px-8">
      <div className="container mx-auto">
        <h2 className="mx-auto max-w-5xl text-center font-display text-4xl font-bold leading-[1.08] md:text-6xl">
          Aquele açaí que combina com tudo!
        </h2>
      </div>
      <div className="mx-auto mt-10 grid max-w-7xl grid-cols-1 overflow-hidden rounded-lg border border-border bg-surface shadow-[var(--shadow-card)] sm:grid-cols-2 lg:grid-cols-3">
        {images.map((src) => (
          <div
            key={src}
            className="group aspect-[4/3] overflow-hidden border-border bg-background sm:border-r sm:border-b"
          >
            <img
              src={src}
              alt="Mosaico Amazonas Berry"
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
          </div>
        ))}
      </div>
    </section>
  );
}

function CarreirasSection() {
  return (
    <section
      id="trabalhe-conosco"
      className="scroll-mt-24 container mx-auto px-4 pt-16 md:px-8 md:pt-24"
    >
      <div className="grid items-center gap-10 rounded-lg bg-surface p-6 md:grid-cols-2 md:p-10">
        <ProductImage src={careerImg} alt="Pote de açaí Amazonas Berry" />
        <div>
          <h2 className="mt-3 font-display text-4xl font-bold">Trabalhe Conosco</h2>
          <p className="mt-4 text-muted-foreground">
            Junte-se à nós e faça parte de uma equipe comprometida com a excelência e a
            sustentabilidade. Oferecemos um ambiente dinâmico e oportunidades de crescimento. Venha
            construir um futuro promissor conosco!
          </p>
          <a
            href="#"
            className="mt-6 inline-flex items-center gap-2 rounded-md bg-leaf px-6 py-3 font-bold text-leaf-foreground transition hover:bg-leaf/90"
          >
            <MessageCircle className="h-4 w-4" />
            Entre em contato
          </a>
        </div>
      </div>
    </section>
  );
}

function FranquiasSection() {
  return (
    <section className="container mx-auto px-4 pt-16 md:px-8 md:pt-24">
      <div id="franquias" className="scroll-mt-28">
        <SectionHeading title="Franquias Amazonas Berry" align="center" />
      </div>
      <p className="mx-auto mt-6 max-w-4xl text-center text-lg text-muted-foreground">
        Se você busca uma oportunidade de negócio de sucesso no setor de alimentação, torne-se um
        licenciado da marca. Somos uma marca sólida, inovadora e apaixonada por oferecer a melhor
        experiência em sabores aos nossos clientes.
      </p>

      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {franchiseCards.map((card) => (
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
          Ao investir na Amazonas Berry, você tem a vantagem de contar com nosso know-how
          consolidado no mercado. Além disso, oferecemos suporte desde a abertura da parceria até o
          funcionamento diário do negócio.
        </p>
        <div className="relative mt-8 flex flex-wrap gap-3">
          <a
            href="#"
            className="inline-flex items-center gap-2 rounded-md bg-leaf px-6 py-3 font-bold text-leaf-foreground"
          >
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
    </section>
  );
}

function OndeEncontrarTeaser() {
  return (
    <section className="container mx-auto px-4 pt-16 md:px-8 md:pt-24">
      <div id="onde-encontrar" className="scroll-mt-28">
        <SectionHeading eyebrow="Onde Encontrar" title="Onde Encontrar" align="center" />
      </div>
      <div className="mt-8 overflow-hidden rounded-lg border border-border shadow-[var(--shadow-card)]">
        <iframe
          title="Mapa Amazonas Berry"
          src="https://www.google.com/maps?q=R.%20Milton%20Meris%20Jaqueta,%20191,%20Botucatu,%20SP&output=embed"
          width="100%"
          height="320"
          loading="lazy"
          className="block"
        />
      </div>
      <div className="mx-auto mt-6 grid max-w-5xl gap-5 md:grid-cols-3">
        <InfoCard
          icon={<MapPin className="h-5 w-5" />}
          eyebrow="Nossa loja"
          title="Endereço"
          href="https://www.google.com/maps/search/?api=1&query=R.%20Milton%20Meris%20Jaqueta,%20191,%20Botucatu,%20SP"
          actionLabel="Ver no mapa"
        >
          R. Milton Meris Jaqueta, 191 - Vl Carmelo - Botucatu/SP
        </InfoCard>
        <InfoCard
          icon={<MessageCircle className="h-5 w-5" />}
          eyebrow="Atendimento"
          title="WhatsApp"
          href="https://wa.me/5511941091607"
          actionLabel="Chamar agora"
        >
          (11) 94109-1607
        </InfoCard>
        <InfoCard
          icon={<Clock className="h-5 w-5" />}
          eyebrow="Aberto todos os dias"
          title="Horário de Funcionamento"
        >
          Todos os dias - 11h até às 21h45
        </InfoCard>
      </div>
    </section>
  );
}

function ProductImage({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <div className={`overflow-hidden rounded-lg bg-surface ${className}`}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className="h-full max-h-[520px] w-full object-contain"
      />
    </div>
  );
}

function Pillar({
  image,
  icon,
  eyebrow,
  title,
  children,
}: {
  image: string;
  icon: React.ReactNode;
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="group relative min-h-[280px] overflow-hidden rounded-lg border border-white/10 bg-[linear-gradient(145deg,oklch(0.27_0.075_325),oklch(0.18_0.05_320))] p-6 shadow-[var(--shadow-card)] transition duration-300 hover:-translate-y-1 hover:border-leaf/55 hover:shadow-[var(--shadow-brand)]">
      <div className="pointer-events-none absolute -right-8 -top-10 h-36 w-36 rounded-full bg-brand/25 blur-3xl transition duration-500 group-hover:bg-leaf/20" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-leaf/10 to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />

      <div className="relative flex items-start justify-between gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-leaf text-leaf-foreground shadow-lg shadow-leaf/20 transition duration-300 group-hover:scale-105">
          {icon}
        </div>
        <img
          src={image}
          alt=""
          className="h-20 w-28 object-contain drop-shadow-[0_16px_18px_oklch(0.08_0.04_320_/_0.45)] transition duration-300 group-hover:-rotate-3 group-hover:scale-110"
        />
      </div>

      <div className="relative mt-8">
        <span className="inline-flex rounded-md border border-leaf/25 bg-leaf/10 px-3 py-1 text-xs font-bold uppercase text-leaf">
          {eyebrow}
        </span>
        <h3 className="mt-4 font-display text-xl font-bold leading-tight">{title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{children}</p>
      </div>
    </div>
  );
}

function FeatureList({ items }: { items: string[] }) {
  return (
    <ul className="mt-6 space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-sm text-muted-foreground">
          <Check className="mt-0.5 h-4 w-4 shrink-0 text-leaf" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function CarouselShowcase({
  images,
  alt,
  metric,
  label,
}: {
  images: string[];
  alt: string;
  metric: string;
  label: string;
}) {
  return (
    <div className="relative grid grid-cols-2 gap-3">
      {images.map((src) => (
        <img
          key={src}
          src={src}
          alt={alt}
          className="aspect-square rounded-lg bg-surface object-contain p-4"
        />
      ))}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-lg bg-brand px-6 py-5 text-center shadow-[var(--shadow-brand)]">
        <p className="font-display text-3xl font-bold text-white">{metric}</p>
        <p className="mt-1 max-w-24 text-xs font-semibold text-white/85">{label}</p>
      </div>
    </div>
  );
}

function InfoCard({
  icon,
  eyebrow,
  title,
  href,
  actionLabel,
  children,
}: {
  icon: React.ReactNode;
  eyebrow: string;
  title: string;
  href?: string;
  actionLabel?: string;
  children: React.ReactNode;
}) {
  const content = (
    <>
      <div className="pointer-events-none absolute -right-10 -top-12 h-36 w-36 rounded-full bg-brand/25 blur-3xl transition duration-500 group-hover:bg-leaf/20" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-leaf/10 to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />

      <div className="relative flex items-start justify-between gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-leaf text-leaf-foreground shadow-lg shadow-leaf/20 transition duration-300 group-hover:scale-105">
          {icon}
        </div>
        <span className="rounded-md border border-leaf/25 bg-leaf/10 px-3 py-1 text-xs font-bold uppercase text-leaf">
          {eyebrow}
        </span>
      </div>

      <div className="relative mt-8">
        <h3 className="font-display text-2xl font-bold leading-tight">{title}</h3>
        <p className="mt-3 text-base leading-relaxed text-muted-foreground">{children}</p>
      </div>

      {actionLabel ? (
        <div className="relative mt-6 inline-flex items-center gap-2 text-sm font-bold text-leaf opacity-85 transition group-hover:gap-3 group-hover:opacity-100">
          {actionLabel} <ArrowUpRight className="h-4 w-4" />
        </div>
      ) : null}
    </>
  );

  const className =
    "group relative min-h-[250px] overflow-hidden rounded-lg border border-white/10 bg-[linear-gradient(145deg,oklch(0.27_0.075_325),oklch(0.18_0.05_320))] p-6 shadow-[var(--shadow-card)] transition duration-300 hover:-translate-y-1 hover:border-leaf/55 hover:shadow-[var(--shadow-brand)]";

  if (href) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={className}>
        {content}
      </a>
    );
  }

  return <div className={className}>{content}</div>;
}
