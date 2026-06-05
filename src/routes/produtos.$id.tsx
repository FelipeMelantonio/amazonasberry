import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { Check, ChevronLeft, ShoppingBag } from "lucide-react";
import { getProduct, products } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";

export const Route = createFileRoute("/produtos/$id")({
  loader: ({ params }) => {
    const product = getProduct(params.id);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.product.name ?? "Produto"} — Amazonas Berry` },
      { name: "description", content: loaderData?.product.shortDescription ?? "" },
    ],
  }),
  notFoundComponent: () => (
    <div className="container mx-auto px-4 py-32 text-center">
      <h1 className="font-display text-3xl font-bold">Produto não encontrado</h1>
      <Link to="/produtos" className="mt-6 inline-block text-leaf font-semibold">Voltar para o catálogo</Link>
    </div>
  ),
  errorComponent: () => (
    <div className="container mx-auto px-4 py-32 text-center">
      <h1 className="font-display text-3xl font-bold">Erro ao carregar produto</h1>
    </div>
  ),
  component: ProductDetail,
});

function ProductDetail() {
  const { product } = Route.useLoaderData();
  const [size, setSize] = useState(0);
  const [toppings, setToppings] = useState<string[]>([]);

  const toggleTopping = (t: string) =>
    setToppings((prev) => (prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]));

  const related = products.filter((p) => p.id !== product.id && p.category === product.category).slice(0, 4);

  return (
    <div className="container mx-auto px-4 md:px-8 py-10 md:py-16">
      <Link to="/produtos" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-8">
        <ChevronLeft className="w-4 h-4" /> Voltar para o catálogo
      </Link>

      <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
        <div className="relative aspect-square rounded-3xl overflow-hidden bg-surface border border-border">
          <img
            src={product.image}
            alt={product.name}
            width={1024}
            height={1024}
            className="w-full h-full object-cover"
          />
          {product.badge && (
            <span className="absolute top-6 left-6 px-3 py-1 rounded-full bg-leaf text-leaf-foreground text-xs font-bold uppercase">
              {product.badge}
            </span>
          )}
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-leaf font-semibold">{product.category}</p>
          <h1 className="mt-2 font-display text-4xl md:text-5xl font-bold">{product.name}</h1>
          <p className="mt-4 text-muted-foreground leading-relaxed">{product.description}</p>

          <div className="mt-8">
            <p className="text-sm font-semibold mb-3">Tamanho</p>
            <div className="grid grid-cols-3 gap-2">
              {product.sizes.map((s: { label: string; price: number }, i: number) => (
                <button
                  key={s.label}
                  onClick={() => setSize(i)}
                  className={`p-4 rounded-2xl border text-center transition ${
                    size === i
                      ? "border-leaf bg-leaf/10"
                      : "border-border bg-surface hover:border-muted-foreground"
                  }`}
                >
                  <p className="font-display font-bold">{s.label}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">R$ {s.price.toFixed(2).replace(".", ",")}</p>
                </button>
              ))}
            </div>
          </div>

          {product.toppings.length > 0 && (
            <div className="mt-6">
              <p className="text-sm font-semibold mb-3">Toppings & Complementos</p>
              <div className="flex flex-wrap gap-2">
                {product.toppings.map((t: string) => {
                  const on = toppings.includes(t);
                  return (
                    <button
                      key={t}
                      onClick={() => toggleTopping(t)}
                      className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium border transition ${
                        on
                          ? "bg-leaf text-leaf-foreground border-leaf"
                          : "bg-surface border-border text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {on && <Check className="w-3.5 h-3.5" />} {t}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div className="mt-10 p-6 rounded-2xl bg-surface border border-border flex items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase text-muted-foreground">Total</p>
              <p className="font-display text-3xl font-bold">
                R$ {product.sizes[size].price.toFixed(2).replace(".", ",")}
              </p>
            </div>
            <Link
              to="/carrinho"
              className="inline-flex items-center gap-2 px-6 py-4 rounded-full bg-brand hover:bg-brand-glow text-primary-foreground font-bold transition shadow-[var(--shadow-brand)]"
            >
              <ShoppingBag className="w-5 h-5" /> Adicionar ao carrinho
            </Link>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-24">
          <h2 className="font-display text-3xl font-bold mb-8">Você também pode gostar</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      )}
    </div>
  );
}
