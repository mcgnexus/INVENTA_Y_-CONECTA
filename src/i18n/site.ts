export const site = {
  name: 'Inventa y Conecta',
  tagline: 'Comprender. Experimentar. Crear.',
  email: 'mcgnexus@gmail.com',
  phone: '614242716',
  phoneDisplay: '+34 614 24 27 16',
  phoneHref: 'tel:+34614242716',
  whatsappHref: 'https://wa.me/34614242716?text=Hola%2C%20quiero%20informaci%C3%B3n%20sobre%20los%20talleres%20de%20Inventa%20y%20Conecta',
  whatsappNerjaHref: 'https://wa.me/34614242716?text=Hola%2C%20quiero%20inscribir%20a%20mi%20hijo/a%20en%20el%20taller%20de%20Nerja%20del%2019%20de%20diciembre',
  whatsappAlmunecarHref: 'https://wa.me/34614242716?text=Hola%2C%20quiero%20inscribir%20a%20mi%20hijo/a%20en%20el%20taller%20de%20figuritas%20de%20Almu%C3%B1%C3%A9car%20del%2028%20de%20diciembre'
};

export type Lang = 'es' | 'en';

export const ui = {
  es: {
    nav: { home: 'Inicio', youth: 'Jóvenes', adults: 'Tecnología (adultos)', resources: 'Juegos y simuladores', project: 'Quiénes somos', contact: 'Contacto' },
    cta: { contact: 'Contactar', explore: 'Explorar recursos', youth: 'Línea Jóvenes', adults: 'Línea Tecnología' },
    footer: { rights: 'Inventa y Conecta', privacy: 'Privacidad', made: 'Comprender. Experimentar. Crear.' }
  },
  en: {
    nav: { home: 'Home', youth: 'Youth', adults: 'Technology (adults)', resources: 'Games and simulators', project: 'About us', contact: 'Contact' },
    cta: { contact: 'Get in touch', explore: 'Explore resources', youth: 'Youth track', adults: 'Technology track' },
    footer: { rights: 'Inventa y Conecta', privacy: 'Privacy', made: 'Understand. Experiment. Create.' }
  }
} as const;

export function t(lang: Lang) { return ui[lang]; }
