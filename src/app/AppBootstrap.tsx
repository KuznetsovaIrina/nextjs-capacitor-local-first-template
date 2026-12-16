"use client";

import { useNavigation } from "@/app/navigation/navigation";
import { useEffect } from "react";
import { useOnboardingStatus } from "./navigation/useOnboardingStatus";
import { useAndroidBackButton } from "./navigation/useAndroidBackButton";

export function AppBootstrap({ children }: { children: React.ReactNode }) {
  const { isLoading, onboardingCompleted } = useOnboardingStatus();

  const hydrateInitialScreen = useNavigation(
    (state) => state.hydrateInitialScreen,
  );
  const isHydrated = useNavigation((state) => state.isHydrated);

  useEffect(() => {
    if (!isLoading) {
      hydrateInitialScreen(onboardingCompleted);
    }
  }, [isLoading, onboardingCompleted, hydrateInitialScreen]);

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
