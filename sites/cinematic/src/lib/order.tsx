"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

export type OrderLine = { id: string; name: string; qty: number; price?: string };

type Ctx = {
  lines: OrderLine[];
  count: number;
  add: (item: { id: string; name: string; price?: string }) => void;
  setQty: (id: string, qty: number) => void;
  clear: () => void;
  isOpen: boolean;
  open: () => void;
  close: () => void;
  lastAdded: string | null;
};

const OrderCtx = createContext<Ctx | null>(null);
const KEY = "abbas-order-v1";

export function OrderProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<OrderLine[]>([]);
  const [isOpen, setOpen] = useState(false);
  const [lastAdded, setLastAdded] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setLines(JSON.parse(raw));
    } catch {}
  }, []);
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(lines));
    } catch {}
  }, [lines]);

  const add = useCallback((item: { id: string; name: string; price?: string }) => {
    setLines((ls) => {
      const f = ls.find((l) => l.id === item.id);
      if (f) return ls.map((l) => (l.id === item.id ? { ...l, qty: l.qty + 1 } : l));
      return [...ls, { ...item, qty: 1 }];
    });
    setLastAdded(item.name);
    window.setTimeout(() => setLastAdded((n) => (n === item.name ? null : n)), 2200);
  }, []);

  const setQty = useCallback((id: string, qty: number) => {
    setLines((ls) => (qty <= 0 ? ls.filter((l) => l.id !== id) : ls.map((l) => (l.id === id ? { ...l, qty } : l))));
  }, []);

  const value = useMemo<Ctx>(
    () => ({
      lines,
      count: lines.reduce((a, l) => a + l.qty, 0),
      add,
      setQty,
      clear: () => setLines([]),
      isOpen,
      open: () => setOpen(true),
      close: () => setOpen(false),
      lastAdded,
    }),
    [lines, add, setQty, isOpen, lastAdded],
  );

  return <OrderCtx.Provider value={value}>{children}</OrderCtx.Provider>;
}

export function useOrder() {
  const c = useContext(OrderCtx);
  if (!c) throw new Error("useOrder outside OrderProvider");
  return c;
}
