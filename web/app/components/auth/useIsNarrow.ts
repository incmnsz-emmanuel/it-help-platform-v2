"use client";

import * as React from "react";

export function useIsNarrow(query = "(max-width: 520px)") {
  const subscribe = React.useCallback(
    (cb: () => void) => {
      if (typeof window === "undefined") return () => {};
      const mql = window.matchMedia(query);
      mql.addEventListener("change", cb);
      return () => mql.removeEventListener("change", cb);
    },
    [query],
  );
  const get = React.useCallback(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia(query).matches,
    [query],
  );
  return React.useSyncExternalStore(subscribe, get, () => false);
}
