import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, CreditCard, QrCode } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/lib/cart";

export const Route = createFileRoute("/checkout")({
  head: () => ({ meta: [{ title: "Checkout — Amazonas Berry" }] }),
  component: Checkout,
});

function Checkout() {
  const navigate = useNavigate();
  const { items, subtotal, clearCart } = useCart();
  const [payment, setPayment] = useState<"pix" | "cartao">("pix");
  const delivery = 6.9;
  const total = items.length > 0 ? subtotal + delivery : 0;

  return (
    <div className="container mx-auto max-w-5xl px-4 pb-12 pt-8 md:px-8 md:pb-16 md:pt-10">
      <h1 className="font-display text-4xl font-bold md:text-5xl">Finalizar pedido</h1>
      <p className="mt-2 text-muted-foreground">Falta pouco! Preencha os dados abaixo.</p>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          clearCart();
          navigate({ to: "/pedido-confirmado" });
        }}
        className="mt-10 grid gap-8 lg:grid-cols-3"
      >
        <div className="space-y-6 lg:col-span-2">
          <Section title="Dados de contato">
            <Field label="Nome completo" placeholder="João da Silva" />
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="E-mail" type="email" placeholder="voce@email.com" />
              <Field label="WhatsApp" placeholder="(11) 99999-9999" />
            </div>
          </Section>

          <Section title="Endereço de entrega">
            <div className="grid gap-4 sm:grid-cols-3">
              <Field label="CEP" placeholder="00000-000" className="sm:col-span-1" />
              <Field label="Rua" placeholder="Av. Brasil" className="sm:col-span-2" />
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <Field label="Número" placeholder="123" />
              <Field label="Bairro" placeholder="Centro" className="sm:col-span-2" />
            </div>
            <Field label="Complemento (opcional)" placeholder="Apto 101" />
          </Section>

          <Section title="Forma de pagamento">
            <div className="grid gap-3 sm:grid-cols-2">
              <PayOption
                icon={<QrCode className="h-5 w-5" />}
                label="Pix"
                active={payment === "pix"}
                onClick={() => setPayment("pix")}
              />
              <PayOption
                icon={<CreditCard className="h-5 w-5" />}
                label="Cartão"
                active={payment === "cartao"}
                onClick={() => setPayment("cartao")}
              />
            </div>
          </Section>
        </div>

        <aside className="h-fit space-y-4 rounded-lg border border-border bg-surface p-6 shadow-[var(--shadow-card)] lg:sticky lg:top-24">
          <h2 className="font-display text-xl font-bold">Resumo</h2>
          <p className="text-sm text-muted-foreground">
            Seu pedido será confirmado após o envio dos dados.
          </p>
          <div className="space-y-3 pt-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Subtotal</span>
              <span>R$ {subtotal.toFixed(2).replace(".", ",")}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Entrega</span>
              <span>R$ {items.length > 0 ? delivery.toFixed(2).replace(".", ",") : "0,00"}</span>
            </div>
          </div>
          <div className="flex justify-between border-t border-border pt-5">
            <span className="font-semibold">Total</span>
            <span className="text-2xl font-bold tabular-nums">
              R$ {total.toFixed(2).replace(".", ",")}
            </span>
          </div>
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-leaf px-6 py-4 font-bold text-leaf-foreground transition hover:bg-leaf/90"
          >
            Confirmar pedido <ArrowRight className="h-4 w-4" />
          </button>
          <Link
            to="/carrinho"
            className="block text-center text-sm text-muted-foreground hover:text-foreground"
          >
            Voltar ao carrinho
          </Link>
        </aside>
      </form>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-4 rounded-lg border border-border bg-surface p-6 shadow-[var(--shadow-card)]">
      <h2 className="font-display text-xl font-bold">{title}</h2>
      {children}
    </div>
  );
}

function Field({
  label,
  className = "",
  ...rest
}: { label: string; className?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className={`block ${className}`}>
      <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {label}
      </span>
      <input
        {...rest}
        className="mt-1.5 w-full rounded-lg border border-border bg-background px-4 py-3 text-sm transition placeholder:text-muted-foreground/70 focus:border-leaf focus:outline-none focus:ring-2 focus:ring-leaf/20"
      />
    </label>
  );
}

function PayOption({
  icon,
  label,
  active,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex flex-col items-center gap-2 rounded-lg border p-4 transition ${
        active
          ? "border-leaf bg-leaf/10 text-leaf"
          : "border-border bg-background hover:border-leaf/45 hover:text-leaf"
      }`}
    >
      {icon}
      <span className="text-sm font-semibold">{label}</span>
    </button>
  );
}
