import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "@/lib/cart";

export const Route = createFileRoute("/carrinho")({
  head: () => ({ meta: [{ title: "Carrinho — Amazonas Berry" }] }),
  component: Cart,
});

function Cart() {
  const { items, subtotal, count, updateQty, removeItem } = useCart();
  const delivery = 6.9;
  const total = items.length > 0 ? subtotal + delivery : 0;

  return (
    <div className="container mx-auto px-4 pb-12 pt-8 md:px-8 md:pb-16 md:pt-10">
      <h1 className="font-display text-4xl font-bold md:text-5xl">Seu carrinho</h1>
      <p className="mt-2 text-muted-foreground">
        {count} {count === 1 ? "item" : "itens"} prontos para você
      </p>

      {items.length === 0 ? (
        <div className="mt-16 rounded-lg border border-border bg-surface p-12 text-center">
          <p className="text-muted-foreground">Seu carrinho está vazio.</p>
          <Link to="/produtos" className="mt-4 inline-block font-semibold text-leaf">
            Ir para o catálogo
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid gap-8 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            {items.map((item, idx) => (
              <div
                key={`${item.product.id}-${idx}`}
                className="group flex gap-4 rounded-lg border border-border bg-surface p-4 shadow-[var(--shadow-card)] transition duration-300 hover:-translate-y-0.5 hover:border-leaf/45 hover:bg-surface-2"
              >
                <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-background/70 ring-1 ring-border">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    width={120}
                    height={120}
                    className="h-full w-full object-contain p-2 transition duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-wider text-leaf">
                        {item.product.category}
                      </p>
                      <h3 className="font-display text-lg font-bold leading-tight">
                        {item.product.name}
                      </h3>
                      <p className="mt-1 text-sm text-muted-foreground">Tamanho: {item.size}</p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        Unitário: R$ {item.price.toFixed(2).replace(".", ",")}
                      </p>
                    </div>
                    <button
                      onClick={() => removeItem(idx)}
                      className="rounded-md p-2 text-muted-foreground transition hover:bg-background hover:text-destructive cursor-pointer"
                      aria-label="Remover"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="mt-3 flex items-center justify-between gap-4">
                    <div className="inline-flex items-center rounded-full border border-border bg-background">
                      <button
                        onClick={() => updateQty(idx, -1)}
                        className="p-2 transition hover:text-leaf cursor-pointer"
                        aria-label="Diminuir"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-8 text-center text-sm font-semibold">{item.qty}</span>
                      <button
                        onClick={() => updateQty(idx, 1)}
                        className="p-2 transition hover:text-leaf cursor-pointer"
                        aria-label="Aumentar"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <p className="text-lg font-bold tabular-nums">
                      R$ {(item.price * item.qty).toFixed(2).replace(".", ",")}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <aside className="h-fit rounded-lg border border-border bg-surface p-6 shadow-[var(--shadow-card)] lg:sticky lg:top-24">
            <h2 className="font-display text-xl font-bold">Resumo</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Confira os valores antes de finalizar.
            </p>
            <div className="mt-6 space-y-3 text-sm">
              <Row label="Subtotal" value={`R$ ${subtotal.toFixed(2).replace(".", ",")}`} />
              <Row label="Entrega" value={`R$ ${delivery.toFixed(2).replace(".", ",")}`} />
            </div>
            <div className="mt-5 flex items-center justify-between border-t border-border pt-5">
              <span className="font-semibold">Total</span>
              <span className="text-2xl font-bold tabular-nums">
                R$ {total.toFixed(2).replace(".", ",")}
              </span>
            </div>
            <Link
              to="/checkout"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-leaf px-6 py-4 font-bold text-leaf-foreground transition hover:bg-leaf/90"
            >
              Finalizar pedido <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/produtos"
              className="mt-3 block text-center text-sm text-muted-foreground hover:text-foreground"
            >
              Continuar comprando
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <span className="text-muted-foreground">{label}</span>
      <span>{value}</span>
    </div>
  );
}
