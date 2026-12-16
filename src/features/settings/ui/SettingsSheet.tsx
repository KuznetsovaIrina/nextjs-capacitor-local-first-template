"use client";

import { Sheet } from "@/shared/ui/Sheet";
import { useSettingsSheet } from "../hooks/settingsSheet";
import { Settings } from "../model/settingsSheet.types";
import { ThemeSettings } from "./ThemeSettings";

const SHEET_TITLES = {
  theme: "Тема оформления",
} as const;

function getSettingsTitle(settings: Settings): string {
  if (settings.title) {
    return settings.title;
  }

  return SHEET_TITLES[settings.kind];
}

export function SettingsSheet() {
  const { settings, close } = useSettingsSheet();

  if (!settings) return null;

  return (
    <Sheet
      open
      onOpenChange={(open) => !open && close()}
      title={getSettingsTitle(settings)}
    >
      {settings.kind === "theme" && <ThemeSettings />}
    </Sheet>
  );
}
