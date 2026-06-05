import { createFileRoute } from "@tanstack/react-router";
import { Clock, Instagram, MapPin, MessageCircle, Phone } from "lucide-react";

export const Route = createFileRoute("/onde-encontrar")({
  head: () => ({
    meta: [
      { title: "Onde Encontrar — Amazonas Berry" },
      { name: "description", content: "Endereço, WhatsApp e horário de funcionamento da Amazonas Berry." },
    ],
  }),
  component: OndeEncontrar,
});

function OndeEncontrar() {
  return (
    <div className="container mx-auto px-4 py-16 md:px-8 md:py-24">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-leaf">Onde Encontrar</p>
        <h1 className="mt-3 font-display text-5xl font-bold leading-[1.05] md:text-6xl">Onde Encontrar</h1>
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

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <InfoCard icon={<MapPin className="h-5 w-5" />} title="Endereço:">
          R. Milton Meris Jaqueta, 191 - Vl Carmelo - Botucatu/SP
        </InfoCard>
        <InfoCard icon={<MessageCircle className="h-5 w-5" />} title="WhatsApp">
          (11) 94109-1607
        </InfoCard>
        <InfoCard icon={<Clock className="h-5 w-5" />} title="Horário de Funcionamento:">
          Todos os dias - 11h até às 21h45
        </InfoCard>
      </div>

      <div className="mt-12 text-center">
        <h2 className="font-display text-2xl font-bold">Redes Sociais</h2>
        <div className="mt-4 flex justify-center gap-3">
          <a href="#" className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-5 py-3 transition hover:border-leaf hover:text-leaf">
            <Instagram className="h-4 w-4" /> Instagram
          </a>
          <a href="#" className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-5 py-3 transition hover:border-leaf hover:text-leaf">
            <Phone className="h-4 w-4" /> WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}

function InfoCard({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-border bg-surface p-6 text-center">
      <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-md bg-brand/20 text-leaf">
        {icon}
      </div>
      <h3 className="font-display font-bold">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{children}</p>
    </div>
  );
}
