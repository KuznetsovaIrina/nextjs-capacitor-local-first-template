"use client";

import { useState } from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { completeOnboarding } from "@/data/services/onboardingService";
import { Button } from "@/shared/ui/Buttons";

export function OnboardingScreen({ onComplete }: { onComplete: () => void }) {
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const save = async () => {
    setIsSaving(true);
    setErrorMessage(null);

    try {
      await completeOnboarding();
      onComplete();
    } catch (error) {
      console.error("Не удалось завершить онбординг", error);
      setErrorMessage("Не удалось сохранить данные. Попробуйте ещё раз.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <main
      className="relative flex min-h-[100dvh] flex-col overflow-hidden bg-background px-6"
      style={{
        paddingTop: "max(2rem, env(safe-area-inset-top))",
        paddingBottom: "max(1.5rem, env(safe-area-inset-bottom))",
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-16 size-64 rounded-full bg-note-blue/50 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 bottom-24 size-72 rounded-full bg-note-green/50 blur-3xl"
      />

      <div className="relative mx-auto flex w-full max-w-md flex-1 flex-col">
        <div className="flex justify-center">
          <span className="rounded-full border border-border/70 bg-surface/80 px-4 py-2 text-xs font-semibold tracking-[0.16em] text-muted uppercase">
            Моё приложение
          </span>
        </div>

        <section className="flex flex-1 flex-col items-center justify-center py-10 text-center">
          <div
            aria-hidden="true"
            className="relative mb-10 flex size-60 items-center justify-center"
          >
            <div className="absolute inset-3 rounded-full bg-accent/10" />
            <div className="absolute inset-7 rounded-full border border-accent/15" />
            <div className="absolute left-1 top-10 size-14 -rotate-12 rounded-2xl bg-note-yellow shadow-sm" />
            <div className="absolute right-1 bottom-8 size-16 rotate-12 rounded-2xl bg-note-green shadow-sm" />

            <div className="relative flex size-36 flex-col items-center justify-center gap-4 rounded-[2rem] border border-border/70 bg-surface/90 shadow-xl shadow-foreground/10">
              <span className="flex size-16 items-center justify-center rounded-2xl bg-accent/10 text-accent">
                <Sparkles size={32} strokeWidth={1.7} />
              </span>
              <span className="h-2 w-16 rounded-full bg-border/70" />
              <span className="h-2 w-10 rounded-full bg-border/50" />
            </div>
            <Sparkles
              className="absolute right-7 top-5 text-accent"
              size={22}
              strokeWidth={1.7}
            />
            <span className="absolute bottom-5 left-8 size-2 rounded-full bg-accent/60" />
          </div>

          <h1 className="max-w-sm text-4xl font-semibold leading-tight tracking-tight">
            Добро пожаловать
          </h1>
          <p className="mt-4 max-w-xs text-base leading-relaxed text-muted">
            Пространство для ваших идей, мыслей и всего важного.
          </p>
        </section>

        <div className="pb-2">
          {errorMessage && (
            <p
              className="mb-4 rounded-xl border border-border bg-note-rose px-4 py-3 text-center text-sm text-foreground"
              role="alert"
            >
              {errorMessage}
            </p>
          )}
          <Button
            size="lg"
            className="w-full"
            endIcon={<ArrowRight size={20} />}
            onClick={save}
            disabled={isSaving}
            aria-busy={isSaving}
          >
            {isSaving ? "Сохраняем..." : "Начать"}
          </Button>
        </div>
      </div>
    </main>
  );
}
