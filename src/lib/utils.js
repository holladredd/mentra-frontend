/**
 * Concatenates classes conditionally
 * Useful for Tailwind CSS classes
 */
export function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}
