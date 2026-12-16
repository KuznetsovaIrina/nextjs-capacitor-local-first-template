import { TabContent } from "./TabContent";
import { Toaster } from "sonner";
import { MAIN_TAB, useNavigation } from "@/app/navigation/navigation";
import { SettingsSheet } from "@/features/settings/ui/SettingsSheet";
import { TabBar } from "../TabBar";

export function TabbedAppLayout() {
  const activeScreen = useNavigation((state) => state.activeScreen);
  const activeTab = activeScreen === "settings" ? "settings" : MAIN_TAB;

  return (
    <>
      <div className="flex h-[100dvh] min-h-0 flex-col overflow-hidden">
        <main className="relative flex min-h-0 flex-1 flex-col overflow-hidden">
          <TabContent activeTab={activeTab} />
        </main>

        <div className="shrink-0">
          <TabBar />
        </div>
      </div>

      <SettingsSheet />

      <Toaster position="bottom-center" closeButton richColors />
    </>
  );
}
