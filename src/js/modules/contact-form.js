import { site } from '../site.config.js';

const SERVICE_LABELS = {
  web: 'Página web corporativa',
  ecommerce: 'Tienda online',
  app: 'Aplicación web o panel de gestión',
  reservas: 'Sistema de reservas y citas',
  rediseno: 'Rediseño de una web existente',
  mantenimiento: 'Hosting y mantenimiento',
  otro: 'Otro',
};

/**
 * Formulario de contacto:
 * 1. Valida con los estilos de Bootstrap.
 * 2. Si hay `contactEndpoint`, envía un POST con JSON.
 * 3. Si no, y hay email configurado, abre el gestor de correo con el mensaje preparado.
 */
export function initContactForm() {
  const form = document.querySelector('[data-contact-form]');
  if (!form) return;

  const status = form.querySelector('[data-form-status]');
  const submit = form.querySelector('[type="submit"]');
  const submitLabel = submit.textContent;

  // Botones que preseleccionan un servicio (p. ej. "Preguntar por el plan")
  document.querySelectorAll('[data-service-link]').forEach((link) => {
    link.addEventListener('click', () => {
      form.elements.servicio.value = link.dataset.serviceLink;
    });
  });

  const setStatus = (text, type = '') => {
    status.textContent = text;
    status.className = `form-status mb-0 ${type ? `is-${type}` : ''}`;
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    setStatus('');

    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      form.querySelector(':invalid')?.focus();
      return;
    }

    const data = Object.fromEntries(new FormData(form));
    if (data.web) return; // spam (campo trampa relleno)
    delete data.web;
    data.privacidad = true;

    // Opción 1: endpoint propio o servicio de formularios
    if (site.contactEndpoint) {
      submit.disabled = true;
      submit.textContent = 'Enviando…';
      try {
        const response = await fetch(site.contactEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(data),
        });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        form.reset();
        form.classList.remove('was-validated');
        setStatus('Solicitud enviada. Te responderemos lo antes posible.', 'success');
      } catch (error) {
        console.error(error);
        setStatus('No se ha podido enviar la solicitud. Revisa tu conexión e inténtalo de nuevo.', 'error');
      } finally {
        submit.disabled = false;
        submit.textContent = submitLabel;
      }
      return;
    }

    // Opción 2: abrir el correo del usuario con el mensaje preparado
    if (site.contact.email) {
      const subject = `Solicitud de presupuesto: ${SERVICE_LABELS[data.servicio] ?? data.servicio}`;
      const body = [
        `Nombre: ${data.nombre}`,
        data.empresa && `Empresa: ${data.empresa}`,
        `Correo: ${data.email}`,
        data.telefono && `Teléfono: ${data.telefono}`,
        `Servicio: ${SERVICE_LABELS[data.servicio] ?? data.servicio}`,
        '',
        data.mensaje,
      ].filter((line) => line !== '' && line !== undefined && line !== false).join('\n');
      window.location.href = `mailto:${site.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus('Se ha abierto tu correo con la solicitud preparada. Solo tienes que enviarla.', 'success');
      return;
    }

    // Sin configurar todavía
    setStatus(
      import.meta.env.DEV
        ? 'Formulario sin conectar: añade contactEndpoint o email en src/js/site.config.js.'
        : 'El formulario no está disponible en este momento. Vuelve a intentarlo más tarde.',
      'error'
    );
  });
}
