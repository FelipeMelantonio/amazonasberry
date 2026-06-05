import { useState, useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, ShoppingBag } from "lucide-react";
import { Logo } from "./Logo";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";

const nav = [
  { to: "/sobre", label: "Sobre Nós" },
  { to: "/produtos", label: "Produtos" },
  { to: "/faq", label: "Dúvidas" },
  { to: "/franquias", label: "Franquias" },
  { to: "/onde-encontrar", label: "Onde Encontrar" },
] as const;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/90 backdrop-blur-xl border-b border-border shadow-[0_12px_40px_-28px_rgba(0,0,0,0.9)]"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between h-16 px-4 md:px-8">
        <Logo />

        <nav className="hidden lg:flex items-center gap-1">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="px-3 py-2 text-sm font-semibold text-foreground/80 hover:text-foreground transition-colors rounded-md"
              activeProps={{ className: "text-leaf" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/carrinho"
            className="relative p-2 rounded-md hover:bg-surface transition-colors"
            aria-label="Carrinho"
          >
            <ShoppingBag className="w-5 h-5" />
            <span className="absolute -top-0.5 -right-0.5 bg-leaf text-leaf-foreground text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
              2
            </span>
          </Link>

          <Button asChild size="sm" className="hidden sm:inline-flex rounded-md bg-leaf text-leaf-foreground hover:bg-leaf/90 font-bold">
            <Link to="/produtos">Faça seu pedido</Link>
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button className="lg:hidden p-2 rounded-md hover:bg-surface" aria-label="Menu">
                <Menu className="w-5 h-5" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-background border-border">
              <SheetTitle className="font-display text-xl">Menu</SheetTitle>
              <nav className="mt-8 flex flex-col gap-2">
                {nav.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setOpen(false)}
                    className="px-4 py-3 text-base font-medium hover:bg-surface rounded-md"
                  >
                    {item.label}
                  </Link>
                ))}
                <Button asChild className="mt-4 bg-leaf text-leaf-foreground hover:bg-leaf/90">
                  <Link to="/produtos" onClick={() => setOpen(false)}>Faça seu pedido</Link>
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
