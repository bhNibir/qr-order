"use client";

import { useRouter } from "next/navigation";
import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import type { MenuItem } from "@/lib/menu-data";

export type CartLine = {
  menuItemId: string;
  name: string;
  priceCents: number;
  qty: number;
};

export type CompletedOrder = {
  id: string;
  lines: CartLine[];
  totalCents: number;
  paidAt: string;
};

/** Session key for last completed order (used on success page after refresh). */
export const LAST_ORDER_STORAGE_KEY = "qr-cafe-last-order";

type CartContextValue = {
  lines: CartLine[];
  lastOrder: CompletedOrder | null;
  itemCount: number;
  subtotalCents: number;
  addItem: (item: MenuItem, qty?: number) => void;
  setLineQty: (menuItemId: string, qty: number) => void;
  removeLine: (menuItemId: string) => void;
  clearCart: () => void;
  completeDemoPayment: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

function loadLastOrderFromStorage(): CompletedOrder | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = sessionStorage.getItem(LAST_ORDER_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CompletedOrder;
    if (
      parsed &&
      typeof parsed.id === "string" &&
      Array.isArray(parsed.lines) &&
      typeof parsed.totalCents === "number"
    ) {
      return parsed;
    }
  } catch {
    // ignore
  }
  return null;
}

function saveLastOrderToStorage(order: CompletedOrder | null) {
  if (typeof window === "undefined") return;
  try {
    if (order === null) {
      sessionStorage.removeItem(LAST_ORDER_STORAGE_KEY);
    } else {
      sessionStorage.setItem(LAST_ORDER_STORAGE_KEY, JSON.stringify(order));
    }
  } catch {
    // ignore
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [lines, setLines] = useState<CartLine[]>([]);
  const [lastOrder, setLastOrder] = useState<CompletedOrder | null>(null);

  useEffect(() => {
    setLastOrder(loadLastOrderFromStorage());
  }, []);

  const itemCount = useMemo(
    () => lines.reduce((sum, line) => sum + line.qty, 0),
    [lines],
  );

  const subtotalCents = useMemo(
    () => lines.reduce((sum, line) => sum + line.priceCents * line.qty, 0),
    [lines],
  );

  const addItem = useCallback((item: MenuItem, qty = 1) => {
    setLines((prev) => {
      const existing = prev.find((l) => l.menuItemId === item.id);
      if (existing) {
        return prev.map((l) =>
          l.menuItemId === item.id ? { ...l, qty: l.qty + qty } : l,
        );
      }
      return [
        ...prev,
        {
          menuItemId: item.id,
          name: item.name,
          priceCents: item.priceCents,
          qty,
        },
      ];
    });
  }, []);

  const setLineQty = useCallback((menuItemId: string, qty: number) => {
    if (qty < 1) {
      setLines((prev) => prev.filter((l) => l.menuItemId !== menuItemId));
      return;
    }
    setLines((prev) =>
      prev.map((l) => (l.menuItemId === menuItemId ? { ...l, qty } : l)),
    );
  }, []);

  const removeLine = useCallback((menuItemId: string) => {
    setLines((prev) => prev.filter((l) => l.menuItemId !== menuItemId));
  }, []);

  const clearCart = useCallback(() => {
    setLines([]);
  }, []);

  const completeDemoPayment = useCallback(() => {
    if (lines.length === 0) return;
    const order: CompletedOrder = {
      id: crypto.randomUUID(),
      lines: lines.map((l) => ({ ...l })),
      totalCents: lines.reduce((sum, l) => sum + l.priceCents * l.qty, 0),
      paidAt: new Date().toISOString(),
    };
    setLastOrder(order);
    saveLastOrderToStorage(order);
    setLines([]);
    router.push("/order/success");
  }, [lines, router]);

  const value = useMemo<CartContextValue>(
    () => ({
      lines,
      lastOrder,
      itemCount,
      subtotalCents,
      addItem,
      setLineQty,
      removeLine,
      clearCart,
      completeDemoPayment,
    }),
    [
      lines,
      lastOrder,
      itemCount,
      subtotalCents,
      addItem,
      setLineQty,
      removeLine,
      clearCart,
      completeDemoPayment,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider");
  }
  return ctx;
}
