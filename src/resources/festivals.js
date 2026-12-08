// Film Festival Directory (Industry Resources → Festivals).
// `url: null` means we have not confirmed an official contact route yet; the page says so.
// `cityToConfirm: true` flags a location we have not confirmed.
// Websites checked December 2026. FESPACO's official site is fespaco.bf (fespaco.org is not theirs).
export const FESTIVALS = [
  {
    id: 'afriff', short: 'AFRIFF', name: 'Africa International Film Festival', region: 'Africa',
    location: 'Lagos, Nigeria',
    about: 'Flagship Nigerian festival with screenings, training and industry networking for Nollywood and pan-African work.',
    tags: ['Features', 'Shorts', 'Training'], url: 'https://afriff.com',
  },
  {
    id: 'afcm', short: 'AFCM', name: 'AFCM', region: 'Africa',
    location: 'Africa', cityToConfirm: true,
    about: 'Listed in the directory as a priority market for African content buyers and sellers.',
    tags: ['Market'], url: null,
  },
  {
    id: 'ziff', short: 'ZIFF', name: 'Zanzibar International Film Festival', region: 'Africa',
    location: 'Stone Town, Zanzibar, Tanzania',
    about: 'Long-running East African festival celebrating films from the Dhow countries.',
    tags: ['Features', 'Documentary'], url: 'https://ziff.or.tz',
  },
  {
    id: 'diff', short: 'DIFF', name: 'Durban International Film Festival', region: 'Africa',
    location: 'Durban, South Africa',
    about: 'Major South African festival, paired with the Durban FilmMart co-production market.',
    tags: ['Features', 'Market', 'Co-production'], url: 'https://www.durbanfilmfest.co.za',
  },
  {
    id: 'fespaco', short: 'FESPACO', name: 'Panafrican Film and Television Festival of Ouagadougou', region: 'Africa',
    location: 'Ouagadougou, Burkina Faso',
    about: 'Africa’s largest and oldest pan-African film festival, held every two years.',
    tags: ['Features', 'TV', 'Biennial'], url: 'https://fespaco.bf',
  },
  {
    id: 'carthage', short: 'Carthage', name: 'Carthage Film Festival (JCC)', region: 'Africa',
    location: 'Tunis, Tunisia',
    about: 'Historic festival for Arab and African cinema with competitive sections.',
    tags: ['Features', 'Arab & African'], url: null,
  },
  {
    id: 'cairo', short: 'Cairo', name: 'Cairo International Film Festival', region: 'Africa',
    location: 'Cairo, Egypt',
    about: 'One of the region’s leading festivals, with a market and industry days.',
    tags: ['Features', 'Industry days'], url: 'https://ciff.org.eg',
  },
  {
    id: 'eko', short: 'Eko IFF', name: 'Eko International Film Festival', region: 'Africa',
    location: 'Lagos, Nigeria',
    about: 'Lagos-based festival showcasing Nigerian and international independent films.',
    tags: ['Independent'], url: null,
  },
  {
    id: 'irep', short: 'iREP', name: 'iREP International Documentary Film Festival', region: 'Africa',
    location: 'Lagos, Nigeria',
    about: 'Nigeria’s documentary-focused festival, centred on African stories told by Africans.',
    tags: ['Documentary'], url: null,
  },
  {
    id: 'aiff', short: 'AIFF', name: 'Abuja International Film Festival', region: 'Africa',
    location: 'Abuja, Nigeria',
    about: 'Capital-city festival connecting filmmakers with screenings, workshops and policymakers.',
    tags: ['Features', 'Workshops'], url: null,
  },
  {
    id: 'cannes', short: 'Cannes', name: 'Festival de Cannes & Marché du Film', region: 'International',
    location: 'Cannes, France',
    about: 'The world’s leading festival; its Marché du Film is a key market for sales and financing.',
    tags: ['Features', 'Market'], url: 'https://www.festival-cannes.com',
  },
  {
    id: 'berlinale', short: 'Berlinale', name: 'Berlin International Film Festival', region: 'International',
    location: 'Berlin, Germany',
    about: 'A-list festival with the European Film Market and Berlinale Talents programme.',
    tags: ['Features', 'Market', 'Talent lab'], url: 'https://www.berlinale.de',
  },
  {
    id: 'tiff', short: 'TIFF', name: 'Toronto International Film Festival', region: 'International',
    location: 'Toronto, Canada',
    about: 'Major launchpad for awards-season titles and North American distribution deals.',
    tags: ['Features', 'Sales'], url: 'https://tiff.net',
  },
  {
    id: 'sundance', short: 'Sundance', name: 'Sundance Film Festival', region: 'International',
    location: 'Park City, Utah, USA',
    about: 'Leading festival for independent film, with labs and fellowships for emerging filmmakers.',
    tags: ['Independent', 'Labs'], url: 'https://festival.sundance.org',
  },
  {
    id: 'sxsw', short: 'SXSW', name: 'SXSW Film & TV Festival', region: 'International',
    location: 'Austin, Texas, USA',
    about: 'Film, TV and emerging-media festival within the wider SXSW conference.',
    tags: ['Features', 'TV', 'Episodic'], url: 'https://www.sxsw.com',
  },
  {
    id: 'afm', short: 'AFM', name: 'American Film Market', region: 'International',
    location: 'USA', cityToConfirm: true,
    about: 'Business-focused market for licensing, sales and production financing.',
    tags: ['Market', 'Financing'], url: 'https://americanfilmmarket.com',
  },
  {
    id: 'bfi-lff', short: 'BFI LFF', name: 'BFI London Film Festival', region: 'International',
    location: 'London, United Kingdom',
    about: 'The UK’s leading festival, with strong programming of African and diaspora cinema.',
    tags: ['Features', 'Diaspora'], url: 'https://www.bfi.org.uk/london-film-festival',
  },
  {
    id: 'nollywoodweek', short: 'NollywoodWeek', name: 'NollywoodWeek Paris', region: 'International',
    location: 'Paris, France',
    about: 'Dedicated showcase for Nigerian films to European audiences and buyers.',
    tags: ['Nollywood', 'Diaspora'], url: 'https://nollywoodweek.com',
  },
  {
    id: 'paff', short: 'PAFF', name: 'Pan African Film Festival', region: 'International',
    location: 'Los Angeles, USA',
    about: 'One of the largest Black film festivals in the US, celebrating African and diaspora film.',
    tags: ['Features', 'Diaspora'], url: 'https://www.paff.org',
  },
];

export const FESTIVAL_REGIONS = ['All', 'Africa', 'International'];
