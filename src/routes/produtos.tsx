import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ProductCard } from "@/components/ProductCard";
import { SectionHeading } from "@/components/SectionHeading";
import { products, type ProductCategory } from "@/data/products";

export const Route = createFileRoute("/produtos")({
  head: () => ({
    meta: [
      { title: "Nossos Produtos — Amazonas Berry" },
      {
        name: "description",
        content:
          "Confira os produtos da Amazonas Berry: açaí Polpanorte, sorvetes, milk-shakes, picolés e complementos.",
      },
    ],
  }),
  component: ProdutosPage,
});

const categories: ("Todos" | ProductCategory)[] = [
  "Todos",
  "Açaí",
  "Sorvete",
  "Milk-Shake",
  "Picolé",
  "Embalagens",
];

function ProdutosPage() {
  const [active, setActive] = useState<(typeof categories)[number]>("Todos");
  const filtered = active === "Todos" ? products : products.filter((p) => p.category === active);

  return (
    <div className="container mx-auto px-4 pb-6 pt-2 md:px-8 md:pb-8 md:pt-4">
      <SectionHeading
        eyebrow="Catálogo"
        title={
          <>
            Nossos <span className="text-gradient-brand">Produtos</span>
          </>
        }
        description="Do potinho ao potão, o seu Açaí Polpanorte no tamanho perfeito para toda ocasião."
        align="center"
      />

      <div className="mt-5 flex flex-wrap justify-center gap-2">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setActive(c)}
            className={`rounded-full px-5 py-2 text-sm font-semibold transition-all ${
              active === c
                ? "bg-leaf text-leaf-foreground shadow-[var(--shadow-brand)]"
                : "border border-border bg-surface text-muted-foreground hover:text-foreground"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filtered.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
