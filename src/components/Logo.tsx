import React from "react";
import { Link } from "@tanstack/react-router";
import logo from "@/assets/logo-308x123.webp";

interface LogoProps {
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

export function Logo({ className = "", onClick }: LogoProps) {
  return (
    <Link to="/" onClick={onClick} className={`inline-flex items-center ${className}`} aria-label="Amazonas Berry">
      <img src={logo} alt="Amazonas Berry" width={154} height={62} className="h-11 w-auto object-contain" />
    </Link>
  );
}
