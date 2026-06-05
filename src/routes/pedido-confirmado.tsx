import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, Home, Package } from "lucide-react";

export const Route = createFileRoute("/pedido-confirmado")({
  head: () => ({ meta: [{ title: "Pedido confirmado — Amazonas Berry" }] }),
  component: Confirmed,
});

function Confirmed() {
  return (
    <div className="container mx-auto px-4 py-24 md:py-32 max-w-2xl text-center">
      <div className="inline-flex w-20 h-20 rounded-full bg-leaf/20 text-leaf items-center justify-center mb-6">
        <CheckCircle2 className="w-10 h-10" />
      </div>
      <h1 className="font-display text-4xl md:text-5xl font-bold">Pedido confirmado!</h1>
      <p className="mt-4 text-lg text-muted-foreground">
        Recebemos seu pedido <span className="font-semibold text-foreground">#AB-2026-0421</span>.
        Em alguns minutos você receberá uma confirmação no WhatsApp.
      </p>

      <div className="mt-10 p-6 rounded-2xl bg-surface border border-border text-left">
        <div className="flex items-center gap-3 mb-4">
          <Package className="w-5 h-5 text-leaf" />
          <h2 className="font-display font-bold">Tempo estimado de entrega</h2>
        </div>
        <p className="text-3xl font-display font-bold">35 — 45 min</p>
        <p className="text-sm text-muted-foreground mt-1">Você pode acompanhar tudo pelo nosso WhatsApp.</p>
      </div>

      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Link to="/" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-brand hover:bg-brand-glow text-primary-foreground font-semibold">
          <Home className="w-4 h-4" /> Voltar ao início
        </Link>
        <Link to="/produtos" className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border font-semibold hover:bg-surface">
          Continuar comprando
        </Link>
      </div>
    </div>
  );
}
