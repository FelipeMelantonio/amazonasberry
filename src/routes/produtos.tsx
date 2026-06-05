import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ProductCard } from "@/components/ProductCard";
import { SectionHeading } from "@/components/SectionHeading";
import { products, type ProductCategory } from "@/data/products";

export const Route = createFileRoute("/produtos")({
  head: () => ({
    meta: [
      { title: "Nossos Produtos — Amazonas Berry" },
      { name: "description", content: "Confira nosso catálogo completo de açaí, sorvetes, milk-shakes e polpas." },
    ],
  }),
  component: ProdutosPage,
});

const categories: ("Todos" | ProductCategory)[] = ["Todos", "Açaí", "Sorvete", "Milk-Shake", "Polpa"];

function ProdutosPage() {
  const [active, setActive] = useState<(typeof categories)[number]>("Todos");
  const filtered = active === "Todos" ? products : products.filter((p) => p.category === active);

  return (
    <div className="container mx-auto px-4 md:px-8 py-16 md:py-24">
      <SectionHeading
        eyebrow="Catálogo"
        title={<>Nossos <span className="text-gradient-brand">Produtos</span></>}
        description="Do potinho ao potão, do açaí ao milk-shake. Escolha o seu favorito."
        align="center"
      />

      <div className="mt-10 flex flex-wrap justify-center gap-2">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setActive(c)}
            className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${
              active === c
                ? "bg-leaf text-leaf-foreground shadow-[var(--shadow-brand)]"
                : "bg-surface border border-border text-muted-foreground hover:text-foreground"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filtered.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
