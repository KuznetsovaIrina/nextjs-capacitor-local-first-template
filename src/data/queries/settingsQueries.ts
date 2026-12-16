import { settingsRepo } from "@/data/repo/settingsRepo";

export async function getAppSettings() {
  return (await settingsRepo.get()) ?? null;
}
