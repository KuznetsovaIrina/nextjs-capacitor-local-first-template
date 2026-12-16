import { create } from "zustand";
import type { NavigationScreen, Tab } from "./types";

export const MAIN_TAB: Tab = "main";

interface NavigationState {
  activeScreen: NavigationScreen | null;
  isHydrated: boolean;
  setScreen: (screen: NavigationScreen) => void;
  clearScreen: () => void;
  hydrateInitialScreen: (onboardingCompleted: boolean) => void;
}

export const useNavigation = create<NavigationState>((set, get) => ({
  activeScreen: "onboarding",
  isHydrated: false,

  setScreen: (screen) => {
    set({ activeScreen: screen });
  },

  clearScreen: () => {
    set({ activeScreen: null });
  },

  hydrateInitialScreen: (onboardingCompleted) => {
    if (get().isHydrated) return;

    set({
      activeScreen: onboardingCompleted ? MAIN_TAB : "onboarding",
      isHydrated: true,
    });
  },
}));
