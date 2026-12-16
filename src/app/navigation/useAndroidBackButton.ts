"use client";

import { useEffect } from "react";
import { App } from "@capacitor/app";
import { handleRegisteredBack } from "./backHandlers";
import { MAIN_TAB, useNavigation } from "./navigation";

export function useAndroidBackButton() {
  useEffect(() => {
    let listener: Awaited<ReturnType<typeof App.addListener>> | null = null;

    const setup = async () => {
      listener = await App.addListener("backButton", () => {
        // Sheet, форма или другой временный overlay.
        if (handleRegisteredBack()) {
          return;
        }

        const { activeScreen, setScreen } = useNavigation.getState();

        // Если открыт не главный экран, возвращаемся на главный таб.
        if (activeScreen !== MAIN_TAB) {
          setScreen(MAIN_TAB);
          return;
        }

        // Выход из приложения.
        void App.exitApp();
      });
    };

    void setup();

    return () => {
      void listener?.remove();
    };
  }, []);
}
