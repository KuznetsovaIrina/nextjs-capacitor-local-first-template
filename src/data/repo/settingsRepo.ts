import { db } from "@/data/db";
import { Settings, SettingsUpdate } from "./settings.types";

export const SETTINGS_ID = "app";

export const settingsRepo = {
  get: () => db.settings.get(SETTINGS_ID),

  getOrCreate: async (): Promise<Settings> => {
    const existing = await db.settings.get(SETTINGS_ID);

    if (existing) {
      return existing;
    }

    const now = new Date().toISOString();

    const settings: Settings = {
      id: SETTINGS_ID,
      onboardingCompleted: false,
      theme: "system",
      createdAt: now,
      updatedAt: now,
    };

    await db.settings.add(settings);
    return settings;
  },

  put: (settings: Settings) => db.settings.put(settings),

  update: (patch: SettingsUpdate) =>
    db.settings.update(SETTINGS_ID, {
      ...patch,
      updatedAt: new Date().toISOString(),
    }),
};
