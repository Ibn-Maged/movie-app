import { useCallback } from "react";
import { useSearchParams } from "react-router-dom";

// Returns a function that changes some URL search params and keeps the rest.
// Empty values remove the param. Any change resets to page 1.
export function useUpdateSearchParams() {
  const [, setSearchParams] = useSearchParams();

  return useCallback(
    (changes, options) => {
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev);
        for (const [key, value] of Object.entries(changes)) {
          if (value) next.set(key, value);
          else next.delete(key);
        }
        next.delete("page");
        return next;
      }, options);
    },
    [setSearchParams]
  );
}
