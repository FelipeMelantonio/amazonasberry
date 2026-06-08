import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, Home, Package } from "lucide-react";

export const Route = createFileRoute("/pedido-confirmado")({
  head: () => ({ meta: [{ title: "Pedido confirmado — Amazonas Berry" }] }),
  component: Confirmed,
});

function Confirmed() {
  return (
    <div className="container mx-auto max-w-2xl px-4 py-24 text-center md:py-32">
      <div className="mb-6 inline-flex h-20 w-20 items-center justify-center rounded-full bg-leaf/20 text-leaf">
        <CheckCircle2 className="h-10 w-10" />
      </div>
      <h1 className="font-display text-4xl font-bold md:text-5xl">Pedido confirmado!</h1>
      <p className="mt-4 text-lg text-muted-foreground">
        Recebemos seu pedido <span className="font-semibold text-foreground">#AB-2024-0421</span>.
        Em alguns minutos você receberá uma confirmação no WhatsApp.
      </p>

      <div className="mt-10 rounded-lg border border-border bg-surface p-6 text-left">
        <div className="mb-4 flex items-center gap-3">
          <Package className="h-5 w-5 text-leaf" />
          <h2 className="font-display font-bold">Tempo estimado de entrega</h2>
        </div>
        <p className="text-3xl font-bold tabular-nums">3 dias úteis</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Você pode acompanhar tudo pelo nosso WhatsApp.
        </p>
      </div>

      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-md bg-brand px-6 py-3 font-semibold text-primary-foreground hover:bg-brand-glow"
        >
          <Home className="h-4 w-4" /> Voltar ao início
        </Link>
        <Link
          to="/produtos"
          className="inline-flex items-center gap-2 rounded-md border border-border px-6 py-3 font-semibold hover:bg-surface"
        >
          Continuar comprando
        </Link>
      </div>
    </div>
  );
}
