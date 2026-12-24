// Industry and grade pages for each flange type, listed on that type's product page.
// Shown by components/products/flanges/FlangeVariantLinks.jsx. Each note says what the linked page covers.
// The "... manufacturer in Mumbai" pages are left out on purpose: /mumbai/ is the page for Mumbai searches.
const F = '/products/flanges/';

export const flangeVariantLinks = {
  'blind-flange': {
    heading: 'Blind flanges by industry and material',
    links: [
      [`${F}blind-flange-for-oil-and-gas/`, 'Blind flanges for oil and gas', 'Class 150 to 2500 ratings, RTJ faces, and grades for cold or sour gas.'],
      [`${F}blind-flange-for-mining/`, 'Blind flanges for mining', 'Slurry, tailings and dewatering lines, acid leach grades, and blinds tapped for flushing.'],
      [`${F}blind-flange-for-pharmaceutical/`, 'Blind flanges for pharmaceutical plants', 'Reactor nozzles and solvent lines: 304L or 316L, gaskets and face finish.'],
      [`${F}blind-flange-for-marine/`, 'Blind flanges for marine piping', 'Seawater, ballast and fire main lines: grade by system, facing and metric drilling.'],
      [`${F}blind-flange-for-water-infrastructure/`, 'Blind flanges for water projects', 'Hydrotest closures, flat faces against cast iron, and mains above NPS 24.'],
      [`${F}duplex-blind-flange-manufacturer/`, 'Duplex and super duplex blind flanges', 'F51, F60, F53 and F55 compared, and the tests that prove a thick forging is sound.'],
      [`${F}nickel-blind-flange-manufacturer/`, 'Nickel alloy blind flanges', 'When Inconel 625, Hastelloy C276 or Monel 400 is justified, and how their ratings differ from carbon steel.'],
      [`${F}non-porous-lined-blind-flange/`, 'Non-porous and lined blind flanges', 'Solid alloy or a lined steel body for strong acids, and how to specify the body for lining.'],
      ['/blogs/forged-flange-vs-plate-flange/', 'Forged or plate blind flanges', 'ASME B16.5 lets a blind be cut from plate. What to write if you want a forging.'],
    ],
  },
  'weld-neck-flange': {
    heading: 'Weld neck flanges by industry and material',
    links: [
      [`${F}weld-neck-flange-for-oil-and-gas/`, 'Weld neck flanges for oil and gas', 'Smooth bores for pigging, hubs matched to line pipe, and hardness reports for sour service.'],
      [`${F}weld-neck-flange-for-petrochemical/`, 'Weld neck flanges for petrochemical plants', 'Grades by service, from cryogenic ethylene to hot furnace outlets, plus facing and bore.'],
      [`${F}weld-neck-flange-for-power-generation/`, 'Weld neck flanges for power plants', 'Steam and feedwater lines to ASME B31.1, with F11, F22 and F91 matched to the pipe.'],
      [`${F}weld-neck-flange-for-marine/`, 'Weld neck flanges for marine piping', 'Seawater, cargo, fuel oil and liquefied gas lines, and the grade each one needs.'],
      [`${F}subsea-offshore-flange-manufacturer/`, 'Flanges for offshore and subsea piping', 'Grades for firewater, seawater and produced water, and the extra tests offshore specifications add.'],
      [`${F}high-pressure-flange-manufacturer/`, 'High-pressure flanges, Class 900 to 2500', 'Ratings by material, RTJ facing, and the studs these joints need.'],
      [`${F}ss316-weld-neck-flange-manufacturer/`, 'SS 316 and 316L weld neck flanges', 'F316 and F316L ratings compared, thin-wall bores and weld purging.'],
      [`${F}alloy-weld-neck-flange-manufacturer/`, 'Alloy steel weld neck flanges', 'F11, F22 and F91 for hot service: heat treatment, welding and PMI.'],
    ],
  },
  'slip-on-flange': {
    heading: 'Slip-on flanges by industry and material',
    links: [
      [`${F}slip-on-flange-for-oil-and-gas/`, 'Slip-on flanges for oil and gas sites', 'Firewater, air, drain and tank farm lines, and where specifications rule slip-ons out.'],
      [`${F}slip-on-flange-for-power-generation/`, 'Slip-on flanges for power plants', 'Cooling water, demineralised water and fire systems, and when heat calls for Class 300.'],
      [`${F}slip-on-flange-for-water-infrastructure/`, 'Slip-on flanges for water projects', 'Flat faces against cast iron valves, PN drilling, and grades by water type.'],
      [`${F}carbon-slip-on-flange-manufacturer/`, 'Carbon steel A105 slip-on flanges', 'Ratings from 38 °C to 300 °C, and where not to use a slip-on.'],
      [`${F}ss304-slip-on-flange-manufacturer/`, 'SS 304 slip-on flanges', '304, 304L or 304H, dual certification, and sealing the crevice when welding.'],
      ['/blogs/forged-flange-vs-plate-flange/', 'Slip-on or plate flange?', 'How to tell a forged slip-on from a flat ring cut from plate, and where each is right.'],
    ],
  },
  'socket-weld-flange': {
    heading: 'Socket weld flanges by industry',
    links: [
      [`${F}socket-weld-flange-for-oil-and-gas/`, 'Socket weld flanges for oil and gas', 'Small-bore injection, sample and drain lines, vibration, and cold or sour service.'],
      [`${F}socket-weld-flange-for-chemical-processing/`, 'Socket weld flanges for chemical plants', 'Which fluids suit a socket weld and which need a butt weld, plus how to order the bore.'],
      [`${F}socket-weld-flange-for-power-generation/`, 'Socket weld flanges for power plants', 'Drain, vent and trap lines, the 1.6 mm expansion gap, and grades for Cr-Mo headers.'],
    ],
  },
  'threaded-flange': {
    heading: 'Threaded flanges by industry',
    links: [
      [`${F}threaded-flange-for-marine/`, 'Threaded flanges for marine piping', 'Fresh water, air and deck lines that can be repaired at sea without hot work.'],
      [`${F}threaded-flange-for-water-infrastructure/`, 'Threaded flanges for water lines', 'Galvanised pipe, NPT or BSP threads, and fire water connections.'],
      [`${F}threaded-flange-for-general-industrial/`, 'Threaded flanges for general industrial piping', 'Where hot work is restricted, the limits on threaded joints, and making a joint that seals.'],
    ],
  },
  'lap-joint-flange': {
    heading: 'Lap joint flanges by industry',
    links: [
      [`${F}lap-joint-flange-for-oil-and-gas/`, 'Lap joint flanges for oil and gas', 'Duplex stub ends with carbon steel backing flanges on produced water and injection lines.'],
      [`${F}lap-joint-flange-for-petrochemical/`, 'Lap joint flanges for petrochemical plants', 'Stub end and backing flange combinations by service, and when to use a weld neck instead.'],
      [`${F}lap-joint-flange-for-water-infrastructure/`, 'Lap joint flanges for water projects', 'Stainless or duplex stub ends on treated water, dosing, seawater and brine lines.'],
    ],
  },
};
