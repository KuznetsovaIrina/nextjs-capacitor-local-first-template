import { useLiveQuery } from "dexie-react-hooks";
import { getAppSettings } from "@/data/queries/settingsQueries";

export function useAppSettings() {
  const settings = useLiveQuery(getAppSettings, []);

  return {
    settings,
    isLoading: settings === undefined,
  };
}
