export type ThemeMode = "light" | "dark" | "system";

export interface Settings {
  id: string; // единственная запись, id всегда "app" или сгенерированный уникальный ключ установки
  onboardingCompleted: boolean; // флаг, пройден ли онбординг
  theme: ThemeMode; // выбранная тема
  createdAt: string; // когда создан, после прохождения онбординга
  updatedAt: string; // метка времени обновления
}

export type SettingsUpdate = Partial<
  Pick<Settings, "onboardingCompleted" | "theme" | "updatedAt">
>;
