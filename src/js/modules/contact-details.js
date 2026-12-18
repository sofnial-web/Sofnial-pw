import { site } from '../site.config.js';

const ICONS = {
  whatsapp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5a8.5 8.5 0 0 0-7.3 12.8L3.5 20.5l4.3-1.1A8.5 8.5 0 1 0 12 3.5Z"/><path d="M9 8.6c.2-.4.5-.4.7-.4h.5c.2 0 .4 0 .5.4l.7 1.6c.1.2 0 .4-.1.6l-.5.6c-.1.1-.2.3 0 .5.4.7 1.6 2 3 2.5.2.1.4 0 .5-.1l.6-.7c.2-.2.4-.2.6-.1l1.5.7c.2.1.4.2.4.4 0 .5-.2 1.3-.9 1.7-.6.4-1.6.5-3.3-.2-2.2-.9-3.7-3.2-3.9-3.5-.3-.4-.8-1.4-.8-2.3 0-.8.3-1.3.5-1.6Z" class="fill"/></svg>',
  phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 3.5h2.6l1.4 4-2 1.3a10.5 10.5 0 0 0 6.6 6.6l1.3-2 4 1.4v2.6a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2Z"/></svg>',
  email: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7 8 6 8-6"/></svg>',
};

const digits = (value) => value.replace(/\D/g, '');

/**
 * Pinta los datos de contacto y redes definidos en site.config.js.
 * Si un dato está vacío no se muestra nada (nunca se inventan datos).
 */
export function renderContactDetails() {
  const { email, phone, whatsapp } = site.contact;

  const items = [];
  if (whatsapp) items.push({ key: 'whatsapp', label: 'WhatsApp', text: 'Escríbenos por WhatsApp', href: `https://wa.me/${digits(whatsapp)}`, external: true });
  if (phone) items.push({ key: 'phone', label: 'Teléfono', text: phone, href: `tel:+${digits(phone)}` });
  if (email) items.push({ key: 'email', label: 'Correo', text: email, href: `mailto:${email}` });

  // Botones de contacto directo (sección Contacto)
  const quick = document.querySelector('[data-contact-details]');
  if (quick) {
    items.forEach((item) => {
      const a = document.createElement('a');
      a.className = `contact-btn contact-btn--${item.key}`;
      a.innerHTML = `${ICONS[item.key]}<span><small></small><strong></strong></span>`;
      a.querySelector('small').textContent = item.label;
      a.querySelector('strong').textContent = item.key === 'whatsapp' ? (phone || 'Abrir chat') : item.text;
      setLink(a, item);
      quick.append(a);
    });
  }

  // Lista de contacto del pie
  const footerList = document.querySelector('[data-contact-list]');
  items
    .filter((item) => item.key !== 'whatsapp')
    .forEach((item) => {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.textContent = item.text;
      setLink(a, item);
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
      a.textContent = socialNames[key] ?? key;
      setLink(a, { href: url, external: true });
      li.append(a);
      socialList.append(li);
    });
    socialList.hidden = false;
  }
}

function setLink(a, { href, external }) {
  a.href = href;
  if (external) {
    a.target = '_blank';
    a.rel = 'noopener';
  }
}
