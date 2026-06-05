import { createFileRoute, Link } from "@tanstack/react-router";
import { Minus, Plus, Trash2, ArrowRight } from "lucide-react";
import { useState } from "react";
import { products } from "@/data/products";

export const Route = createFileRoute("/carrinho")({
  head: () => ({ meta: [{ title: "Carrinho — Amazonas Berry" }] }),
  component: Cart,
});

function Cart() {
  const [items, setItems] = useState([
    { product: products[0], size: "500ml", price: 24.9, qty: 1 },
    { product: products[2], size: "400ml", price: 19.9, qty: 2 },
  ]);

  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const delivery = 6.9;
  const total = subtotal + delivery;

  const updateQty = (idx: number, delta: number) =>
    setItems((arr) => arr.map((it, i) => i === idx ? { ...it, qty: Math.max(1, it.qty + delta) } : it));
  const remove = (idx: number) => setItems((arr) => arr.filter((_, i) => i !== idx));

  return (
    <div className="container mx-auto px-4 md:px-8 py-16 md:py-24">
      <h1 className="font-display text-4xl md:text-5xl font-bold">Seu carrinho</h1>
      <p className="text-muted-foreground mt-2">{items.length} {items.length === 1 ? "item" : "itens"} prontos para você</p>

      {items.length === 0 ? (
        <div className="mt-16 text-center p-12 rounded-3xl bg-surface border border-border">
          <p className="text-muted-foreground">Seu carrinho está vazio.</p>
          <Link to="/produtos" className="mt-4 inline-block text-leaf font-semibold">Ir para o catálogo</Link>
        </div>
      ) : (
        <div className="mt-10 grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {items.map((it, idx) => (
              <div key={idx} className="flex gap-4 p-4 rounded-2xl bg-surface border border-border">
                <img src={it.product.image} alt={it.product.name} width={120} height={120} className="w-24 h-24 rounded-xl object-cover" />
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-xs text-leaf uppercase tracking-wider font-semibold">{it.product.category}</p>
                      <h3 className="font-display text-lg font-bold leading-tight">{it.product.name}</h3>
                      <p className="text-xs text-muted-foreground mt-1">Tamanho: {it.size}</p>
                    </div>
                    <button onClick={() => remove(idx)} className="text-muted-foreground hover:text-destructive p-1">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <div className="inline-flex items-center bg-background rounded-full border border-border">
                      <button onClick={() => updateQty(idx, -1)} className="p-2 hover:text-leaf"><Minus className="w-3.5 h-3.5" /></button>
                      <span className="w-8 text-center text-sm font-semibold">{it.qty}</span>
                      <button onClick={() => updateQty(idx, 1)} className="p-2 hover:text-leaf"><Plus className="w-3.5 h-3.5" /></button>
                    </div>
                    <p className="font-display text-lg font-bold">R$ {(it.price * it.qty).toFixed(2).replace(".", ",")}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <aside className="h-fit p-6 rounded-2xl bg-surface border border-border lg:sticky lg:top-24">
            <h2 className="font-display text-xl font-bold">Resumo</h2>
            <div className="mt-4 space-y-2 text-sm">
              <Row label="Subtotal" value={`R$ ${subtotal.toFixed(2).replace(".", ",")}`} />
              <Row label="Entrega" value={`R$ ${delivery.toFixed(2).replace(".", ",")}`} />
            </div>
            <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
              <span className="font-semibold">Total</span>
              <span className="font-display text-2xl font-bold">R$ {total.toFixed(2).replace(".", ",")}</span>
            </div>
            <Link
              to="/checkout"
              className="mt-6 w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-leaf text-leaf-foreground font-bold hover:bg-leaf/90 transition"
            >
              Finalizar pedido <ArrowRight className="w-4 h-4" />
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
    <div className="flex justify-between"><span className="text-muted-foreground">{label}</span><span>{value}</span></div>
  );
}
