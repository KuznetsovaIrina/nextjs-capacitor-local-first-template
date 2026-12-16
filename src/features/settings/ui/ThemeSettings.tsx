"use client";

import { useState } from "react";
import { Monitor, Moon, Sun } from "lucide-react";
import { toast } from "sonner";
import { useAppSettings } from "@/data/hooks/useAppSettings";
import { updateTheme } from "@/data/services/settingsService";
import type { ThemeMode } from "@/data/repo/settings.types";
import { Button } from "@/shared/ui/Buttons";

const THEME_OPTIONS: {
  value: ThemeMode;
  label: string;
  description: string;
  icon: typeof Sun;
}[] = [
  {
    value: "system",
    label: "Как в системе",
    description: "Следовать настройкам устройства",
    icon: Monitor,
  },
  {
    value: "light",
    label: "Светлая",
    description: "Всегда использовать светлое оформление",
    icon: Sun,
  },
  {
    value: "dark",
    label: "Тёмная",
    description: "Всегда использовать тёмное оформление",
    icon: Moon,
  },
];

export function ThemeSettings() {
  const { settings, isLoading } = useAppSettings();
  const [isSaving, setIsSaving] = useState(false);
  const selectedTheme = settings?.theme ?? "system";

  async function selectTheme(theme: ThemeMode) {
    setIsSaving(true);

    try {
      await updateTheme(theme);
    } catch (error) {
      console.error("Failed to update application theme", error);
      toast.error("Не удалось сохранить тему. Попробуйте ещё раз.");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div className="flex flex-col gap-3" aria-busy={isLoading || isSaving}>
      <div
        role="group"
        aria-label="Тема оформления"
        className="flex flex-col gap-3"
      >
        {THEME_OPTIONS.map(({ value, label, description, icon: Icon }) => {
          const isSelected = selectedTheme === value;

          return (
            <Button
              key={value}
              variant="secondary"
              className={`w-full justify-start gap-3 rounded-2xl text-left ${
                isSelected ? "border-accent ring-1 ring-accent" : ""
              }`}
              startIcon={<Icon size={20} />}
              onClick={() => void selectTheme(value)}
              disabled={isLoading || isSaving}
              aria-pressed={isSelected}
            >
              <span className="flex flex-col items-start">
                <span>{label}</span>
                <span className="text-xs font-normal text-muted">
                  {description}
                </span>
              </span>
            </Button>
          );
        })}
      </div>
    </div>
  );
}
