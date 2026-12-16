"use client";

import { useSettingsSheet } from "@/features/settings/hooks/settingsSheet";
import { Button } from "@/shared/ui/Buttons";
import { ChevronRight, Moon } from "lucide-react";

export function SettingsScreen() {
  const openSettings = useSettingsSheet((state) => state.open);

  return (
    <section className="flex flex-col gap-6 px-5 py-6">
      <div>
        <h1 className="text-2xl font-semibold">Настройки</h1>
      </div>

      <Button
        variant="secondary"
        className="w-full justify-between rounded-2xl"
        startIcon={<Moon size={20} />}
        endIcon={<ChevronRight size={20} />}
        onClick={() => openSettings({ kind: "theme" })}
      >
        Тема оформления
      </Button>
    </section>
  );
}
