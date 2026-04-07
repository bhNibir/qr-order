"use client";

import Link from "next/link";

import { useCart } from "@/components/cart-provider";
import { cn } from "@/lib/utils";

type SiteHeaderProps = {
  title: string;
  showCart?: boolean;
  className?: string;
};

export function SiteHeader({
  title,
  showCart = true,
  className,
}: SiteHeaderProps) {
  const { itemCount } = useCart();

  return (
    <header
      className={cn(
        "sticky top-0 z-10 border-b border-border bg-card/90 px-4 py-3 backdrop-blur",
        className,
      )}
    >
      <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
        <Link
          href="/"
          className="min-w-14 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          Home
        </Link>
        <h1 className="truncate text-center text-base font-semibold tracking-tight">
          {title}
        </h1>
        {showCart ? (
          <Link
            href="/checkout"
            className="relative inline-flex min-w-14 justify-end text-sm font-medium text-primary"
          >
            Cart
            {itemCount > 0 ? (
              <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                {itemCount > 9 ? "9+" : itemCount}
              </span>
            ) : null}
          </Link>
        ) : (
          <span className="min-w-14" aria-hidden />
        )}
      </div>
    </header>
  );
}
