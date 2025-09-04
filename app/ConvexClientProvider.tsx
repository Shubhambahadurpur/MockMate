"use client";

import { ConvexProvider, ConvexReactClient } from "convex/react";
import { ReactNode } from "react";
import ClientProvider from "./ClientProvider";
import { Provider } from "react-redux";
import { store } from "./store";

const convex = new ConvexReactClient(process.env.NEXT_PUBLIC_CONVEX_URL!);

export function ConvexClientProvider({ children }: { children: ReactNode }) {
  return <ConvexProvider client={convex}>
    <Provider store={store}>
      <ClientProvider>
        {children}
      </ClientProvider>
    </Provider>
  </ConvexProvider>;
}