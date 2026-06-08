import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { Menu, ShoppingBag, UserCircle } from "lucide-react";
import { Logo } from "./Logo";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { useCart } from "@/lib/cart";

const smoothScroll = (targetY: number, duration = 700) => {
  const startY = window.scrollY;
  const distance = targetY - startY;
  const startTime = performance.now();
  const ease = (t: number) =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const step = (now: number) => {
    const progress = Math.min((now - startTime) / duration, 1);
    window.scrollTo(0, startY + distance * ease(progress));
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
};

const nav = [
  { href: "/#sobre", section: "sobre", label: "Sobre Nós" },
  { href: "/#produtos", section: "produtos", label: "Produtos" },
  { href: "/#duvidas", section: "duvidas", label: "Dúvidas" },
  { href: "/#franquias", section: "franquias", label: "Franquias" },
  { href: "/#onde-encontrar", section: "onde-encontrar", label: "Onde Encontrar" },
] as const;

export function Header() {
  const location = useLocation();
  const { count } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const clickedSection = useRef<{ section: string; until: number } | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (location.pathname !== "/") {
      setActiveSection("");
      return;
    }

    const sectionIds = nav.map((item) => item.section);

    const hashSection = location.hash.replace("#", "");
    if (hashSection && sectionIds.includes(hashSection as (typeof sectionIds)[number])) {
      clickedSection.current = { section: hashSection, until: Date.now() + 1500 };
      setActiveSection(hashSection);
    }

    const updateActiveSection = () => {
      if (clickedSection.current && Date.now() < clickedSection.current.until) {
        setActiveSection(clickedSection.current.section);
        return;
      }

      const marker = window.scrollY + 72;
      let current = "";

      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (!element) continue;

        const top = element.getBoundingClientRect().top + window.scrollY;
        if (top <= marker) current = id;
      }

      setActiveSection(current);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, [location.pathname]);

  const getNavClassName = (section: string, baseClassName: string) => {
    const isHomeSection = location.pathname === "/" && activeSection === section;
    const isProductsRoute = section === "produtos" && location.pathname.startsWith("/produtos");

    return `${baseClassName} ${isHomeSection || isProductsRoute ? "text-leaf" : ""}`;
  };

  const activateSection = (section: string, e?: React.MouseEvent<HTMLAnchorElement>) => {
    if (location.pathname !== "/") return;

    e?.preventDefault();
    clickedSection.current = { section, until: Date.now() + 1200 };
    setActiveSection(section);

    const target = document.getElementById(section);
    if (target) {
      const top = target.getBoundingClientRect().top + window.scrollY - 64;
      smoothScroll(top);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/90 backdrop-blur-xl border-b border-border shadow-[0_12px_40px_-28px_rgba(0,0,0,0.9)]"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between h-16 px-4 md:px-8">
        <Logo onClick={(e) => { if (location.pathname === "/") { e.preventDefault(); smoothScroll(0); } }} />

        <nav className="hidden lg:flex items-center gap-1">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => activateSection(item.section, e)}
              className={getNavClassName(
                item.section,
                "px-3 py-2 text-sm font-semibold text-foreground/80 hover:text-foreground transition-colors rounded-md",
              )}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/carrinho"
            className="relative p-2 rounded-md hover:bg-surface transition-colors"
            aria-label="Carrinho"
          >
            <ShoppingBag className="w-5 h-5" />
            {count > 0 ? (
              <span className="absolute -top-0.5 -right-0.5 bg-leaf text-leaf-foreground text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                {count}
              </span>
            ) : null}
          </Link>

          <Button
            asChild
            size="sm"
            className="hidden sm:inline-flex rounded-md bg-leaf text-leaf-foreground hover:bg-leaf/90 font-bold"
          >
            <Link to="/login">
              <UserCircle className="mr-1.5 h-4 w-4" />
              Login
            </Link>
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
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => {
                      activateSection(item.section, e);
                      setOpen(false);
                    }}
                    className={getNavClassName(
                      item.section,
                      "px-4 py-3 text-base font-medium hover:bg-surface rounded-md",
                    )}
                  >
                    {item.label}
                  </a>
                ))}
                <Button asChild className="mt-4 bg-leaf text-leaf-foreground hover:bg-leaf/90">
                  <Link to="/login" onClick={() => setOpen(false)}>
                    Login ou cadastro
                  </Link>
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
