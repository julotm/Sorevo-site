import { WA_TEL } from './whatsapp';
export const BASE = 'https://sorevo.eu';
export const ORG_ID = `${BASE}/#org`;
// Profils publics officiels de Sorevo (une seule liste pour tout le site).
export const SAME_AS = [
  'https://www.linkedin.com/company/sorevo-eu/',
  'https://clutch.co/profile/sorevo',
  'https://www.sortlist.es/agency/sorevo',
  'https://www.goodfirms.co/company/sorevo',
  'https://www.lafabriquedunet.fr/agences/agence/sorevo',
  'https://www.malt.fr/profile/julestommymartin',
];
export const FOUNDER = { '@type': 'Person', name: 'Jules Tommy Martin', sameAs: ['https://www.linkedin.com/in/jules-tommy-martin'] };
export const ORG = { '@type': 'ProfessionalService', '@id': ORG_ID, name: 'Sorevo', logo: `${BASE}/favicon.svg`, image: `${BASE}/og.png`, email: 'contact@sorevo.eu', telephone: WA_TEL, sameAs: SAME_AS, founder: FOUNDER, knowsLanguage: ['fr', 'en', 'es'], priceRange: '€' };
