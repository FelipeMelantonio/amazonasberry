import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { ProductCard } from "./ProductCard";
import type { Product } from "@/data/products";

export function ProductCarousel({ products }: { products: Product[] }) {
  return (
    <Carousel opts={{ align: "start", loop: true }} className="w-full">
      <CarouselContent className="-ml-4">
        {products.map((product) => (
          <CarouselItem
            key={product.id}
            className="pl-4 basis-[85%] sm:basis-1/2 lg:basis-1/3 xl:basis-1/4"
          >
            <ProductCard product={product} />
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="hidden md:flex -left-4 bg-surface border-border text-foreground hover:bg-brand hover:text-primary-foreground" />
      <CarouselNext className="hidden md:flex -right-4 bg-surface border-border text-foreground hover:bg-brand hover:text-primary-foreground" />
    </Carousel>
  );
}
