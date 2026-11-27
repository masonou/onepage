import type { ReactNode } from "react";

type CardProps = {
  children: ReactNode;
  className?: string;
  tone?: "plain" | "soft" | "accent";
};

export function Card({
  children,
  className = "",
  tone = "plain",
}: CardProps) {
  const toneClass = {
    plain: "border-border bg-white",
    soft: "border-border bg-surface",
    accent: "border-accent bg-accent text-white",
  }[tone];

  return (
    <div
      className={[
        "rounded-[1.75rem] border shadow-[0_18px_50px_rgba(15,23,42,0.05)]",
        toneClass,
        className,
      ].join(" ")}
    >
      {children}
    </div>
  );
}
