"use client";

import type { ReactNode } from "react";

import { CartProvider } from "@/components/cart-provider";

export function Providers({ children }: { children: ReactNode }) {
  return <CartProvider>{children}</CartProvider>;
}
