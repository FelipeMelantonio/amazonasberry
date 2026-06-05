import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, CreditCard, Wallet, QrCode } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/checkout")({
  head: () => ({ meta: [{ title: "Checkout — Amazonas Berry" }] }),
  component: Checkout,
});

function Checkout() {
  const navigate = useNavigate();
  const [payment, setPayment] = useState<"pix" | "cartao" | "dinheiro">("pix");

  return (
    <div className="container mx-auto px-4 md:px-8 py-16 md:py-24 max-w-5xl">
      <h1 className="font-display text-4xl md:text-5xl font-bold">Finalizar pedido</h1>
      <p className="text-muted-foreground mt-2">Falta pouco! Preencha os dados abaixo.</p>

      <form
        onSubmit={(e) => { e.preventDefault(); navigate({ to: "/pedido-confirmado" }); }}
        className="mt-10 grid lg:grid-cols-3 gap-8"
      >
        <div className="lg:col-span-2 space-y-6">
          <Section title="Dados de contato">
            <Field label="Nome completo" placeholder="João da Silva" />
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="E-mail" type="email" placeholder="voce@email.com" />
              <Field label="WhatsApp" placeholder="(11) 99999-9999" />
            </div>
          </Section>

          <Section title="Endereço de entrega">
            <div className="grid sm:grid-cols-3 gap-4">
              <Field label="CEP" placeholder="00000-000" className="sm:col-span-1" />
              <Field label="Rua" placeholder="Av. Brasil" className="sm:col-span-2" />
            </div>
            <div className="grid sm:grid-cols-3 gap-4">
              <Field label="Número" placeholder="123" />
              <Field label="Bairro" placeholder="Centro" className="sm:col-span-2" />
            </div>
            <Field label="Complemento (opcional)" placeholder="Apto 101" />
          </Section>

          <Section title="Forma de pagamento">
            <div className="grid sm:grid-cols-3 gap-3">
              <PayOption icon={<QrCode className="w-5 h-5" />} label="Pix" active={payment === "pix"} onClick={() => setPayment("pix")} />
              <PayOption icon={<CreditCard className="w-5 h-5" />} label="Cartão" active={payment === "cartao"} onClick={() => setPayment("cartao")} />
              <PayOption icon={<Wallet className="w-5 h-5" />} label="Dinheiro" active={payment === "dinheiro"} onClick={() => setPayment("dinheiro")} />
            </div>
          </Section>
        </div>

        <aside className="h-fit p-6 rounded-2xl bg-surface border border-border lg:sticky lg:top-24 space-y-3">
          <h2 className="font-display text-xl font-bold">Resumo</h2>
          <div className="text-sm space-y-2 pt-2">
            <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>R$ 64,70</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Entrega</span><span>R$ 6,90</span></div>
          </div>
          <div className="pt-4 border-t border-border flex justify-between">
            <span className="font-semibold">Total</span>
            <span className="font-display text-2xl font-bold">R$ 71,60</span>
          </div>
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-leaf text-leaf-foreground font-bold hover:bg-leaf/90 transition"
          >
            Confirmar pedido <ArrowRight className="w-4 h-4" />
          </button>
          <Link to="/carrinho" className="block text-center text-sm text-muted-foreground hover:text-foreground">
            Voltar ao carrinho
          </Link>
        </aside>
      </form>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="p-6 rounded-2xl bg-surface border border-border space-y-4">
      <h2 className="font-display text-xl font-bold">{title}</h2>
      {children}
    </div>
  );
}

function Field({ label, className = "", ...rest }: { label: string; className?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className={`block ${className}`}>
      <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</span>
      <input
        {...rest}
        className="mt-1.5 w-full px-4 py-3 rounded-xl bg-background border border-border focus:border-leaf focus:outline-none text-sm"
      />
    </label>
  );
}

function PayOption({ icon, label, active, onClick }: { icon: React.ReactNode; label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`p-4 rounded-2xl border flex flex-col items-center gap-2 transition ${
        active ? "border-leaf bg-leaf/10 text-leaf" : "border-border bg-background hover:border-muted-foreground"
      }`}
    >
      {icon}
      <span className="text-sm font-semibold">{label}</span>
    </button>
  );
}
