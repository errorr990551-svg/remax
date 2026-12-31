// The text of /llms.txt: what the company makes, how to ask for a quote and where the main pages are.
// Written to disk by agent_files.js, which also checks every address against the sitemap.
//
// Only facts that the pages already state (see content-plan/FACTS.md). No prices, no contact details.
// The several hundred town pages are not listed one by one: the sitemap has them.

// [address, name, what the page holds]
const SECTIONS = {
  'Flange types': [
    ['/products/flanges/', 'All flanges', 'types, sizes, classes and materials in one overview'],
    ['/products/flanges/bulk-flange-orders/', 'Bulk flange orders', 'build a list by type, size, class and material with weights, and what a complete enquiry holds'],
    ['/products/flanges/weld-neck-flange/', 'Weld neck flange (WNRF, WNRTJ)', 'dimensions, hub and bore chart, pressure ratings, Class 150 to 2500'],
    ['/products/flanges/slip-on-flange/', 'Slip-on flange (SORF)', 'dimensions, uses and limits'],
    ['/products/flanges/blind-flange/', 'Blind flange (BLRF, BLFF, BLRTJ)', 'thickness and weight charts, sizes to Class 2500'],
    ['/products/flanges/socket-weld-flange/', 'Socket weld flange (SWRF)', 'small-bore lines, Class 150 to 1500'],
    ['/products/flanges/threaded-flange/', 'Threaded flange (NPT, BSPT)', 'dimensions, uses and limits, joints without welding'],
    ['/products/flanges/lap-joint-flange/', 'Lap joint flange (LJFF)', 'how it works with a stub end and what to order'],
    ['/products/flanges/spectacle-blind-flange/', 'Spectacle blind (figure 8)', 'ASME B16.48 dimensions and how to swing one safely'],
    ['/products/flanges/long-weld-neck-flange/', 'Long weld neck flange (LWN)', 'vessel and exchanger nozzles, made to your neck length and bore'],
    ['/products/flanges/rtj-face-flange-manufacturer/', 'RTJ flanges', 'ring joint facing and groove dimensions'],
    ['/products/flanges/high-pressure-flange-manufacturer/', 'High-pressure flanges', 'Class 900, 1500 and 2500'],
    ['/products/flanges/class-150-flange-supplier/', 'Class 150 flanges', 'general utility lines'],
    ['/products/flanges/sour-service-nace-flange/', 'Sour service flanges', 'lines with H2S, NACE requirements'],
    ['/products/flanges/high-temperature-cryogenic-flange/', 'High-temperature and cryogenic flanges', 'grades for hot and very cold service'],
    ['/products/flanges/custom-special-flange-manufacturer/', 'Custom flanges', 'machined to your drawing'],
  ],
  'Flange materials': [
    ['/materials/carbon-steel-flanges/', 'Carbon steel', 'ASTM A105 and low-temperature A350 LF2'],
    ['/materials/stainless-steel-304-flanges/', 'Stainless steel 304/304L', 'ASTM A182 F304/F304L'],
    ['/materials/stainless-steel-316-flanges/', 'Stainless steel 316/316L', 'ASTM A182 F316/F316L, and which of the two to order'],
    ['/materials/stainless-steel-321-347-flanges/', 'Stainless steel 321/347', 'stabilised grades for high temperature'],
    ['/materials/alloy-steel-f11-f22-flanges/', 'Alloy steel F11 and F22', 'steam lines and refinery heaters'],
    ['/materials/alloy-steel-f91-flanges/', 'Alloy steel F91', '9Cr-1Mo-V for creep resistance'],
    ['/materials/duplex-2205-flanges/', 'Duplex 2205', 'ASTM A182 F51 and F60'],
    ['/materials/super-duplex-2507-flanges/', 'Super duplex 2507', 'ASTM A182 F53 for seawater and sour gas'],
    ['/materials/super-duplex-zeron-100-flanges/', 'Super duplex Zeron 100', 'ASTM A182 F55'],
    ['/materials/inconel-625-flanges/', 'Inconel 625', 'ASTM B564 UNS N06625'],
    ['/materials/hastelloy-c276-flanges/', 'Hastelloy C-276', 'ASTM B564 UNS N10276'],
    ['/materials/monel-400-flanges/', 'Monel 400', 'ASTM B564 UNS N04400'],
  ],
  'Flange standards and size charts': [
    ['/standards/asme-b16-5/', 'ASME B16.5', 'NPS 1/2 to 24, Class 150 to 2500'],
    ['/standards/asme-b16-47/', 'ASME B16.47', 'NPS 26 to 60, Series A and Series B'],
    ['/standards/en-1092-1/', 'EN 1092-1', 'types 01 to 13, sizes with weights, steel grades and pressure at temperature'],
    ['/standards/din-2501/', 'DIN 2501', 'bolt patterns for PN 6 to PN 40, DN 10 to DN 600'],
    ['/standards/jis-b2220/', 'JIS B2220', '5K, 10K, 16K and 20K up to 600A'],
    ['/standards/bs-10-bs-4504/', 'BS 10 and BS 4504', 'Tables D, E, F and H in millimetres and inches'],
    ['/tech-info/dimensions/', 'Flange and pipe dimension charts', 'ASME B16.5 Class 150 and 300 flanges, and pipe wall and weight per metre to ASME B36.10M and B36.19M'],
  ],
  'Flange tools and technical charts': [
    ['/tech-info/flange-dimension-finder/', 'Flange dimension finder', 'outside diameter, thickness, bolt circle, holes and hub of any ASME B16.5 or B16.47 flange'],
    ['/tech-info/flange-pressure-temperature-rating/', 'Pressure-temperature rating checker', 'ASME B16.5 working pressure of 30 grades at your temperature'],
    ['/tech-info/flange-bolt-gasket-chart/', 'Bolt and gasket chart', 'stud count, size and length, gasket type, RTJ ring and groove'],
    ['/tech-info/flange-compatibility-checker/', 'Flange compatibility checker', 'whether two flanges of different standards bolt together'],
    ['/tech-info/flange-material-selector/', 'Flange material selector', 'a grade from fluid, chlorides and temperature'],
    ['/tech-info/weight-chart/', 'Weight formulas', 'pipe, sheet, plate and bar'],
    ['/tech-info/chemical-composition/', 'Chemical composition', 'stainless, duplex, carbon and alloy grades'],
    ['/tech-info/mechanical-properties/', 'Mechanical properties', 'tensile strength, yield strength, elongation and hardness'],
  ],
  'Pipe fittings and pipes': [
    ['/pipe-fittings-manufacturer-india/', 'Pipe fittings', 'the range at a glance and how to order'],
    ['/products/buttweld-fittings/', 'Butt weld fittings', 'ASME B16.9 elbows, tees, reducers and caps, sizes, schedules and grades'],
    ['/products/buttweld-fittings/90-elbow/', '90 degree elbow', 'long and short radius'],
    ['/products/buttweld-fittings/45-elbow/', '45 degree elbow', 'long radius'],
    ['/products/buttweld-fittings/180-elbow/', '180 degree return bend', 'heater coils and heat exchangers'],
    ['/products/buttweld-fittings/straight-tee/', 'Equal tee', 'three outlets of one size'],
    ['/products/buttweld-fittings/reducing-tee/', 'Reducing tee', 'a smaller branch'],
    ['/products/buttweld-fittings/concentric-reducer/', 'Concentric reducer', 'both ends on one centre line'],
    ['/products/buttweld-fittings/eccentric-reducer/', 'Eccentric reducer', 'one flat side, and which side goes up'],
    ['/products/buttweld-fittings/oval-caps/', 'Pipe end caps', 'closing a pipe end by welding'],
    ['/products/buttweld-fittings/butt-weld-bends-fittings/', 'Pipe bends', '3D to 10D radius'],
    ['/products/forged-fittings/', 'Forged fittings', 'ASME B16.11 socket weld and threaded fittings'],
    ['/products/socket-weld-fittings/', 'Socket weld fittings', 'elbows, tees, couplings, unions and the rest of the range'],
    ['/products/pipes/alloy-steel-pipes/', 'Alloy steel pipes', 'ASTM A335 P5, P9, P11, P22 and P91'],
  ],
  'Steel plates': [
    ['/product-details/hardox-plate/', 'Hardox wear plate', "made by SSAB, with SSAB's certificate. Hardox is a trademark of the SSAB group of companies"],
    ['/product-details/hardox-450-plate/', 'Hardox 450 plate', 'hardness, sizes, bending and welding'],
    ['/product-details/hardox-plate-sizes/', 'Hardox plate sizes', 'thickness by grade, width, flatness and tolerance'],
    ['/product-details/hardox-plate-price/', 'How Hardox plate is priced', 'what moves the rate and how to compare offers. No price list'],
    ['/product-details/hardox-plate-delhi-ncr/', 'Hardox plate for Delhi NCR', 'Delhi, Gurugram, Noida, Ghaziabad and Faridabad'],
    ['/product-details/hardox-plate-faridabad/', 'Hardox plate for Faridabad', 'Hardox 500 and 450 for machine builders and workshops'],
    ['/product-details/hardox-plate-uae/', 'Hardox plate for the UAE', 'container sizes, duty and papers'],
    ['/product-details/boiler-quality-plate/', 'Boiler quality plate', 'SA516 Gr 60 and 70, IS 2002'],
  ],
  'Guides for buyers': [
    ['/blogs/pipe-flanges-guide/', 'Pipe flanges', 'every type with its drawing abbreviation, faces and classes'],
    ['/blogs/weld-neck-vs-slip-on-flange/', 'Weld neck or slip-on (WNRF or SORF)', 'strength, weight, welding and cost'],
    ['/blogs/lap-joint-vs-weld-neck-flange/', 'Lap joint or weld neck', 'when the loose flange saves stainless steel'],
    ['/blogs/socket-weld-vs-threaded-flange/', 'Socket weld or threaded', 'strength, leaks and size limits'],
    ['/blogs/blind-flange-vs-spectacle-blind/', 'Blind flange or spectacle blind', 'closing a line for good or isolating it'],
    ['/blogs/blind-flange-vs-blank-flange/', 'Blind, blank and paddle', 'what each name means'],
    ['/blogs/forged-flange-vs-plate-flange/', 'Forged or plate flange', 'when a flange cut from plate is allowed'],
    ['/blogs/flange-pressure-class-guide/', 'Pressure classes', 'Class 150 to 2500'],
    ['/blogs/class-150-vs-class-300-flange/', 'Class 150 or Class 300', 'ratings, bolts and weight'],
    ['/blogs/flange-face-types/', 'Flange faces', 'raised face, flat face, RTJ and tongue and groove'],
    ['/blogs/raised-face-vs-flat-face-flange/', 'Raised face or flat face', 'gaskets and cast iron partners'],
    ['/blogs/rtj-vs-raised-face-flange/', 'RTJ or raised face', 'high-pressure sealing'],
    ['/blogs/asme-b16-5-vs-b16-47/', 'ASME B16.5 or B16.47', 'where the size limit lies'],
    ['/blogs/asme-b16-47-series-a-vs-series-b/', 'B16.47 Series A or Series B', 'why they do not bolt together'],
    ['/blogs/din-2633-vs-en-1092-1/', 'DIN 2633 and EN 1092-1', 'whether old and new flanges fit'],
    ['/blogs/a105-vs-a350-lf2/', 'A105 or A350 LF2', 'when low temperature needs LF2'],
    ['/blogs/duplex-vs-316-stainless-steel/', 'Duplex 2205 or 316L', 'strength, chlorides and temperature limits'],
    ['/blogs/duplex-vs-super-duplex/', 'Duplex or super duplex', 'pitting resistance and seawater'],
    ['/blogs/stainless-steel-grades-explained/', 'Stainless steel grades', '304, 316, 316L and duplex'],
    ['/blogs/mtc-en10204-explained/', 'EN 10204 certificates', '2.1, 2.2, 3.1 and 3.2'],
    ['/blogs/ibr-approved-fittings-guide/', 'IBR certificates for steam lines', 'which form to ask for under the 2026 rules in India'],
    ['/blogs/oil-and-gas-pipe-fittings-guide/', 'Oil and gas fittings explained', 'classes, sour service, certificates and inspection'],
    ['/blogs/alloy-steel-power-gen-guide/', 'Alloy steel for power plants', 'F11, F22 and P91'],
    ['/blogs/butt-weld-fittings-guide/', 'Butt weld fittings', 'types, standards and schedules'],
    ['/blogs/forged-vs-wrought-fittings/', 'Forged or wrought fittings', 'ordered by class or by schedule'],
    ['/blogs/forged-vs-cast-fittings/', 'Forged or cast fittings', 'defects, ratings and standards'],
    ['/blogs/hardox-400-vs-450/', 'Hardox 400 or 450', 'hardness, bending and wear'],
    ['/blogs/hardox-vs-ar400/', 'Hardox or AR400', 'a brand and a hardness class'],
    ['/blogs/hardox-vs-weldox-strenx/', 'Hardox or Strenx (Weldox)', 'wear plate and structural plate'],
  ],
  Industries: [
    ['/industries/oil-and-gas/', 'Oil and gas', 'sour service, offshore and pipelines'],
    ['/oil-gas-pipe-fittings/', 'Oil and gas and refinery pipe fittings', 'product ranges, matching grades and what to order for each unit'],
    ['/industries/chemical-processing/', 'Chemical processing', '316L, Hastelloy and Inconel'],
    ['/industries/power-generation/', 'Power generation', 'F11, F22 and F91 for steam'],
    ['/industries/water-infrastructure/', 'Water and wastewater', 'pumping stations and treatment plants'],
    ['/industries/marine/', 'Marine and offshore', 'duplex, super duplex and 316'],
    ['/industries/pharmaceutical/', 'Pharmaceutical and biotech', '316L and traceability'],
  ],
  'Delivery in India': [
    ['/market-area/', 'Supply areas in India', 'state and city pages with local industry, transit and typical flange needs'],
    ['/mumbai/', 'Mumbai', 'the home market'],
    ['/market-area/maharashtra/', 'Maharashtra', ''],
    ['/market-area/gujarat/', 'Gujarat', ''],
    ['/market-area/tamil-nadu/', 'Tamil Nadu', ''],
    ['/market-area/karnataka/', 'Karnataka', ''],
    ['/market-area/kerala/', 'Kerala', ''],
    ['/market-area/andhra-pradesh/', 'Andhra Pradesh', ''],
    ['/market-area/odisha/', 'Odisha', ''],
    ['/market-area/jharkhand/', 'Jharkhand', ''],
    ['/market-area/west-bengal/', 'West Bengal', ''],
    ['/market-area/arunachal-pradesh/', 'Arunachal Pradesh', ''],
  ],
  Export: [
    ['/export/', 'Export countries', 'country, port and city pages with standards and shipping papers'],
    ['/buttweld-fittings-exporter-india/', 'Butt weld fittings for export', 'documents and packing'],
    ['/export/uae/', 'Importing flanges into the UAE', 'CEPA origin, HS 7307, documents, free zone or mainland'],
    ['/export/usa/', 'Importing flanges into the USA', 'anti-dumping duty check, HTS 7307 codes and origin marking'],
  ],
  Company: [
    ['/contact/', 'Contact and quote form', 'the place to ask for a price'],
    ['/about-us/', 'About the company', 'forge works in Mumbai, founded by Revaram Purohit and led by Vikas Purohit'],
    ['/certification/', 'Certificates', 'ISO 9001:2015, GST and MSME Udyam registration, mill test certificates'],
    ['/about/iso-9001-certified-flange-manufacturer/', 'What the ISO 9001:2015 system covers', 'tests and papers for bulk orders'],
    ['/quality/', 'Quality checks', 'chemical, mechanical and size tests'],
    ['/brochure/', 'Product catalogue', 'PDF download'],
    ['/terms/', 'Terms of use', 'from enquiry to order, and what the size tables are for'],
    ['/privacy-policy/', 'Privacy policy', 'what happens to the details in a form'],
  ],
};

const COUNTRY = /^\/export\/([a-z-]+)\/$/;
const name = (slug) => slug.split('-').map((w) => w[0].toUpperCase() + w.slice(1)).join(' ');

/** The addresses that llms.txt names one by one: the main pages of the site */
export const MAIN_PAGES = new Set(Object.values(SECTIONS).flat().map(([path]) => path));

/** pages: every address of the sitemap */
export function llmsTxt({ site, pages }) {
  const known = new Set(pages);
  const link = ([path, label, note]) => {
    if (!known.has(path)) throw new Error(`llms.txt links to ${path}, which is not in the sitemap`);
    return `- [${label}](${site}${path})${note ? `: ${note}` : ''}`;
  };
  const countries = pages.filter((p) => COUNTRY.test(p) && !MAIN_PAGES.has(p)).sort().map((p) => [p, name(p.match(COUNTRY)[1]), '']);
  const sections = { ...SECTIONS, Export: [...SECTIONS.Export, ...countries] };

  return `# Remax Forge & Fittings

> Manufacturer and exporter of forged flanges and pipe fittings in Mumbai, India, certified to ISO 9001:2015. Flanges to ASME B16.5, ASME B16.47 and EN 1092-1 in carbon, stainless, duplex and alloy steel and in nickel alloys, butt weld and socket weld fittings, and steel plate, with EN 10204 3.1 mill test certificates.

How to use this site:

- Prices are not published. Every price comes as a written quote. For flanges and fittings it is sent within 30 minutes of the enquiry.
- To ask for a quote, a person fills in the form on the [contact page](${site}/contact/) or opens it with the "Get Quote" button on any page. The phone number and email address are shown after the form is sent.
- A complete flange enquiry gives type, size, class or PN, facing, material grade, pipe schedule for weld neck and socket weld, quantity, standard, delivery place and the certificates needed. One file can be attached: a list, a drawing or a photo, up to 3 MB.
- Every page is also available as Markdown. Add index.md to its address, for example ${site}/products/flanges/index.md, or send the header "Accept: text/markdown".
- AI tools can search the site, read its pages and look up flange sizes through the MCP server at ${site}/mcp. It only reads and needs no login.
- All pages, also those for single towns and ports, are in the [sitemap](${site}/sitemap.xml).

${Object.entries(sections).map(([title, links]) => `## ${title}\n\n${links.map(link).join('\n')}`).join('\n\n')}
`;
}
