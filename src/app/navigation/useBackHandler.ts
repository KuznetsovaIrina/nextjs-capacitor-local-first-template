"use client";

import { useEffect, useRef } from "react";
import { registerBackHandler } from "./backHandlers";

export function useBackHandler(enabled: boolean, onBack: () => void) {
  const onBackRef = useRef(onBack);

  useEffect(() => {
    onBackRef.current = onBack;
  }, [onBack]);

  useEffect(() => {
    if (!enabled) return;

    return registerBackHandler(() => {
      onBackRef.current();
    });
  }, [enabled]);
}
