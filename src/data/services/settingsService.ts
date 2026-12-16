import { settingsRepo } from "@/data/repo/settingsRepo";
import type { ThemeMode } from "@/data/repo/settings.types";

export async function updateTheme(theme: ThemeMode): Promise<void> {
  await settingsRepo.getOrCreate();
  await settingsRepo.update({ theme });
}
