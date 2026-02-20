"use client";

import { ConvexProvider as ConvexProviderBase } from "convex/react";
import { convex } from "./convex";

export function ConvexClientProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  // If Convex is not configured, just render children
  if (!convex) {
    return <>{children}</>;
  }

  return <ConvexProviderBase client={convex}>{children}</ConvexProviderBase>;
}
