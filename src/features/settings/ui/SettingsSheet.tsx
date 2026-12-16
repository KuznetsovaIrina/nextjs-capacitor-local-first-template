"use client";

import { Sheet } from "@/shared/ui/Sheet";
import { useSettingsSheet } from "../hooks/settingsSheet";
import { Settings } from "../model/settingsSheet.types";

const SHEET_TITLES = {
  test1: "TEST 1",
  test2: "test 2",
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
      {settings.kind === "test1" && <div>Это тестовая настройка</div>}
      {settings.kind === "test2" && <div>Это тестовая настройка</div>}
    </Sheet>
  );
}
