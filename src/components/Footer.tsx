import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, MapPin, Phone } from "lucide-react";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="mt-32 border-t border-border bg-surface/40">
      <div className="container mx-auto px-4 md:px-8 py-16 grid gap-12 md:grid-cols-4">
        <div className="md:col-span-2 space-y-4">
          <Logo className="text-2xl" />
          <p className="text-sm text-muted-foreground max-w-sm">
            O açaí natural mais delicioso da cidade! Direto da Amazônia para você,
            com a cremosidade e o sabor que você ama.
          </p>
          <div className="flex gap-3">
            <a href="#" className="p-2 rounded-full bg-surface hover:bg-brand transition-colors" aria-label="Instagram">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="#" className="p-2 rounded-full bg-surface hover:bg-brand transition-colors" aria-label="Facebook">
              <Facebook className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-display text-sm font-bold mb-4 text-leaf">Seções</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/sobre" className="hover:text-foreground">Sobre Nós</Link></li>
            <li><Link to="/produtos" className="hover:text-foreground">Nossos Produtos</Link></li>
            <li><Link to="/faq" className="hover:text-foreground">Dúvidas Frequentes</Link></li>
            <li><Link to="/franquias" className="hover:text-foreground">Franquias</Link></li>
            <li><Link to="/onde-encontrar" className="hover:text-foreground">Onde Encontrar</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm font-bold mb-4 text-leaf">Contato</h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex gap-2"><MapPin className="w-4 h-4 mt-0.5 shrink-0" />R. Milton Merlk Jaqueta, 191 — Vl Carmelo, Botucatu/SP</li>
            <li className="flex gap-2"><Phone className="w-4 h-4 mt-0.5 shrink-0" />(11) 94109-1607</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="container mx-auto px-4 md:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>Copyright © 2026 — Amazonas Berry</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-foreground">Política de Privacidade</a>
            <a href="#" className="hover:text-foreground">Política de Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
