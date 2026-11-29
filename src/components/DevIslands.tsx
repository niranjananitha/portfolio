"use client";

import { useEffect } from "react";

// In `next dev`, scripts/postexport.mjs does not run; load the progressive-enhancement
// islands directly in development. Dead-code eliminated in production builds.
export function DevIslands() {
  useEffect(() => {
    if (process.env.NODE_ENV === "development") {
      void import("@/islands/main");
    }
  }, []);
  return null;
}
