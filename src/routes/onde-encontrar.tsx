import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Phone, Clock, Instagram, MessageCircle } from "lucide-react";

export const Route = createFileRoute("/onde-encontrar")({
  head: () => ({
    meta: [
      { title: "Onde Encontrar — Amazonas Berry" },
      { name: "description", content: "Encontre a loja Amazonas Berry mais próxima. Endereço, horários e contato." },
    ],
  }),
  component: OndeEncontrar,
});

function OndeEncontrar() {
  return (
    <div className="container mx-auto px-4 md:px-8 py-16 md:py-24">
      <div className="max-w-2xl text-center mx-auto">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-leaf">Lojas</p>
        <h1 className="mt-3 font-display text-5xl md:text-6xl font-bold leading-[1.05]">
          Onde <span className="text-gradient-brand">Encontrar</span>
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">Venha provar o açaí mais cremoso da cidade.</p>
      </div>

      <div className="mt-12 rounded-3xl overflow-hidden border border-border shadow-[var(--shadow-card)]">
        <iframe
          title="Mapa Amazonas Berry"
          src="https://www.google.com/maps?q=Botucatu,SP&output=embed"
          width="100%"
          height="450"
          loading="lazy"
          className="grayscale-[20%] contrast-110 saturate-150"
          style={{ filter: "hue-rotate(260deg) invert(0.92)" }}
        />
      </div>

      <div className="mt-8 grid md:grid-cols-3 gap-4">
        <InfoCard icon={<MapPin className="w-5 h-5" />} title="Endereço">
          R. Milton Merlk Jaqueta, 191<br />Vl Carmelo — Botucatu/SP
        </InfoCard>
        <InfoCard icon={<MessageCircle className="w-5 h-5" />} title="WhatsApp">
          (11) 94109-1607
        </InfoCard>
        <InfoCard icon={<Clock className="w-5 h-5" />} title="Horário de Funcionamento">
          Todos os dias<br />11h às 21h45
        </InfoCard>
      </div>

      <div className="mt-12 text-center">
        <h2 className="font-display text-2xl font-bold">Nos siga nas redes</h2>
        <div className="mt-4 flex justify-center gap-3">
          <a href="#" className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-surface border border-border hover:border-leaf hover:text-leaf transition">
            <Instagram className="w-4 h-4" /> @amazonasberry
          </a>
          <a href="#" className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-surface border border-border hover:border-leaf hover:text-leaf transition">
            <Phone className="w-4 h-4" /> Ligar agora
          </a>
        </div>
      </div>
    </div>
  );
}

function InfoCard({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div className="p-6 rounded-2xl bg-surface border border-border text-center">
      <div className="w-11 h-11 mx-auto rounded-xl bg-brand/20 text-leaf flex items-center justify-center mb-3">{icon}</div>
      <h3 className="font-display font-bold text-base">{title}</h3>
      <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{children}</p>
    </div>
  );
}
