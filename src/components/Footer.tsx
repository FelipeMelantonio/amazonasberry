import { Link } from "@tanstack/react-router";
import { useLocation } from "@tanstack/react-router";
import { Instagram, MapPin, MessageCircle, Phone } from "lucide-react";
import { Logo } from "./Logo";

export function Footer() {
  const location = useLocation();
  const footerMargin = location.pathname.startsWith("/produtos") ? "mt-10" : "mt-32";

  return (
    <footer className={`${footerMargin} border-t border-border bg-surface/40`}>
      <div className="container mx-auto grid gap-12 px-4 py-16 md:grid-cols-4 md:px-8">
        <div className="space-y-4 md:col-span-2">
          <Logo />
          <p className="max-w-sm text-sm text-muted-foreground">
            O açaí natural mais delicioso da cidade!
          </p>
          <div>
            <h4 className="mb-3 font-display text-sm font-bold text-leaf">Redes Sociais</h4>
            <div className="flex gap-3">
              <a
                href="#"
                className="rounded-md bg-surface p-2 transition-colors hover:bg-brand"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="rounded-md bg-surface p-2 transition-colors hover:bg-brand"
                aria-label="WhatsApp"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div>
          <h4 className="mb-4 font-display text-sm font-bold text-leaf">Seções</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>
              <Link to="/sobre" className="hover:text-foreground">
                Sobre Nós
              </Link>
            </li>
            <li>
              <Link to="/produtos" className="hover:text-foreground">
                Nossos Produtos
              </Link>
            </li>
            <li>
              <Link to="/faq" className="hover:text-foreground">
                Dúvidas Frequentes
              </Link>
            </li>
            <li>
              <Link to="/franquias" className="hover:text-foreground">
                Franquias
              </Link>
            </li>
            <li>
              <Link to="/onde-encontrar" className="hover:text-foreground">
                Onde Encontrar
              </Link>
            </li>
            <li>
              <a href="#" className="hover:text-foreground">
                Política de Privacidade
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-foreground">
                Política de Cookies
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-display text-sm font-bold text-leaf">Contato</h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
              R. Milton Meris Jaqueta, 191 - Vl Carmelo - Botucatu/SP
            </li>
            <li className="flex gap-2">
              <Phone className="mt-0.5 h-4 w-4 shrink-0" />
              (11) 94109-1607
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="container mx-auto px-4 py-6 text-center text-xs text-muted-foreground md:px-8">
          Copyright © 2024 - Amazonas Berry
        </div>
      </div>
    </footer>
  );
}
