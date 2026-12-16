import { AnimatePresence, motion } from "framer-motion";
import { ScrollableScreen } from "./ScrollableScreen";
import type { Tab } from "@/app/navigation/types";
import { HomeScreen } from "../HomeScreen";
import { SettingsScreen } from "../SettingsScreen";

type TabContentProps = {
  activeTab: Tab;
};

export function TabContent({ activeTab }: TabContentProps) {
  return (
    <ScrollableScreen>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={activeTab}
          className="flex flex-col flex-1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.1, ease: "easeInOut" }}
        >
          {activeTab === "main" && <HomeScreen />}
          {activeTab === "settings" && <SettingsScreen />}
        </motion.div>
      </AnimatePresence>
    </ScrollableScreen>
  );
}
