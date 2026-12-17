/**
 * Cabecera: sombra al hacer scroll, cierre del menú móvil al navegar
 * y marcado del enlace de la sección visible.
 */
export function initHeader() {
  const header = document.querySelector('[data-header]');
  if (!header) return;

  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Cerrar el menú móvil al pulsar un enlace
  const menu = header.querySelector('.navbar-collapse');
  const toggler = header.querySelector('.navbar-toggler');
  header.querySelectorAll('.nav-link, .btn').forEach((link) => {
    link.addEventListener('click', () => {
      if (menu?.classList.contains('show')) toggler?.click();
    });
  });

  // Enlace activo según la sección en pantalla (solo en la página de inicio)
  const links = [...header.querySelectorAll('.nav-link[href^="/#"]')];
  const sections = links
    .map((a) => document.getElementById(a.getAttribute('href').slice(2)))
    .filter(Boolean);
  if (!sections.length || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((a) => {
          const active = a.getAttribute('href') === `/#${entry.target.id}`;
          a.classList.toggle('active', active);
          if (active) a.setAttribute('aria-current', 'true');
          else a.removeAttribute('aria-current');
        });
      });
    },
    { rootMargin: '-45% 0px -50% 0px' }
  );
  sections.forEach((s) => observer.observe(s));
}
