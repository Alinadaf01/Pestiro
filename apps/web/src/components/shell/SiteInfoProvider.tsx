"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { SiteInfo } from "@pestiro/contracts";

const Ctx = createContext<{ info: SiteInfo | null; isAuthenticated: boolean }>({
  info: null,
  isAuthenticated: false,
});

export function SiteInfoProvider({
  info,
  isAuthenticated,
  children,
}: {
  info: SiteInfo;
  isAuthenticated: boolean;
  children: ReactNode;
}) {
  return (
    <Ctx.Provider value={{ info, isAuthenticated }}>{children}</Ctx.Provider>
  );
}

export const useSiteInfo = () => useContext(Ctx);
