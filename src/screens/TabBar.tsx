"use client";

import { useNavigation } from "@/app/navigation/navigation";
import type { TabItemConfig } from "@/app/navigation/types";
import { CalendarDays, Settings2 } from "lucide-react";

export const TABS: TabItemConfig[] = [
  {
    id: "main",
    icon: CalendarDays,
    label: "Главная",
    color: "var(--foreground)",
  },
  {
    id: "settings",
    icon: Settings2,
    label: "Настройки",
    color: "var(--foreground)",
  },
];

export const TAB_BAR_HEIGHT = "80px";

function TabBarItem({ tab }: { tab: TabItemConfig }) {
  const activeScreen = useNavigation((state) => state.activeScreen);
  const setScreen = useNavigation((state) => state.setScreen);

  const isActive = tab.id === activeScreen;

  const Icon = tab.icon;

  return (
    <button
      type="button"
      onClick={() => setScreen(tab.id)}
      className={`
        relative
        flex min-w-0 flex-1
        flex-col items-center justify-center
        gap-2
        rounded-xl
        py-2
        transition-all duration-200
        active:scale-95
        ${isActive ? "opacity-100" : "opacity-50"}
      `}
      style={{ color: tab.color }}
    >
      <span
        className={`
          text-[21px] leading-none
          transition-transform duration-200
          ${isActive ? "scale-105" : ""}
        `}
      >
        <Icon size={21} strokeWidth={isActive ? 2.2 : 1.8} />
      </span>

      <span
        className={`
          text-[14px] font-semibold leading-tight
          text-foreground
          transition-opacity
        `}
      >
        {tab.label}
      </span>
    </button>
  );
}

export function TabBar() {
  return (
    <div
      className="
        relative z-[200]
        w-full
        border-t border-border/10
        bg-background/95
        shadow-[0_-8px_25px_-12px_rgba(0,0,0,0.25)]
        backdrop-blur-xl
      "
      style={{ height: TAB_BAR_HEIGHT }}
    >
      <div className="mx-auto flex h-full max-w-xl items-center px-2">
        <div className="flex min-w-0 flex-1">
          {TABS.map((tab) => (
            <TabBarItem tab={tab} key={tab.id} />
          ))}
        </div>
      </div>
    </div>
  );
}
