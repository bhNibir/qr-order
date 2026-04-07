import Link from "next/link";

import { QrMenuLink } from "@/components/qr-menu-link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function Home() {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-gradient-to-b from-background to-muted/30">
      <header className="border-b border-border bg-card/80 px-4 py-4 backdrop-blur">
        <div className="mx-auto flex max-w-lg items-center justify-between">
          <span className="font-semibold tracking-tight text-foreground">
            QR Café
          </span>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">
            Demo
          </span>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-lg flex-1 flex-col gap-8 px-4 py-10">
        <div className="space-y-2 text-center">
          <h1 className="text-balance text-3xl font-bold tracking-tight text-foreground">
            Order from your table
          </h1>
          <p className="text-pretty text-muted-foreground">
            Scan the QR code to open the menu, add items, then checkout with a
            demo payment.
          </p>
        </div>

        <div className="flex flex-col items-center gap-6">
          <QrMenuLink />
          <div className="flex w-full max-w-xs flex-col gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/menu"
              className={cn(
                buttonVariants({ size: "lg" }),
                "w-full justify-center sm:w-auto",
              )}
            >
              Open menu
            </Link>
            <Link
              href="/checkout"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "w-full justify-center sm:w-auto",
              )}
            >
              Go to cart
            </Link>
          </div>
        </div>

        <p className="text-center text-xs text-muted-foreground">
          No account required. This is a local MVP demo.
        </p>
      </main>
    </div>
  );
}
