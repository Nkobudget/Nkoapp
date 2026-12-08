// Production Vendor Directory (Industry Resources → Vendors). Starts with Lagos and Nigeria.
// `contact: null` means we have not verified the vendor's contact details yet; the card says so.
// To add verified details later, set `contact: { website, phone, email }` (any of them).
export const VENDOR_CATEGORIES = [
  'All',
  'Equipment Rental',
  'Studios',
  'Post-Production',
  'VFX',
  'Film Fixers',
  'Location Services',
  'Production Services',
];

export const DIRECTORY_VENDORS = [
  {
    id: 'anthill', name: 'Anthill Studios', location: 'Lagos, Nigeria',
    about: 'Film and series production, editing, colour and visual effects.',
    categories: ['Production Services', 'Post-Production', 'VFX'], contact: null,
  },
  {
    id: 'ebonylife', name: 'EbonyLife Studios', location: 'Lagos, Nigeria',
    about: 'Studio facilities and production for film and television.',
    categories: ['Studios', 'Production Services'], contact: null,
  },
  {
    id: 'trino', name: 'Trino Studios', location: 'Lagos, Nigeria',
    about: 'Animation, visual effects and post-production.',
    categories: ['VFX', 'Post-Production'], contact: null,
  },
];
