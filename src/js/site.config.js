/**
 * Configuración de SOFNIAL.
 * Rellena estos datos cuando los tengas. Los campos vacíos NO se muestran en la web.
 */
export const site = {
  name: 'SOFNIAL',
  url: 'https://sofnial.com', // confirma que este es vuestro dominio

  contact: {
    email: 'sofnial.contacto@gmail.com',      // p. ej. 'hola@sofnial.com'
    phone: '+34 641 10 29 81',      // p. ej. '+34 600 000 000'
    whatsapp: '+34 641 10 29 81',   // número en formato internacional sin espacios ni '+', p. ej. '34600000000'
  },

  social: {
    instagram: '',  // URL completa del perfil
    linkedin: '',
    github: '',
  },

  /**
   * A dónde se envía el formulario de contacto (petición POST con JSON).
   * Opciones habituales:
   *  - Un endpoint de Laravel en el futuro, p. ej. 'https://admin.sofnial.com/api/contacto'
   *  - Un servicio de formularios (Formspree, Getform, etc.)
   * Si se deja vacío y hay email configurado, el formulario abre el gestor de correo del usuario.
   */
  contactEndpoint: '',
};
