"use client";

import { CartStoreProvider } from "@/lib/store/cart-store-provider";

export function Providers({ children }: { children: React.ReactNode }) {
  return <CartStoreProvider>{children}</CartStoreProvider>;
}