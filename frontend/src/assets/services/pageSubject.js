// What a page is about, in words, made from its address: "Weld Neck Flange", "Flanges for Raipur". The quote form
// shows it and puts it in the subject of the enquiry, so the buyer does not have to type what the page already says.
const FIXED = {
  uae: 'UAE', usa: 'USA', nace: 'NACE', rtj: 'RTJ', ncr: 'NCR', ss304: 'SS 304', ss316: 'SS 316', f22: '/ F22', 347: '/ 347',
  '/products/buttweld-fittings/': 'Butt Weld Fittings',
  '/products/buttweld-fittings/45-elbow/': '45° Elbow',
  '/products/buttweld-fittings/90-elbow/': '90° Elbow',
  '/products/buttweld-fittings/180-elbow/': '180° Elbow',
  '/products/buttweld-fittings/butt-weld-bends-fittings/': 'Butt Weld Bends',
  '/products/buttweld-fittings/butt-weld-reducers-fittings/': 'Butt Weld Reducers',
  '/products/flanges/alloy-weld-neck-flange-manufacturer/': 'Alloy Steel Weld Neck Flange',
  '/products/flanges/carbon-slip-on-flange-manufacturer/': 'Carbon Steel Slip On Flange',
  '/products/flanges/custom-special-flange-manufacturer/': 'Custom and Special Flanges',
  '/products/flanges/high-temperature-cryogenic-flange/': 'High Temperature and Cryogenic Flanges',
  '/products/flanges/nickel-blind-flange-manufacturer/': 'Nickel Alloy Blind Flange',
  '/products/flanges/rtj-flange-ring-type-joint-for-oil-and-gas/': 'RTJ Flange for Oil and Gas',
  '/products/flanges/rtj-flange-ring-type-joint-for-petrochemical/': 'RTJ Flange for Petrochemical',
  '/standards/asme-b16-5/': 'ASME B16.5 Flanges',
  '/standards/asme-b16-47/': 'ASME B16.47 Flanges',
  '/standards/bs-10-bs-4504/': 'BS 10 and BS 4504 Flanges',
  '/standards/din-2501/': 'DIN 2501 Flanges',
  '/standards/en-1092-1/': 'EN 1092-1 Flanges',
  '/standards/jis-b2220/': 'JIS B2220 Flanges',
  '/oil-gas-pipe-fittings/': 'Oil and Gas Pipe Fittings',
  '/buttweld-fittings-exporter-india/': 'Butt Weld Fittings',
  '/pipe-fittings-manufacturer-india/': 'Pipe Fittings',
  '/udaipur-rajasthan/': 'Flanges for Udaipur, Rajasthan',
  '/udaipur-tripura/': 'Flanges for Udaipur, Tripura',
};
// One-word addresses that are not a town
const NOT_A_TOWN = ['about', 'about-us', 'blogs', 'brochure', 'career', 'certification', 'contact', 'export', 'market-area', 'quality', 'thank-you', 'complaint', '404.html'];
const SMALL = ['and', 'for', 'of', 'in', 'on', 'or', 'vs'];

export const slugWords = (slug = '') => slug.split('-')
  .map((w, i) => FIXED[w] || (i && SMALL.includes(w) ? w : w.charAt(0).toUpperCase() + w.slice(1)))
  .join(' ')
  .replace(/\bSlip on\b/, 'Slip On')
  .replace(/\b(Pharmaceutical|Petrochemical)$/, '$1 Plants')
  .replace(/\b(Marine|General Industrial)$/, '$1 Use');

// '' for pages without a product or place, such as the home page and the blogs
export const pageSubject = (pathname) => {
  if (/^404/.test(document.title)) return '';
  const parts = pathname.split('/').filter(Boolean);
  const path = `/${parts.join('/')}/`;
  if (FIXED[path]) return FIXED[path];
  const [section, ...rest] = parts;
  const last = rest[rest.length - 1];
  switch (section) {
    case undefined: return '';
    case 'products':
    case 'product-details':
      return last ? slugWords(last.replace(/-(manufacturer|supplier)(-\w+)?$/, '').replace(/^(hardox-plate)-(price|sizes)$/, '$1')) : '';
    case 'materials': return last ? slugWords(last) : '';
    case 'industries':
    case 'export':
    case 'market-area':
      return last ? `Flanges for ${slugWords(last)}` : '';
    default: return rest.length || NOT_A_TOWN.includes(section) ? '' : `Flanges for ${slugWords(section)}`;
  }
};

// An enquiry text to show as an example, in the terms of the page
export const exampleFor = (pathname) => {
  if (/hardox/.test(pathname)) return 'Example: Hardox 450 plate, 10 mm, 2 plates';
  if (/plate\//.test(pathname) && !/flange/.test(pathname)) return 'Example: SA 516 Gr 70 plate, 20 mm, 5 plates';
  if (/pipes\//.test(pathname)) return 'Example: A335 P11 pipe, NPS 6, Sch 80, 60 metres';
  if (/buttweld/.test(pathname)) return 'Example: 100 nos 90° elbow, NPS 4, Sch 40, A234 WPB';
  if (/(socket-weld|forged)-fittings/.test(pathname)) return 'Example: 200 nos socket weld coupling, NPS 1, Class 3000, A105';
  return 'Example: 50 nos weld neck flange, NPS 4, Class 150, SS 316';
};

// The kind of page, for the RFQ block in the header (HeroQuote.jsx) and the generate_lead event
const LANDING = ['oil-gas-pipe-fittings', 'buttweld-fittings-exporter-india', 'pipe-fittings-manufacturer-india'];
export const pageType = (pathname) => {
  const [section, ...rest] = pathname.split('/').filter(Boolean);
  if (!section) return 'home';
  if (LANDING.includes(section)) return 'product';
  switch (section) {
    case 'products':
    case 'product-details': return rest.length ? 'product' : 'product_index';
    case 'materials': return rest.length ? 'material' : 'material_index';
    case 'standards': return 'standard';
    case 'export': return ['export_index', 'export_country', 'export_city'][rest.length] || 'other';
    case 'market-area': return rest.length ? 'region' : 'region_index';
    case 'industries': return rest.length ? 'industry' : 'industry_index';
    case 'blogs': return 'blog';
    case 'tech-info': return 'tech_info';
    default: return rest.length ? 'other' : NOT_A_TOWN.includes(section) ? 'company' : 'city';
  }
};

// Where the goods go, as far as the page tells: the export country, India on the Indian town and state pages
export const pageCountry = (pathname) => {
  const [section, country] = pathname.split('/').filter(Boolean);
  if (section === 'export') return country ? slugWords(country) : '';
  return ['city', 'region'].includes(pageType(pathname)) ? 'India' : '';
};
