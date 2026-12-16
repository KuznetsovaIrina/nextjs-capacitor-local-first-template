import { db } from "@/data/db";
import type { Settings } from "@/data/repo/settings.types";
import { SETTINGS_ID, settingsRepo } from "@/data/repo/settingsRepo";

export async function completeOnboarding(): Promise<void> {
  const now = new Date().toISOString();

  await db.transaction("rw", [db.settings], async () => {
    const settings = await settingsRepo.get();

    const nextSettings: Settings = settings
      ? {
          ...settings,
          onboardingCompleted: true,
          updatedAt: now,
        }
      : {
          id: SETTINGS_ID,
          onboardingCompleted: true,
          theme: "system",
          createdAt: now,
          updatedAt: now,
        };

    await settingsRepo.put(nextSettings);
  });
}
