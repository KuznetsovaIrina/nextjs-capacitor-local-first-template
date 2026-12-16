export type BackHandler = () => void;

const handlers = new Set<BackHandler>();

export function registerBackHandler(handler: BackHandler): () => void {
  handlers.add(handler);

  return () => {
    handlers.delete(handler);
  };
}

export function handleRegisteredBack(): boolean {
  const currentHandlers = Array.from(handlers);
  const lastHandler = currentHandlers.at(-1);

  if (!lastHandler) {
    return false;
  }

  lastHandler();
  return true;
}
