/**
 * Runs a DOM update inside a view transition, and resolves once it has finished.
 * Without the API, or when the visitor asked for reduced motion, the update is simply instant.
 */
export function runViewTransition(update: () => void): Promise<void> {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!document.startViewTransition || reducedMotion) {
    update();
    return Promise.resolve();
  }
  return document.startViewTransition(update).finished;
}
