import Link from "next/link";
import type { ComponentProps } from "react";

type Variant = "primary" | "secondary";

const base =
  "button-md inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg px-3 py-2 transition-[background-color,border-color,color,transform] active:scale-[0.98]";

const variants: Record<Variant, string> = {
  primary: "border border-transparent bg-accent text-bg hover:bg-accent-strong",
  secondary: "border border-line-strong bg-bg text-fg hover:border-fg",
};

export function buttonClasses(variant: Variant = "primary", className = "") {
  return `${base} ${variants[variant]} ${className}`;
}

type ButtonLinkProps = Omit<ComponentProps<typeof Link>, "className"> & { variant?: Variant; className?: string };

/** Link styled as a button. */
export function ButtonLink({ variant = "primary", className, ...rest }: ButtonLinkProps) {
  return <Link className={buttonClasses(variant, className)} {...rest} />;
}
