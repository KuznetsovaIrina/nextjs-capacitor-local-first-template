import { useLiveQuery } from "dexie-react-hooks";
import { Settings } from "@/data/repo/settings.types";
import { settingsRepo } from "@/data/repo/settingsRepo";

export function useOnboardingStatus() {
  const settings = useLiveQuery<Settings | null>(async () => {
    const value = await settingsRepo.get();
    return value ?? null;
  }, []);

  return {
    settings,
    isLoading: settings === undefined,
    onboardingCompleted: settings?.onboardingCompleted ?? false,
  };
}
