import { SITE } from './site';
import records from './karachi-places.json';
import visitRecords from './karachi-visit.json';

export type Locale = 'ur' | 'en';
export type Place = (typeof records)[number];

interface VisitCopy {
  history: string;
  features: string;
  walk: string;
  photo: string;
  faq: string[];
}

export const visitDetails: Record<string, Record<Locale, VisitCopy> & {
  management?: Record<Locale, string> & {source: string};
}> = visitRecords;

export const places = records;
export const nearbyPath = (locale: Locale, slug = '') =>
  `${locale === 'en' ? '/en' : ''}/nearby/${slug ? slug + '/' : ''}`;
const mapDestinations: Record<string, string> = {
  'mohatta-palace': 'Mohatta Palace Museum, 7 Hatim Alvi Road, Clifton',
  'quaid-e-azam-house': 'Quaid-e-Azam House Museum (Flagstaff House), Fatima Jinnah Road, Karachi Cantonment',
  'wazir-mansion': 'Quaid-i-Azam Birthplace Museum (Wazir Mansion), Newnham Road, Kharadar',
  'clifton-beach': 'Clifton Beach (Sea View), Sea View Road, Clifton',
  'masjid-e-tooba': 'Masjid-e-Tooba, Old Korangi Road, DHA Phase 2',
  'st-andrews-church': 'St Andrew’s Church (Scottish Kirk), Saddar',
  'panchmukhi-hanuman-temple': 'Shri Panchmukhi Hanuman Mandir, Soldier Bazaar',
  'hindu-gymkhana': 'Hindu Gymkhana, National Academy of Performing Arts, M. R. Kiyani Road',
  'varun-dev-temple': 'Shri Varun Dev Mandir, Manora waterfront, Karachi Harbour',
  'french-beach': 'French Beach, between Hawke’s Bay and Paradise Point',
};

// Place links were matched against the attraction name and Karachi address.
const mapPlaceIds: Record<string, string> = {
  'bagh-ibn-e-qasim': 'ChIJv73nAgA9sz4RN5q3u1gTKbg',
  'burns-road': 'ChIJMxJ7cw8_sz4RMmhDyMZNYRM',
  'chaukhandi-tombs': 'ChIJq-XURF0xsz4RLUoa3SDGjwU',
  'clifton-beach': 'ChIJUYd3qA09sz4RNZ8qTD0GZvQ',
  'denso-hall': 'ChIJfbkAEgQ-sz4RY_Q0XHZ6UXg',
  'empress-market': 'ChIJlXVJbG4-sz4RCLLWQzwKV2A',
  'french-beach': 'ChIJe-h6qnMSsz4RBwhVMghM0Q8',
  'frere-hall': 'ChIJe01bS9g9sz4Rbwn4ZiMC3jc',
  'hill-park': 'ChIJ_eBojb0-sz4Ri6Qs9OoeS38',
  'hindu-gymkhana': 'ChIJ6eYnPws-sz4RDVewUbvhhRA',
  'karachi-city-station': 'ChIJobd9j_k_sz4RP9DZ1sB8b74',
  'karachi-port-trust-building': 'ChIJ0ejvnP4Vsz4RiBP17nGXEx4',
  'karachi-safari-park': 'ChIJ6axZEMQ4sz4RsgQh-Efo9lk',
  'karachi-zoo': 'ChIJeRaVZgA_sz4RbIPtCoXlZ4g',
  'kmc-building': 'ChIJAQAQ4gQ-sz4RN4rpnS_KtEY',
  'magnifiscience-centre': 'ChIJFz1QFvc_sz4RCn8K3zfYXv4',
  'maritime-museum': 'ChIJy7pblcs-sz4R-u0pGTfibbk',
  'masjid-e-tooba': 'ChIJWdMbJS48sz4R46eQGQFZT-U',
  'mohatta-palace': 'ChIJ-YKZEaU9sz4RstZuPwjWC8E',
  'national-museum': 'ChIJW9Y_8gs-sz4RssxqSPWnQrI',
  'paf-museum': 'ChIJI5I4mFI5sz4RYD8z8WZMOfI',
  'quaid-e-azam-house': 'ChIJhzdvPdg9sz4RYUscq-dVwTg',
  'sandspit-beach': 'ChIJhzxXVRwUsz4ReOGKHZVANcY',
  'sbp-museum': 'ChIJpV0O2wE-sz4RCzHGypCUpkE',
  'sindh-high-court': 'ChIJuzae2Qw-sz4RnaOC6zEXoEk',
  'st-andrews-church': 'ChIJ4Qy_kG0-sz4RBlvfg9Fy-XY',
  'st-patricks-cathedral': 'ChIJi1MdAHA-sz4R4HaDpwEpm5M',
  'varun-dev-temple': 'ChIJPaVl4koWsz4RtcoHDB6Mc6I',
  'wazir-mansion': 'ChIJbTNnuPgVsz4R4f49QL8SUFc',
};

const mapListingUrls: Record<string, string> = {
  'mazar-e-quaid': SITE.mapsUrl,
  'habib-bank-plaza': 'https://www.google.com/maps?cid=14689099054919987298',
};

// These pins point to the site or arrival area. Reviews still use the named search.
const mapArrivalPins: Record<string, string> = {
  'karachi-cantt-station': '24.843871,67.041231',
  'panchmukhi-hanuman-temple': '24.876477,67.032410',
  'swaminarayan-mandir': '24.854371,67.007958',
};

export const reviewMapUrl = (place: Place) => {
  const listing = mapListingUrls[place.slug];
  if (listing) return listing;

  const destination = mapDestinations[place.slug] ?? `${place.en.name}, ${place.en.address}`;
  const params = new URLSearchParams({ api: '1', query: `${destination}, Karachi, Pakistan` });
  const id = mapPlaceIds[place.slug];
  if (id) params.set('query_place_id', id);
  return `https://www.google.com/maps/search/?${params}`;
};

export const mapUrl = (place: Place) => {
  const pin = mapArrivalPins[place.slug];
  return pin ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(pin)}` : reviewMapUrl(place);
};

const nearbyGroups = [
  ['mazar-e-quaid', 'quaid-e-azam-house', 'frere-hall', 'wazir-mansion'],
  ['frere-hall', 'quaid-e-azam-house', 'hindu-gymkhana', 'sindh-high-court', 'national-museum'],
  ['empress-market', 'st-patricks-cathedral', 'st-andrews-church', 'burns-road'],
  ['wazir-mansion', 'karachi-port-trust-building', 'denso-hall', 'kmc-building', 'swaminarayan-mandir'],
  ['sbp-museum', 'habib-bank-plaza', 'karachi-city-station', 'magnifiscience-centre'],
  ['mohatta-palace', 'bagh-ibn-e-qasim', 'clifton-beach', 'masjid-e-tooba'],
  ['paf-museum', 'maritime-museum', 'karachi-safari-park', 'hill-park', 'chaukhandi-tombs'],
  ['karachi-zoo', 'panchmukhi-hanuman-temple', 'empress-market'],
  ['varun-dev-temple', 'sandspit-beach', 'french-beach'],
  ['karachi-cantt-station', 'quaid-e-azam-house', 'frere-hall'],
];

export const relatedPlaces = (slug: string) => {
  const group = nearbyGroups.find(routes => routes[0] === slug)
    ?? nearbyGroups.find(routes => routes.includes(slug));
  return (group ?? []).filter(route => route !== slug).slice(0, 3)
    .flatMap(route => places.filter(place => place.slug === route));
};

export const featuredPlaces = ['quaid-e-azam-house', 'frere-hall', 'empress-market']
  .flatMap(slug => places.filter(place => place.slug === slug));

export const information: Record<string, Partial<Record<'manager' | 'hours' | 'fees', Record<Locale, string>>> & {source?: string; visitorSource?: string}> = {
  'mazar-e-quaid': {source:'https://qmmb.gov.pk/mausoleum.html', visitorSource:SITE.authority},
  'mohatta-palace': {
    manager: {en: 'Mohatta Palace Museum', ur: 'موہٹہ پیلس عجائب گھر'},
    hours: {en: 'Tuesday to Sunday, 11 am–6 pm. Closed on Mondays. Check the museum’s notice for public holidays and Ramadan.', ur: 'منگل سے اتوار، صبح ۱۱ سے شام ۶ بجے تک۔ پیر کو بند۔ عام تعطیلات اور رمضان کے لیے عجائب گھر کا اعلان دیکھیں۔'},
    fees: {en: 'The museum lists PKR 100 for adults and free admission for children under 12.', ur: 'عجائب گھر کے مطابق بڑوں کا ٹکٹ ۱۰۰ روپے ہے۔ ۱۲ سال سے کم عمر بچوں کا داخلہ مفت ہے۔'},
    source: 'https://www.mohattapalacemuseum.org/about-the-museum',
  },
  'paf-museum': {
    manager: {en: 'Pakistan Air Force Museum', ur: 'پاکستان فضائیہ کا عجائب گھر'},
    hours: {en: 'Monday to Thursday, 9 am–9:30 pm. Friday, 3–10:30 pm. Saturday and Sunday, 9 am–10:30 pm.', ur: 'پیر سے جمعرات صبح ۹ سے رات ۹:۳۰ بجے تک، جمعہ دوپہر ۳ سے رات ۱۰:۳۰ بجے تک، ہفتہ اور اتوار صبح ۹ سے رات ۱۰:۳۰ بجے تک۔'},
    fees: {en: 'The museum lists PKR 150 for adults and PKR 50 for children ages 3–12. Parking is priced separately.', ur: 'عجائب گھر کے مطابق بڑوں کے لیے ۱۵۰ اور ۳ سے ۱۲ سال کے بچوں کے لیے ۵۰ روپے ہیں۔ پارکنگ کی فیس الگ ہے۔'},
    source: 'https://www.pafmuseum.com.pk/museum-map/',
    visitorSource: 'https://www.pafmuseum.com.pk/',
  },
  'magnifiscience-centre': {
    manager: {en: 'The Dawood Foundation', ur: 'دی داؤد فاؤنڈیشن'},
    hours: {en: 'Monday to Thursday, 9 am–5 pm. Closed Friday. Saturday and Sunday, 10 am–7:30 pm.', ur: 'پیر سے جمعرات صبح ۹ سے شام ۵ بجے تک۔ جمعہ بند۔ ہفتہ اور اتوار صبح ۱۰ سے شام ۷:۳۰ بجے تک۔'},
    fees: {en: 'Limited pass from PKR 800 and full building pass from PKR 1,300 on weekdays. Weekend prices differ.', ur: 'عام دنوں میں محدود پاس ۸۰۰ روپے اور پوری عمارت کا پاس ۱،۳۰۰ روپے سے شروع ہوتا ہے۔ ہفتہ اور اتوار کے نرخ الگ ہیں۔'},
    source: 'https://www.magnifiscience.org/visit-info/',
  },
  'karachi-zoo': {
    hours: {en: "Daily, 8 am–8 pm. Wednesdays are reserved for women and children.", ur: "روزانہ صبح ۸ سے رات ۸ بجے تک۔ بدھ خواتین اور بچوں کے لیے مخصوص ہے۔"},
    fees: {en: "Admission PKR 30.", ur: "داخلہ ۳۰ روپے۔"},
    source: 'https://karachizoo.gov.pk/contact/',
  },
  'national-museum': {
    hours: {en: "Closed Wednesday. Summer 8 am–7 pm. Winter 9 am–6 pm.", ur: "بدھ بند۔ گرمیوں میں صبح ۸ سے شام ۷ بجے تک۔ سردیوں میں صبح ۹ سے شام ۶ بجے تک۔"},
    fees: {en: "Pakistani adults PKR 20, children ages 6–12 PKR 10, international visitors PKR 300. Pay cash at the gate.", ur: "پاکستانی بڑوں کے لیے ۲۰ روپے، ۶ سے ۱۲ سال کے بچوں کے لیے ۱۰ روپے اور غیرملکی زائرین کے لیے ۳۰۰ روپے۔ دروازے پر نقد ادائیگی کریں۔"},
    source: 'https://doam.gov.pk/public/heritage-sites/792',
    visitorSource: 'https://iconotheca.com/museums/national-museum-of-pakistan/',
  },
  'tdf-ghar': {manager: {en: 'The Dawood Foundation', ur: 'دی داؤد فاؤنڈیشن'}, source: 'https://www.dawoodfoundation.org/'},
  'sbp-museum': {
    manager: {en: "State Bank of Pakistan", ur: "اسٹیٹ بینک آف پاکستان"},
    hours: {en: "Monday to Saturday, 9:30 am–5 pm. Lunch break 1:30–2:30 pm.", ur: "پیر سے ہفتہ صبح ۹:۳۰ سے شام ۵ بجے تک۔ دوپہر کا وقفہ ۱:۳۰ سے ۲:۳۰ بجے تک۔"},
    fees: {en: "Free admission and guided tours.", ur: "داخلہ اور رہنمائی والا دورہ مفت ہے۔"},
    source: 'https://www.sbp.org.pk/Museum/',
    visitorSource: 'https://www.sbp.org.pk/museum',
  },
  'maritime-museum': {
    manager: {en: "Pakistan Navy", ur: "پاکستان بحریہ"},
    hours: {en: "Monday to Friday, 9 am–10 pm. Saturday and Sunday, 9 am–11 pm.", ur: "پیر سے جمعہ صبح ۹ سے رات ۱۰ بجے تک۔ ہفتہ اور اتوار صبح ۹ سے رات ۱۱ بجے تک۔"},
    fees: {en: "Adults PKR 100, children ages 3–11 PKR 50. Submarine entry PKR 50 separately.", ur: "بڑوں کے لیے ۱۰۰ روپے، ۳ سے ۱۱ سال کے بچوں کے لیے ۵۰ روپے۔ آبدوز کا الگ ٹکٹ ۵۰ روپے۔"},
    source: 'https://www.pakistanmaritimemuseum.com/',
    visitorSource: 'https://pmm.com.pk/visitor-guidelines/',
  },
  'hindu-gymkhana': {manager: {en: 'National Academy of Performing Arts operates the venue.', ur: 'اس مقام کو نیشنل اکیڈمی آف پرفارمنگ آرٹس استعمال کرتی ہے۔'}, source: 'https://napa.org.pk/'},
  'karachi-port-trust-building': {manager: {en: 'Karachi Port Trust', ur: 'کراچی پورٹ ٹرسٹ'}, source: 'https://kpt.gov.pk/'},
  'kmc-building': {manager: {en: 'Karachi Metropolitan Corporation', ur: 'بلدیہ عظمیٰ کراچی'}, source: 'https://www.kmc.gos.pk/'},
  'karachi-cantt-station': {manager: {en: 'Pakistan Railways', ur: 'پاکستان ریلوے'}, source: 'https://www.pakrail.gov.pk/'},
  'karachi-city-station': {manager: {en: 'Pakistan Railways', ur: 'پاکستان ریلوے'}, source: 'https://www.pakrail.gov.pk/'},
  'sindh-high-court': {manager: {en: 'High Court of Sindh', ur: 'سندھ ہائی کورٹ'}, source: 'https://www.sindhhighcourt.gov.pk/'},
  'quaid-e-azam-house': {
    manager: {en: 'Sindh Directorate General of Antiquities', ur: 'ڈائریکٹوریٹ جنرل آثارِ قدیمہ سندھ'},
    hours: {en: '9 am–5 pm. Closed on Wednesdays.', ur: 'صبح ۹ سے شام ۵ بجے تک۔ بدھ کو بند۔'},
    fees: {en: 'The directorate lists PKR 20 for adults, PKR 10 for children ages 6–12 and PKR 300 for international visitors.', ur: 'محکمے کے مطابق بڑوں کے لیے ۲۰ روپے، ۶ سے ۱۲ سال کے بچوں کے لیے ۱۰ روپے اور غیرملکی زائرین کے لیے ۳۰۰ روپے ہیں۔'},
    source: 'https://antiquities.sindhculture.gov.pk/tour/quaid-e-azam-house-museum-karachi/',
  },
  'frere-hall': {source: 'https://stdc.gos.pk/'},
  'wazir-mansion': {
    manager: {en: 'Sindh Department of Culture, Tourism, Antiquities and Archives', ur: 'محکمہ ثقافت، سیاحت، آثارِ قدیمہ و آرکائیوز، حکومت سندھ'},
    source: 'https://antiquities.sindhculture.gov.pk/tour/wazir-mansion-karachi/',
  },
  'chaukhandi-tombs': {source: 'https://doam.gov.pk/public/sites/5815'},
};

const karachiHotelGuide = 'https://www.google.com/travel/hotels/entity/CgsIp_zCl-Oiz-ekARAB';
const luxuryInnGuide = 'https://www.google.com/travel/hotels/entity/ChkItoi_18vJmtp2Gg0vZy8xMWJ6eW5keXdjEAE';
const hamsunGuide = 'https://www.google.com/travel/hotels/entity/ChoIiciw5IyQwtb_ARoNL2cvMTFzYnNfanpqehAB';

// The hotel guides surface Google location review data. Counts reflect these snapshots.
export const ratings: Record<string, { score: number; count: number; source: string }> = {
  'frere-hall': { score: 4.4, count: 10699, source: karachiHotelGuide },
  'mohatta-palace': { score: 4.5, count: 5798, source: karachiHotelGuide },
  'empress-market': { score: 4.2, count: 8032, source: karachiHotelGuide },
  'maritime-museum': { score: 4.5, count: 18832, source: karachiHotelGuide },
  'clifton-beach': { score: 4.2, count: 3371, source: karachiHotelGuide },
  'hill-park': { score: 4.1, count: 4929, source: karachiHotelGuide },
  'quaid-e-azam-house': { score: 4.6, count: 2111, source: karachiHotelGuide },
  'national-museum': { score: 4.3, count: 1940, source: karachiHotelGuide },
  'masjid-e-tooba': { score: 4.8, count: 7179, source: luxuryInnGuide },
  'karachi-safari-park': { score: 3.9, count: 10962, source: luxuryInnGuide },
  'magnifiscience-centre': { score: 4.7, count: 4531, source: hamsunGuide },
};
