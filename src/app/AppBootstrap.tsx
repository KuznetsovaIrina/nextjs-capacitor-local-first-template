"use client";

import { useNavigation } from "@/app/navigation/navigation";
import { useEffect } from "react";
import { useOnboardingStatus } from "./navigation/useOnboardingStatus";
import { useAndroidBackButton } from "./navigation/useAndroidBackButton";

export function AppBootstrap({ children }: { children: React.ReactNode }) {
  const { isLoading, onboardingCompleted, settings } = useOnboardingStatus();
  const theme = settings?.theme ?? "system";

  const hydrateInitialScreen = useNavigation(
    (state) => state.hydrateInitialScreen,
  );
  const isHydrated = useNavigation((state) => state.isHydrated);

  useEffect(() => {
    if (!isLoading) {
      hydrateInitialScreen(onboardingCompleted);
    }
  }, [isLoading, onboardingCompleted, hydrateInitialScreen]);

  useEffect(() => {
    const root = document.documentElement;
    const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");

    const applyTheme = () => {
      const isDark =
        theme === "dark" || (theme === "system" && systemTheme.matches);

      root.classList.toggle("dark", isDark);
      root.classList.toggle("light", !isDark);
      root.style.colorScheme = isDark ? "dark" : "light";
    };

    applyTheme();

    if (theme !== "system") {
      return;
    }

    systemTheme.addEventListener("change", applyTheme);
    return () => systemTheme.removeEventListener("change", applyTheme);
  }, [theme]);

  useAndroidBackButton();

  if (isLoading || !isHydrated) {
    return (
      <div className="flex h-[100dvh] items-center justify-center">
        Загрузка...
      </div>
    );
  }

  return <>{children}</>;
}
