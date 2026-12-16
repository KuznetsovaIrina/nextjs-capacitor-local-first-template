"use client";

import { OnboardingScreen } from "@/screens/OnboardingScreen";
import { MAIN_TAB, useNavigation } from "./navigation/navigation";
import { AppBootstrap } from "./AppBootstrap";
import { TabbedAppLayout } from "@/screens/layout/TabbedAppLayout";

function AppContent() {
  const activeScreen = useNavigation((state) => state.activeScreen);

  const isOnboarding = activeScreen === "onboarding";

  if (isOnboarding) {
    return (
      <OnboardingScreen
        onComplete={() => {
          useNavigation.getState().setScreen(MAIN_TAB);
        }}
      />
    );
  }

  return <TabbedAppLayout />;
}

export default function App() {
  return (
    <AppBootstrap>
      <AppContent />
    </AppBootstrap>
  );
}
