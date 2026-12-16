import type { ReactNode } from "react";

type ScrollableScreenProps = {
  children: ReactNode;
  className?: string;
};

export function ScrollableScreen({
  children,
  className = "",
}: ScrollableScreenProps) {
  return (
    <div
      className={`
        min-h-0
        overflow-y-auto
        overflow-x-hidden
        overscroll-contain
        flex flex-col flex-1
        ${className}
      `}
    >
      <div className="flex flex-col flex-1">{children}</div>
    </div>
  );
}
