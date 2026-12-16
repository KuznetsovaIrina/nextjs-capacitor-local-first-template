import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.myapp.app",
  appName: "Отпустило",
  webDir: "out",
  plugins: {
    Keyboard: {
      resize: undefined,
      resizeOnFullScreen: true,
    },
  },
};

export default config;
