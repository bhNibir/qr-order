"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import {
  type CompletedOrder,
  LAST_ORDER_STORAGE_KEY,
  useCart,
} from "@/components/cart-provider";
import { SiteHeader } from "@/components/site-header";
import { buttonVariants } from "@/components/ui/button";
import { formatPrice } from "@/lib/menu-data";
import { cn } from "@/lib/utils";

export default function OrderSuccessPage() {
  const { lastOrder } = useCart();
  const [fromStorage, setFromStorage] = useState<CompletedOrder | null>(null);

  useEffect(() => {
    if (lastOrder) return;
    try {
      const raw = sessionStorage.getItem(LAST_ORDER_STORAGE_KEY);
      if (raw) {
        setFromStorage(JSON.parse(raw) as CompletedOrder);
      }
    } catch {
      // ignore
    }
  }, [lastOrder]);

  const order = lastOrder ?? fromStorage;

  if (!order) {
    return (
      <div className="flex min-h-full flex-1 flex-col bg-background">
        <SiteHeader title="Order" showCart={false} />
        <div className="mx-auto flex max-w-lg flex-1 flex-col items-center justify-center gap-4 px-4 py-12 text-center">
          <p className="text-muted-foreground">No order found.</p>
          <Link href="/menu" className={cn(buttonVariants(), "no-underline")}>
            Browse menu
          </Link>
        </div>
      </div>
    );
  }

  const paidAt = new Date(order.paidAt);

  return (
    <div className="flex min-h-full flex-1 flex-col bg-background">
      <SiteHeader title="Thank you" showCart={false} />
      <div className="mx-auto w-full max-w-lg flex-1 space-y-6 px-4 py-8">
        <div className="rounded-2xl border border-border bg-card p-6 text-center shadow-sm">
          <p className="text-sm font-medium text-primary">
            Payment successful (demo)
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-foreground">
            Your order is in
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Order ID:{" "}
            <span className="font-mono text-xs text-foreground">
              {order.id}
            </span>
          </p>
          <p className="mt-2 text-xs text-muted-foreground">
            {paidAt.toLocaleString()}
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-card p-4 shadow-sm">
          <h3 className="text-sm font-semibold text-foreground">Items</h3>
          <ul className="mt-3 space-y-2">
            {order.lines.map((line) => (
              <li
                key={line.menuItemId}
                className="flex justify-between gap-4 text-sm"
              >
                <span className="text-muted-foreground">
                  {line.name} × {line.qty}
                </span>
                <span className="shrink-0 font-medium tabular-nums text-foreground">
                  {formatPrice(line.priceCents * line.qty)}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex items-center justify-between border-t border-border pt-4 text-base font-semibold">
            <span>Total paid</span>
            <span className="tabular-nums">
              {formatPrice(order.totalCents)}
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href="/"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "w-full justify-center sm:flex-1",
            )}
          >
            Back to QR screen
          </Link>
          <Link
            href="/menu"
            className={cn(buttonVariants(), "w-full justify-center sm:flex-1")}
          >
            New order
          </Link>
        </div>
      </div>
    </div>
  );
}
