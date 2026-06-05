import { Link } from "@tanstack/react-router";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link to="/" className={`inline-flex items-baseline gap-1 font-display ${className}`}>
      <span className="text-2xl font-bold tracking-normal uppercase">
        Amaz<span className="text-leaf">ô</span>nas
      </span>
      <span className="text-sm text-leaf font-semibold">berry</span>
    </Link>
  );
}
