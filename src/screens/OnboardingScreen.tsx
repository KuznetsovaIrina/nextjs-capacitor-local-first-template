import { completeOnboarding } from "@/app/navigation/completeOnboarding";

export function OnboardingScreen({ onComplete }: { onComplete: () => void }) {
  const save = async () => {
    try {
      await completeOnboarding();
      onComplete();
    } catch (e) {
      console.error("Не удалось завершить онбординг", e);
    }
  };

  return (
    <div>
      Это онбординг <button onClick={save}>Начать</button>
    </div>
  );
}
