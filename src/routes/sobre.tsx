import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Leaf, Settings, Users } from "lucide-react";
import sobreImg1 from "@/assets/copo-acai-1.png";
import sobreImg2 from "@/assets/copo-acai-2.png";
import acaiFruta1 from "@/assets/acai-fruta-1.webp";
import acaiFruta2 from "@/assets/acai-fruta-2.webp";
import acaiFruta3 from "@/assets/acai-fruta-3.webp";
import { SectionHeading } from "@/components/SectionHeading";

export const Route = createFileRoute("/sobre")({
  head: () => ({
    meta: [
      { title: "Sobre Nós — Amazonas Berry" },
      { name: "description", content: "Sobre a Amazonas Berry e sua história no mercado de açaí." },
    ],
  }),
  component: Sobre,
});

function Sobre() {
  return (
    <div className="container mx-auto px-4 py-16 md:px-8 md:py-24">
      <SectionHeading
        eyebrow="Sobre a Amazonas Berry"
        title="Sobre a Amazonas Berry"
        align="center"
      />

      <div className="mt-16 grid items-center gap-12 lg:grid-cols-2">
        <ImageFrame src={sobreImg1} alt="Copo de açaí Amazonas Berry" />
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
        <div className="space-y-4 text-muted-foreground">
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
        <ImageFrame src={sobreImg2} alt="Copo de açaí Amazonas Berry com frutas" />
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

      <div className="mt-20 rounded-lg bg-gradient-to-br from-brand to-brand-glow p-10 text-center md:p-16">
        <h2 className="font-display text-3xl font-bold text-white md:text-5xl">
          O açaí natural mais delicioso da cidade!
        </h2>
        <Link
          to="/produtos"
          className="mt-6 inline-flex items-center gap-2 rounded-md bg-leaf px-7 py-4 font-bold text-leaf-foreground transition hover:bg-leaf/90"
        >
          Faça o seu pedido <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}

function ImageFrame({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="overflow-hidden rounded-lg bg-surface">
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
