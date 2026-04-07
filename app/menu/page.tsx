"use client";

import Link from "next/link";
import { useMemo } from "react";

import { useCart } from "@/components/cart-provider";
import { MenuItemArt } from "@/components/menu-item-art";
import { SiteHeader } from "@/components/site-header";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  CATEGORY_LABEL,
  formatPrice,
  MENU_ITEMS,
  type MenuItem,
} from "@/lib/menu-data";
import { cn } from "@/lib/utils";

function groupByCategory(items: MenuItem[]) {
  const map = new Map<MenuItem["category"], MenuItem[]>();
  for (const item of items) {
    const list = map.get(item.category) ?? [];
    list.push(item);
    map.set(item.category, list);
  }
  return map;
}

function CategoryHeading({ category }: { category: MenuItem["category"] }) {
  return (
    <div className="flex items-center gap-2">
      <CategoryGlyph category={category} />
      <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {CATEGORY_LABEL[category]}
      </h2>
    </div>
  );
}

function CategoryGlyph({ category }: { category: MenuItem["category"] }) {
  const common = "size-5 shrink-0 text-primary";
  if (category === "drinks") {
    return (
      <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden>
        <title>Drinks category</title>
        <path
          d="M6 8h10v8a3 3 0 01-3 3H9a3 3 0 01-3-3V8z"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M16 10h2a2 2 0 012 2v1a2 2 0 01-2 2h-2"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (category === "pastry") {
    return (
      <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden>
        <title>Pastry category</title>
        <path
          d="M4 14c5-4 11-4 16 0-1.5 3-5 5-8 5s-6.5-2-8-5z"
          stroke="currentColor"
          strokeWidth="1.5"
          fill="currentColor"
          fillOpacity="0.15"
        />
      </svg>
    );
  }
  return (
    <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden>
      <title>Food category</title>
      <path
        d="M4 10h16v2H4v-2zM6 6h12M7 14h10v6a1 1 0 01-1 1H8a1 1 0 01-1-1v-6z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MenuCard({ item }: { item: MenuItem }) {
  const { lines, addItem, setLineQty } = useCart();
  const line = lines.find((l) => l.menuItemId === item.id);
  const qty = line?.qty ?? 0;

  return (
    <article
      className={cn(
        "flex gap-3 rounded-2xl border border-border bg-card p-4 shadow-sm",
      )}
    >
      <MenuItemArt item={item} />
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="space-y-1">
          <h2 className="font-semibold leading-tight text-foreground">
            {item.name}
          </h2>
          <p className="text-sm leading-snug text-muted-foreground">
            {item.description}
          </p>
          <p className="text-sm font-medium text-foreground">
            {formatPrice(item.priceCents)}
          </p>
        </div>
        <div className="mt-auto flex items-center justify-between gap-2">
          {qty < 1 ? (
            <Button
              type="button"
              className="w-full"
              onClick={() => addItem(item, 1)}
            >
              Add
            </Button>
          ) : (
            <div className="flex w-full items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="icon"
                className="shrink-0"
                onClick={() => setLineQty(item.id, qty - 1)}
                aria-label="Decrease quantity"
              >
                −
              </Button>
              <span className="flex-1 text-center text-sm font-medium tabular-nums">
                {qty} in cart
              </span>
              <Button
                type="button"
                variant="outline"
                size="icon"
                className="shrink-0"
                onClick={() => setLineQty(item.id, qty + 1)}
                aria-label="Increase quantity"
              >
                +
              </Button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

function MenuCartBar() {
  const { subtotalCents, itemCount } = useCart();
  const hasItems = itemCount > 0;

  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-20 border-t border-border bg-card/95 px-4 py-3 shadow-[0_-4px_24px_rgba(0,0,0,0.06)] backdrop-blur-md dark:shadow-[0_-4px_24px_rgba(0,0,0,0.25)]",
        "pb-[calc(0.75rem+env(safe-area-inset-bottom,0px))]",
      )}
    >
      <div className="mx-auto flex max-w-lg items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="text-xs font-medium text-muted-foreground">Total</p>
          <p className="text-lg font-semibold tabular-nums text-foreground">
            {formatPrice(subtotalCents)}
          </p>
        </div>
        {hasItems ? (
          <Link
            href="/checkout"
            className={cn(
              buttonVariants({ size: "lg" }),
              "shrink-0 no-underline",
            )}
          >
            Pay now
          </Link>
        ) : (
          <Button type="button" size="lg" disabled className="shrink-0">
            Pay now
          </Button>
        )}
      </div>
    </div>
  );
}

export default function MenuPage() {
  const grouped = useMemo(() => groupByCategory(MENU_ITEMS), []);
  const order: MenuItem["category"][] = ["drinks", "pastry", "food"];

  return (
    <div className="flex min-h-full flex-1 flex-col bg-background">
      <SiteHeader title="Menu" />
      <div className="mx-auto w-full max-w-lg flex-1 space-y-8 px-4 py-6 pb-32">
        <p className="text-center text-sm text-muted-foreground">
          Tap items to add — total and Pay now stay below.
        </p>
        {order.map((cat) => {
          const items = grouped.get(cat);
          if (!items?.length) return null;
          return (
            <section key={cat} className="space-y-3">
              <CategoryHeading category={cat} />
              <div className="grid gap-3">
                {items.map((item) => (
                  <MenuCard key={item.id} item={item} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
      <MenuCartBar />
    </div>
  );
}
