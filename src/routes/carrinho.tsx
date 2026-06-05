import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Minus, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { products } from "@/data/products";

export const Route = createFileRoute("/carrinho")({
  head: () => ({ meta: [{ title: "Carrinho — Amazonas Berry" }] }),
  component: Cart,
});

function Cart() {
  const [items, setItems] = useState([
    { product: products[0], size: "500ml", price: 24.9, qty: 1 },
    { product: products[4], size: "400ml", price: 19.9, qty: 2 },
  ]);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const delivery = 6.9;
  const total = subtotal + delivery;

  const updateQty = (idx: number, delta: number) =>
    setItems((arr) => arr.map((item, i) => (i === idx ? { ...item, qty: Math.max(1, item.qty + delta) } : item)));
  const remove = (idx: number) => setItems((arr) => arr.filter((_, i) => i !== idx));

  return (
    <div className="container mx-auto px-4 py-16 md:px-8 md:py-24">
      <h1 className="font-display text-4xl font-bold md:text-5xl">Seu carrinho</h1>
      <p className="mt-2 text-muted-foreground">
        {items.length} {items.length === 1 ? "item" : "itens"} prontos para você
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
              <div key={`${item.product.id}-${idx}`} className="flex gap-4 rounded-lg border border-border bg-surface p-4">
                <img src={item.product.image} alt={item.product.name} width={120} height={120} className="h-24 w-24 rounded-lg object-contain" />
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-leaf">{item.product.category}</p>
                      <h3 className="font-display text-lg font-bold leading-tight">{item.product.name}</h3>
                      <p className="mt-1 text-xs text-muted-foreground">Tamanho: {item.size}</p>
                    </div>
                    <button onClick={() => remove(idx)} className="p-1 text-muted-foreground hover:text-destructive" aria-label="Remover">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <div className="inline-flex items-center rounded-full border border-border bg-background">
                      <button onClick={() => updateQty(idx, -1)} className="p-2 hover:text-leaf" aria-label="Diminuir">
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-8 text-center text-sm font-semibold">{item.qty}</span>
                      <button onClick={() => updateQty(idx, 1)} className="p-2 hover:text-leaf" aria-label="Aumentar">
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <p className="font-display text-lg font-bold">R$ {(item.price * item.qty).toFixed(2).replace(".", ",")}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <aside className="h-fit rounded-lg border border-border bg-surface p-6 lg:sticky lg:top-24">
            <h2 className="font-display text-xl font-bold">Resumo</h2>
            <div className="mt-4 space-y-2 text-sm">
              <Row label="Subtotal" value={`R$ ${subtotal.toFixed(2).replace(".", ",")}`} />
              <Row label="Entrega" value={`R$ ${delivery.toFixed(2).replace(".", ",")}`} />
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
              <span className="font-semibold">Total</span>
              <span className="font-display text-2xl font-bold">R$ {total.toFixed(2).replace(".", ",")}</span>
            </div>
            <Link
              to="/checkout"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-leaf px-6 py-4 font-bold text-leaf-foreground transition hover:bg-leaf/90"
            >
              Finalizar pedido <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/produtos" className="mt-3 block text-center text-sm text-muted-foreground hover:text-foreground">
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
