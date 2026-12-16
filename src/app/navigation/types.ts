import type { LucideIcon } from "lucide-react";

export type Tab = "main" | "settings";
export type NavigationScreen = Tab | "onboarding";

export type TabItemConfig = {
  id: Tab;
  icon: LucideIcon;
  label: string;
  color: string;
};
