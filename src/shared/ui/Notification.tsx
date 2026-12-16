import { JSX } from "react/jsx-runtime";

export function NotificationMessage({
  message,
}: {
  message: string | JSX.Element;
}) {
  return (
    <div className="bg-background p-2 border border-border/10">{message}</div>
  );
}
