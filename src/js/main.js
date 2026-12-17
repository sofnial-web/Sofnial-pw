import '@fontsource-variable/figtree';
import '../scss/main.scss';
import Collapse from 'bootstrap/js/dist/collapse';

import { initHeader } from './modules/header.js';
import { renderContactDetails } from './modules/contact-details.js';
import { initContactForm } from './modules/contact-form.js';

// Bootstrap Collapse se registra vía data-attributes; la importación basta.
void Collapse;

initHeader();
renderContactDetails();
initContactForm();

document.querySelectorAll('[data-year]').forEach((el) => {
  el.textContent = String(new Date().getFullYear());
});
