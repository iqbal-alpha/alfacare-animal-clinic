/** Smooth-scrolls to a section ID while honoring user reduced-motion preference. */
export function scrollToSection(sectionId: string): void {
  const target = document.getElementById(sectionId);
  if (!target) return;

  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
}
