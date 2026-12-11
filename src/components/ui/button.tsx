import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Button system.
 *
 *  accent   Electric-lime pill — the primary CTA on dark surfaces.
 *  solid    Deep-green pill — the primary CTA on light surfaces.
 *  outline  Hairline pill for secondary actions on light surfaces.
 *  ghost    Hairline pill for secondary actions on dark surfaces.
 */
export type ButtonVariant = "accent" | "solid" | "outline" | "ghost";
export type ButtonSize = "md" | "lg";

const base =
  "group/btn relative inline-flex items-center justify-center gap-3 rounded-full font-display font-medium tracking-[-0.01em] whitespace-nowrap " +
  "transition-[background-color,color,border-color,box-shadow,transform] duration-500 ease-brand " +
  "active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60";

const variants: Record<ButtonVariant, string> = {
  accent: "bg-lime text-ink hover:bg-lime-soft hover:shadow-[0_0_0_6px_rgb(183_243_74/0.18)]",
  solid: "bg-ink text-beige hover:bg-forest hover:shadow-lift",
  outline: "border border-line-strong text-ink hover:border-ink hover:bg-ink hover:text-beige",
  ghost: "border border-beige/30 text-beige hover:border-beige hover:bg-beige hover:text-ink",
};

const sizes: Record<ButtonSize, string> = {
  md: "h-11 pl-5 pr-2 text-[0.9375rem]",
  lg: "h-14 pl-7 pr-2.5 text-base",
};

const iconWrap: Record<ButtonVariant, string> = {
  accent: "bg-ink text-lime",
  solid: "bg-lime text-ink",
  outline: "bg-ink text-beige group-hover/btn:bg-lime group-hover/btn:text-ink",
  ghost: "bg-beige text-ink group-hover/btn:bg-ink group-hover/btn:text-lime",
};

const iconSizes: Record<ButtonSize, string> = {
  md: "size-7",
  lg: "size-9",
};

interface SharedProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Show the circular arrow badge (default true). */
  withIcon?: boolean;
  /** Override the trailing icon. */
  icon?: ReactNode;
  className?: string;
  children: ReactNode;
}

function Inner({ variant, size, withIcon, icon, children }: Required<Omit<SharedProps, "className" | "icon">> & { icon?: ReactNode }) {
  return (
    <>
      <span>{children}</span>
      {withIcon ? (
        <span
          aria-hidden="true"
          className={cn(
            "inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full transition-colors duration-500 ease-brand",
            iconWrap[variant],
            iconSizes[size],
          )}
        >
          {icon ?? (
            <ArrowUpRight
              className="size-4 transition-transform duration-500 ease-brand group-hover/btn:rotate-45"
              strokeWidth={2}
            />
          )}
        </span>
      ) : null}
    </>
  );
}

export function buttonClasses(variant: ButtonVariant = "solid", size: ButtonSize = "md", withIcon = true, className?: string) {
  return cn(base, variants[variant], sizes[size], !withIcon && (size === "lg" ? "px-7" : "px-5"), className);
}

type ButtonLinkProps = SharedProps &
  Omit<ComponentPropsWithoutRef<typeof Link>, "className" | "children"> & {
    /** Opens in a new tab with safe rel attributes. */
    external?: boolean;
  };

/** Navigational CTA. Internal links use next/link; external ones a plain anchor. */
export function ButtonLink({
  variant = "solid",
  size = "md",
  withIcon = true,
  icon,
  className,
  children,
  external,
  href,
  ...rest
}: ButtonLinkProps) {
  const classes = buttonClasses(variant, size, withIcon, className);
  const inner = (
    <Inner variant={variant} size={size} withIcon={withIcon} icon={icon}>
      {children}
    </Inner>
  );

  const hrefString = typeof href === "string" ? href : href.pathname ?? "/";
  // In-page anchors and protocol links render a plain <a> (no route prefetch).
  const isProtocolLink = /^(https?:|mailto:|tel:|#)/.test(hrefString);

  if (external || isProtocolLink) {
    return (
      <a
        href={hrefString}
        className={classes}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...(rest as ComponentPropsWithoutRef<"a">)}
      >
        {inner}
        {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...rest}>
      {inner}
    </Link>
  );
}

type ButtonProps = SharedProps & Omit<ComponentPropsWithoutRef<"button">, "className" | "children">;

/** Action button (forms, toggles). */
export function Button({
  variant = "solid",
  size = "md",
  withIcon = false,
  icon,
  className,
  children,
  type = "button",
  ...rest
}: ButtonProps) {
  return (
    <button type={type} className={buttonClasses(variant, size, withIcon, className)} {...rest}>
      <Inner variant={variant} size={size} withIcon={withIcon} icon={icon}>
        {children}
      </Inner>
    </button>
  );
}
