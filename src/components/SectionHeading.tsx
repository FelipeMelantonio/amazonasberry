import type { ReactNode } from "react";

interface Props {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
}

export function SectionHeading({ title, description, align = "left" }: Props) {
  return (
    <div className={`max-w-5xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      <h2 className="font-display text-4xl font-bold leading-[1.08] md:text-6xl">{title}</h2>
      {description && (
        <p className={`mt-4 max-w-3xl text-base text-muted-foreground md:text-lg ${align === "center" ? "mx-auto" : ""}`}>
          {description}
        </p>
      )}
    </div>
  );
}
