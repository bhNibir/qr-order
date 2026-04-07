"use client";

import Link from "next/link";
import { useCart } from "@/components/cart-provider";
import { SiteHeader } from "@/components/site-header";
import { Button, buttonVariants } from "@/components/ui/button";
import { formatPrice } from "@/lib/menu-data";
import { cn } from "@/lib/utils";

export default function CheckoutPage() {
  const { lines, subtotalCents, setLineQty, removeLine, completeDemoPayment } =
    useCart();

  const empty = lines.length === 0;

  return (
    <div className="flex min-h-full flex-1 flex-col bg-background">
      <SiteHeader title="Checkout" />
      <div className="mx-auto w-full max-w-lg flex-1 space-y-6 px-4 py-6">
        {empty ? (
          <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-border bg-muted/30 p-8 text-center">
            <p className="text-muted-foreground">Your cart is empty.</p>
            <Link href="/menu" className={buttonVariants()}>
              Browse menu
            </Link>
          </div>
        ) : (
          <>
            <ul className="space-y-3">
              {lines.map((line) => (
                <li
                  key={line.menuItemId}
                  className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-foreground">{line.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {formatPrice(line.priceCents)} each
                    </p>
                  </div>
                  <div className="flex items-center justify-between gap-3 sm:justify-end">
                    <div className="flex items-center gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        size="icon-sm"
                        onClick={() =>
                          setLineQty(line.menuItemId, line.qty - 1)
                        }
                        aria-label="Decrease quantity"
                      >
                        −
                      </Button>
                      <span className="w-8 text-center text-sm font-medium tabular-nums">
                        {line.qty}
                      </span>
                      <Button
                        type="button"
                        variant="outline"
                        size="icon-sm"
                        onClick={() =>
                          setLineQty(line.menuItemId, line.qty + 1)
                        }
                        aria-label="Increase quantity"
                      >
                        +
                      </Button>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold tabular-nums">
                        {formatPrice(line.priceCents * line.qty)}
                      </p>
                      <button
                        type="button"
                        className="text-xs text-destructive underline-offset-4 hover:underline"
                        onClick={() => removeLine(line.menuItemId)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div
              className={cn(
                "rounded-2xl border border-border bg-card p-4 shadow-sm",
              )}
            >
              <div className="flex items-center justify-between text-base font-semibold">
                <span>Total</span>
                <span className="tabular-nums">
                  {formatPrice(subtotalCents)}
                </span>
              </div>
              <p className="mt-2 text-xs text-muted-foreground">
                Demo only — no real charge. Tap below to simulate a successful
                payment.
              </p>
              <Button
                type="button"
                className="mt-4 w-full"
                size="lg"
                onClick={completeDemoPayment}
              >
                Pay (demo)
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
