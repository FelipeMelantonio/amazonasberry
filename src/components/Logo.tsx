import { Link } from "@tanstack/react-router";
import logo from "@/assets/logo-308x123.webp";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link to="/" className={`inline-flex items-center ${className}`} aria-label="Amazonas Berry">
      <img src={logo} alt="Amazonas Berry" width={154} height={62} className="h-11 w-auto object-contain" />
    </Link>
  );
}
