"use client";

import { Drawer } from "vaul";
import { ReactNode } from "react";
import { useBackHandler } from "@/app/navigation/useBackHandler";

interface SheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title?: ReactNode;
  children: ReactNode;
  fixed?: boolean;
  repositionInputs?: boolean;
  dismissible?: boolean;
}

export function Sheet({
  open,
  onOpenChange,
  title,
  children,
  fixed = false,
  repositionInputs = true,
  dismissible = true,
}: SheetProps) {
  useBackHandler(open, () => {
    onOpenChange(false);
  });

  return (
    <Drawer.Root
      repositionInputs={repositionInputs}
      open={open}
      onOpenChange={onOpenChange}
      fixed={fixed}
      shouldScaleBackground
      dismissible={dismissible}
    >
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 z-[1001] bg-background/70 backdrop-blur-xs" />
        <Drawer.Content className="fixed inset-x-0 bottom-0 z-[1001] flex max-h-[75dvh] flex-col overflow-hidden bg-background outline-none ring-1 ring-border/20">
          <div className="flex h-full min-h-0 flex-col">
            <div
              className={`bg-background sticky top-0 py-3 flex gap-2 justify-center`}
            >
              <div className="h-1.5 w-10 shrink-0 rounded-full bg-muted/30" />
            </div>
            <div className="flex min-h-0 flex-1 flex-col overflow-y-auto bg-background px-4 pb-8 pt-4">
              {title && (
                <Drawer.Title className="mb-4 text-center font-serif text-[20px]">
                  {title}
                </Drawer.Title>
              )}
              {children}
            </div>
          </div>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
