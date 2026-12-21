/**
 * Simple helper to join CSS class names cleanly, ignoring empty/false values.
 */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}
