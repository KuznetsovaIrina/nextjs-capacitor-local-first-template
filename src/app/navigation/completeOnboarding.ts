import { db } from "@/data/db";
import { Settings } from "@/data/repo/settings.types";
import { SETTINGS_ID } from "@/data/repo/settingsRepo";

export async function completeOnboarding() {
  const now = new Date().toISOString();

  await db.transaction("rw", [db.settings], async () => {
    const settings = await db.settings.get(SETTINGS_ID);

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

    await db.settings.put(nextSettings);
  });
}
