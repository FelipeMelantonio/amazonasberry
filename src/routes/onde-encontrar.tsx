import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Clock, Instagram, MapPin, MessageCircle, Phone } from "lucide-react";

export const Route = createFileRoute("/onde-encontrar")({
  head: () => ({
    meta: [
      { title: "Onde Encontrar — Amazonas Berry" },
      {
        name: "description",
        content: "Endereço, WhatsApp e horário de funcionamento da Amazonas Berry.",
      },
    ],
  }),
  component: OndeEncontrar,
});

function OndeEncontrar() {
  return (
    <div className="container mx-auto px-4 py-16 md:px-8 md:py-24">
      <div className="mx-auto max-w-5xl text-center">
        <h1 className="mt-3 font-display text-5xl font-bold leading-[1.05] md:text-6xl">
          Onde Encontrar
        </h1>
      </div>

      <div className="mt-12 overflow-hidden rounded-lg border border-border shadow-[var(--shadow-card)]">
        <iframe
          title="Mapa Amazonas Berry"
          src="https://www.google.com/maps?q=R.%20Milton%20Meris%20Jaqueta,%20191,%20Botucatu,%20SP&output=embed"
          width="100%"
          height="450"
          loading="lazy"
          className="block"
        />
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-3">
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

      <div className="mt-12 text-center">
        <h2 className="font-display text-2xl font-bold">Redes Sociais</h2>
        <div className="mt-4 flex justify-center gap-3">
          <a
            href="#"
            className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-5 py-3 transition hover:border-leaf hover:text-leaf"
          >
            <Instagram className="h-4 w-4" /> Instagram
          </a>
          <a
            href="#"
            className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-5 py-3 transition hover:border-leaf hover:text-leaf"
          >
            <Phone className="h-4 w-4" /> WhatsApp
          </a>
        </div>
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
