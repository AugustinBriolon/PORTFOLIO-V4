/** False without the API, or when the visitor asked for reduced motion. */
export function canViewTransition(): boolean {
  return (
    Boolean(document.startViewTransition) && !matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/**
 * Runs a DOM update inside a view transition, and resolves once it has finished.
 * When a view transition cannot run, the update is simply instant.
 */
export function runViewTransition(update: () => void): Promise<void> {
  if (!canViewTransition()) {
    update();
    return Promise.resolve();
  }
  return document.startViewTransition(update).finished;
}
