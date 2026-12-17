import { site } from '../site.config.js';

/**
 * Pinta los datos de contacto y redes definidos en site.config.js.
 * Si un dato está vacío no se muestra nada (nunca se inventan datos).
 */
export function renderContactDetails() {
  const { email, phone, whatsapp } = site.contact;

  const items = [];
  if (email) items.push({ label: 'Correo', text: email, href: `mailto:${email}` });
  if (phone) items.push({ label: 'Teléfono', text: phone, href: `tel:${phone.replace(/\s+/g, '')}` });
  if (whatsapp) items.push({ label: 'WhatsApp', text: 'Escríbenos por WhatsApp', href: `https://wa.me/${whatsapp}`, external: true });

  // Bloque de contacto (sección Contacto)
  const details = document.querySelector('[data-contact-details]');
  items.forEach((item) => {
    const li = document.createElement('li');
    li.innerHTML = `<span class="contact-label"></span><a></a>`;
    li.querySelector('.contact-label').textContent = item.label;
    fillLink(li.querySelector('a'), item);
    details?.prepend(li);
  });

  // Lista de contacto del pie
  const footerList = document.querySelector('[data-contact-list]');
  items.forEach((item) => {
    const li = document.createElement('li');
    const a = document.createElement('a');
    fillLink(a, item);
    li.append(a);
    footerList?.append(li);
  });

  // Redes sociales
  const socialNames = { instagram: 'Instagram', linkedin: 'LinkedIn', github: 'GitHub' };
  const socialList = document.querySelector('[data-social-list]');
  const socials = Object.entries(site.social).filter(([, url]) => url);
  if (socialList && socials.length) {
    socials.forEach(([key, url]) => {
      const li = document.createElement('li');
      const a = document.createElement('a');
      fillLink(a, { text: socialNames[key] ?? key, href: url, external: true });
      li.append(a);
      socialList.append(li);
    });
    socialList.hidden = false;
  }

  // Aviso solo en desarrollo para recordar qué falta por configurar
  if (import.meta.env.DEV && !email && !phone) {
    console.info('[SOFNIAL] Añade correo y teléfono en src/js/site.config.js');
  }
}

function fillLink(a, { text, href, external }) {
  a.textContent = text;
  a.href = href;
  if (external) {
    a.target = '_blank';
    a.rel = 'noopener';
  }
}
