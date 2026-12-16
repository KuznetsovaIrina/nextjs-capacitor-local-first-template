"use client";

import { create } from "zustand";
import { Settings } from "../model/settingsSheet.types";

interface SettingsSheetState {
  settings: Settings | null;
  open: (settings: Settings) => void;
  close: () => void;
}

export const useSettingsSheet = create<SettingsSheetState>((set) => ({
  settings: null,

  open: (settings) => set({ settings }),

  close: () => set({ settings: null }),
}));
