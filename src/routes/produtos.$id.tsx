import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { Check, ChevronLeft, ShoppingBag } from "lucide-react";
import { getProduct, products } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { useCart } from "@/lib/cart";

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
      <Link to="/produtos" className="mt-6 inline-block font-semibold text-leaf">
        Voltar para o catálogo
      </Link>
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
  const { addItem } = useCart();
  const [size, setSize] = useState(0);
  const [toppings, setToppings] = useState<string[]>([]);

  const toggleTopping = (topping: string) =>
    setToppings((prev) =>
      prev.includes(topping) ? prev.filter((item) => item !== topping) : [...prev, topping],
    );

  const related = products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 4);
  const selectedSize = product.sizes[size];

  const addToCart = () => {
    addItem({ product, size: selectedSize.label, price: selectedSize.price });
  };

  return (
    <div className="container mx-auto px-4 py-10 md:px-8 md:py-16">
      <Link
        to="/produtos"
        className="mb-8 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <ChevronLeft className="h-4 w-4" /> Voltar para o catálogo
      </Link>

      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="relative aspect-square overflow-hidden rounded-lg border border-border bg-surface">
          <img
            src={product.image}
            alt={product.name}
            width={1024}
            height={1024}
            className="h-full w-full object-contain p-4"
          />
          {product.badge && (
            <span className="absolute left-6 top-6 rounded-full bg-leaf px-3 py-1 text-xs font-bold uppercase text-leaf-foreground">
              {product.badge}
            </span>
          )}
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-leaf">
            {product.category}
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold md:text-5xl">{product.name}</h1>
          <p className="mt-4 leading-relaxed text-muted-foreground">{product.description}</p>

          <div className="mt-8">
            <p className="mb-3 text-sm font-semibold">Tamanho</p>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {product.sizes.map((s, i) => (
                <button
                  key={s.label}
                  onClick={() => setSize(i)}
                  className={`rounded-lg border p-4 text-center transition ${
                    size === i
                      ? "border-leaf bg-leaf/10"
                      : "border-border bg-surface hover:border-muted-foreground"
                  }`}
                >
                  <p className="font-display font-bold">{s.label}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    R$ {s.price.toFixed(2).replace(".", ",")}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {product.toppings.length > 0 && (
            <div className="mt-6">
              <p className="mb-3 text-sm font-semibold">Toppings e Complementos</p>
              <div className="flex flex-wrap gap-2">
                {product.toppings.map((topping) => {
                  const active = toppings.includes(topping);
                  return (
                    <button
                      key={topping}
                      onClick={() => toggleTopping(topping)}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-medium transition ${
                        active
                          ? "border-leaf bg-leaf text-leaf-foreground"
                          : "border-border bg-surface text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {active && <Check className="h-3.5 w-3.5" />} {topping}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div className="mt-10 flex items-center justify-between gap-4 rounded-lg border border-border bg-surface p-6">
            <div>
              <p className="text-xs uppercase text-muted-foreground">Total</p>
              <p className="font-display text-3xl font-bold">
                R$ {selectedSize.price.toFixed(2).replace(".", ",")}
              </p>
            </div>
            <button
              type="button"
              onClick={addToCart}
              className="inline-flex items-center gap-2 rounded-md bg-leaf px-6 py-4 font-bold text-leaf-foreground shadow-[var(--shadow-brand)] transition hover:bg-leaf/90"
            >
              <ShoppingBag className="h-5 w-5" /> Adicionar
            </button>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-24">
          <h2 className="mb-8 font-display text-3xl font-bold">Você também pode gostar</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
