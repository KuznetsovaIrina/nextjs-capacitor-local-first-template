import { useAppSettings } from "@/data/hooks/useAppSettings";

export function useOnboardingStatus() {
  const { settings, isLoading } = useAppSettings();

  return {
    settings,
    isLoading,
    onboardingCompleted: settings?.onboardingCompleted ?? false,
  };
}
