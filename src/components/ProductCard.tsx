import { Link } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import type { Product } from "@/data/products";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group relative flex flex-col rounded-3xl overflow-hidden bg-surface border border-border hover:border-brand/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-brand)] h-full">
      <Link to="/produtos/$id" params={{ id: product.id }} className="block aspect-[4/3] overflow-hidden bg-background">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          width={1024}
          height={768}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </Link>

      {product.badge && (
        <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-leaf text-leaf-foreground text-[11px] font-bold uppercase tracking-wide">
          {product.badge}
        </span>
      )}

      <div className="p-5 flex flex-col flex-1 gap-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-leaf font-semibold">{product.category}</p>
            <h3 className="font-display text-xl font-bold mt-0.5 leading-tight">
              <Link to="/produtos/$id" params={{ id: product.id }} className="hover:text-brand-glow transition-colors">
                {product.name}
              </Link>
            </h3>
          </div>
        </div>

        <p className="text-sm text-muted-foreground line-clamp-2 flex-1">{product.shortDescription}</p>

        <div className="flex items-end justify-between pt-2">
          <div>
            <p className="text-[10px] uppercase text-muted-foreground">a partir de</p>
            <p className="font-display text-2xl font-bold">
              R$ {product.price.toFixed(2).replace(".", ",")}
            </p>
          </div>
          <Link
            to="/produtos/$id"
            params={{ id: product.id }}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-brand hover:bg-brand-glow text-primary-foreground text-sm font-semibold transition-colors shadow-[var(--shadow-brand)]"
          >
            <Plus className="w-4 h-4" /> Comprar
          </Link>
        </div>
      </div>
    </article>
  );
}
