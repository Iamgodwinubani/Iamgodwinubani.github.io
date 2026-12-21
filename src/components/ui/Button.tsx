import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary";

const base =
  "group relative inline-flex h-12 items-center justify-center gap-2.5 overflow-hidden rounded-full px-6 text-base font-medium tracking-[-0.01em] transition-[background-color,color,border-color,transform] duration-300 ease-expo active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary: "bg-accent text-bg hover:bg-accent-strong",
  secondary: "border border-line-strong bg-bg text-fg hover:border-fg",
};

export function buttonClasses(variant: Variant = "primary", className = "") {
  return `${base} ${variants[variant]} ${className}`;
}

type ButtonLinkProps = Omit<ComponentProps<typeof Link>, "className"> & {
  variant?: Variant;
  className?: string;
  icon?: ReactNode;
};

/** Link styled as a button. Icon nudges on hover. */
export function ButtonLink({ variant = "primary", className, icon, children, ...rest }: ButtonLinkProps) {
  return (
    <Link className={buttonClasses(variant, className)} {...rest}>
      <span>{children}</span>
      {icon ? (
        <span className="transition-transform duration-300 ease-expo group-hover:translate-x-0.5 group-hover:-translate-y-px">
          {icon}
        </span>
      ) : null}
    </Link>
  );
}
