export const site = {
  name: 'Inventa y Conecta',
  tagline: 'Comprender. Experimentar. Crear.',
  email: 'mcgnexus@gmail.com',
  phone: '614242716',
  phoneDisplay: '+34 614 24 27 16',
  phoneHref: 'tel:+34614242716',
  whatsappHref: 'https://wa.me/34614242716',
  status: 'en-preparacion'
};

export type Lang = 'es' | 'en';

export const ui = {
  es: {
    nav: { home: 'Inicio', youth: 'Jóvenes', adults: 'Tecnología', resources: 'Recursos', project: 'Proyecto', contact: 'Contacto' },
    cta: { contact: 'Contactar', explore: 'Explorar recursos', youth: 'Línea Jóvenes', adults: 'Línea Tecnología' },
    status: 'En preparación',
    statusNote: 'Estamos preparando la oferta. Escríbenos y te avisaremos cuando haya novedades.',
    footer: { rights: 'Inventa y Conecta', privacy: 'Privacidad', made: 'Comprender. Experimentar. Crear.' }
  },
  en: {
    nav: { home: 'Home', youth: 'Youth', adults: 'Technology', resources: 'Resources', project: 'Project', contact: 'Contact' },
    cta: { contact: 'Get in touch', explore: 'Explore resources', youth: 'Youth track', adults: 'Technology track' },
    status: 'In preparation',
    statusNote: 'We are preparing our offer. Contact us and we will let you know when there is news.',
    footer: { rights: 'Inventa y Conecta', privacy: 'Privacy', made: 'Understand. Experiment. Create.' }
  }
} as const;

export function t(lang: Lang) { return ui[lang]; }
