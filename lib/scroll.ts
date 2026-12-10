/** Отступ от шапки, чтобы заголовок секции был виден целиком (см. --header-h и --anchor-gap в globals.css). */
function anchorOffset() {
  const css = getComputedStyle(document.documentElement);
  const header = parseFloat(css.getPropertyValue("--header-h")) || 0;
  const gap = parseFloat(css.getPropertyValue("--anchor-gap")) || 0;
  return header + gap;
}

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Плавная прокрутка к секции: она открывается чуть ниже фиксированной шапки. */
export function scrollToSection(id: string) {
  if (id === "home") return scrollToTop();
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - anchorOffset();
  window.scrollTo({ top: Math.max(0, top), behavior: prefersReducedMotion() ? "auto" : "smooth" });
  history.replaceState(null, "", `#${id}`);
}

export function scrollToTop() {
  window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  history.replaceState(null, "", window.location.pathname + window.location.search);
}
