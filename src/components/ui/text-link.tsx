import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

type TextLinkProps = Omit<ComponentPropsWithoutRef<typeof Link>, "children"> & {
  children: ReactNode;
  /** Visual tone; inherits colour by default. */
  tone?: "inherit" | "leaf" | "lime";
  arrow?: boolean;
};

const tones = {
  inherit: "",
  leaf: "text-leaf-ink",
  lime: "text-lime",
};

/** Inline call-to-action link with an animated underline and arrow. */
export function TextLink({ children, className, tone = "inherit", arrow = true, ...rest }: TextLinkProps) {
  return (
    <Link
      className={cn(
        "group/tl inline-flex items-center gap-2 font-display text-[0.9375rem] font-medium",
        tones[tone],
        className,
      )}
      {...rest}
    >
      <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-500 ease-brand group-hover/tl:bg-[length:100%_1px]">
        {children}
      </span>
      {arrow ? (
        <ArrowRight
          aria-hidden="true"
          className="size-4 transition-transform duration-500 ease-brand group-hover/tl:translate-x-1"
        />
      ) : null}
    </Link>
  );
}
