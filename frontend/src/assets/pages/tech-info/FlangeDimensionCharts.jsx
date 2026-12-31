import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ChevronRight } from 'lucide-react';
import PageGuide from '../../components/common/PageGuide.jsx';
import { PageSchema, faqSchema } from '../../components/common/usePageSchema.js';
import { pageGuides } from '../../data/pageGuides.js';
import { QuoteCta } from '../../components/common/FlangeToolShell.jsx';
import HeroQuote from '../../components/common/HeroQuote.jsx';
import { PIPE_SIZES, SCHEDULES, S_SCHEDULES, kgPerMetre, kgText } from '../../data/pipeSizes.js';

// ASME B16.5, inches. OD, bolt circle and drilling cross-checked in two published B16.5 tables; thickness from one.
// [NPS, OD, min. thickness, bolt circle, holes, hole dia]
const CLASS_150 = [
  ['1/2', '3.50', '0.38', '2.38', 4, '0.62'], ['3/4', '3.88', '0.44', '2.75', 4, '0.62'], ['1', '4.25', '0.50', '3.12', 4, '0.62'],
  ['1-1/4', '4.62', '0.56', '3.50', 4, '0.62'], ['1-1/2', '5.00', '0.62', '3.88', 4, '0.62'], ['2', '6.00', '0.69', '4.75', 4, '0.75'],
  ['2-1/2', '7.00', '0.81', '5.50', 4, '0.75'], ['3', '7.50', '0.88', '6.00', 4, '0.75'], ['3-1/2', '8.50', '0.88', '7.00', 8, '0.75'],
  ['4', '9.00', '0.88', '7.50', 8, '0.75'], ['5', '10.00', '0.88', '8.50', 8, '0.88'], ['6', '11.00', '0.94', '9.50', 8, '0.88'],
  ['8', '13.50', '1.06', '11.75', 8, '0.88'], ['10', '16.00', '1.12', '14.25', 12, '1.00'], ['12', '19.00', '1.19', '17.00', 12, '1.00'],
  ['14', '21.00', '1.31', '18.75', 12, '1.12'], ['16', '23.50', '1.38', '21.25', 16, '1.12'], ['18', '25.00', '1.50', '22.75', 16, '1.25'],
  ['20', '27.50', '1.62', '25.00', 20, '1.25'], ['24', '32.00', '1.81', '29.50', 20, '1.38'],
];
const CLASS_300 = [
  ['1/2', '3.75', '0.50', '2.62', 4, '0.62'], ['3/4', '4.62', '0.56', '3.25', 4, '0.75'], ['1', '4.88', '0.62', '3.50', 4, '0.75'],
  ['1-1/4', '5.25', '0.69', '3.88', 4, '0.75'], ['1-1/2', '6.12', '0.75', '4.50', 4, '0.88'], ['2', '6.50', '0.81', '5.00', 8, '0.75'],
  ['2-1/2', '7.50', '0.94', '5.88', 8, '0.88'], ['3', '8.25', '1.06', '6.62', 8, '0.88'], ['3-1/2', '9.00', '1.12', '7.25', 8, '0.88'],
  ['4', '10.00', '1.19', '7.88', 8, '0.88'], ['5', '11.00', '1.31', '9.25', 8, '0.88'], ['6', '12.50', '1.38', '10.62', 12, '0.88'],
  ['8', '15.00', '1.56', '13.00', 12, '1.00'], ['10', '17.50', '1.81', '15.25', 16, '1.12'], ['12', '20.50', '1.94', '17.75', 16, '1.25'],
  ['14', '23.00', '2.06', '20.25', 20, '1.25'], ['16', '25.50', '2.19', '22.50', 20, '1.38'], ['18', '28.00', '2.31', '24.75', 24, '1.38'],
  ['20', '30.50', '2.44', '27.00', 24, '1.38'], ['24', '36.00', '2.69', '32.00', 24, '1.62'],
];
const HEAD = ['Nominal size (NPS)', 'Flange OD (in)', 'Min. thickness (in)', 'Bolt circle (in)', 'No. of bolt holes', 'Bolt hole dia. (in)'];

// Same flanges in mm: OD and thickness are the B16.5 metric values (data/flangeTools.js); bolt circle converted from the exact inch value, half up to 0.1 mm.
// [NPS, DN, OD, min. thickness, bolt circle, bolts]
const MM_150 = [
  ['1/2', '15', '90', '9.6', '60.3', '4 × 1/2 in'], ['3/4', '20', '100', '11.2', '69.9', '4 × 1/2 in'], ['1', '25', '110', '12.7', '79.4', '4 × 1/2 in'],
  ['1-1/4', '32', '115', '14.3', '88.9', '4 × 1/2 in'], ['1-1/2', '40', '125', '15.9', '98.4', '4 × 1/2 in'], ['2', '50', '150', '17.5', '120.7', '4 × 5/8 in'],
  ['2-1/2', '65', '180', '20.7', '139.7', '4 × 5/8 in'], ['3', '80', '190', '22.3', '152.4', '4 × 5/8 in'], ['3-1/2', '90', '215', '22.3', '177.8', '8 × 5/8 in'],
  ['4', '100', '230', '22.3', '190.5', '8 × 5/8 in'], ['5', '125', '255', '22.3', '215.9', '8 × 3/4 in'], ['6', '150', '280', '23.9', '241.3', '8 × 3/4 in'],
  ['8', '200', '345', '27.0', '298.5', '8 × 3/4 in'], ['10', '250', '405', '28.6', '362.0', '12 × 7/8 in'], ['12', '300', '485', '30.2', '431.8', '12 × 7/8 in'],
  ['14', '350', '535', '33.4', '476.3', '12 × 1 in'], ['16', '400', '595', '35.0', '539.8', '16 × 1 in'], ['18', '450', '635', '38.1', '577.9', '16 × 1-1/8 in'],
  ['20', '500', '700', '41.3', '635.0', '20 × 1-1/8 in'], ['24', '600', '815', '46.1', '749.3', '20 × 1-1/4 in'],
];
const MM_300 = [
  ['1/2', '15', '95', '12.7', '66.7', '4 × 1/2 in'], ['3/4', '20', '115', '14.3', '82.6', '4 × 5/8 in'], ['1', '25', '125', '15.9', '88.9', '4 × 5/8 in'],
  ['1-1/4', '32', '135', '17.5', '98.4', '4 × 5/8 in'], ['1-1/2', '40', '155', '19.1', '114.3', '4 × 3/4 in'], ['2', '50', '165', '20.7', '127.0', '8 × 5/8 in'],
  ['2-1/2', '65', '190', '23.9', '149.2', '8 × 3/4 in'], ['3', '80', '210', '27.0', '168.3', '8 × 3/4 in'], ['3-1/2', '90', '230', '28.6', '184.2', '8 × 3/4 in'],
  ['4', '100', '255', '30.2', '200.0', '8 × 3/4 in'], ['5', '125', '280', '33.4', '235.0', '8 × 3/4 in'], ['6', '150', '320', '35.0', '269.9', '12 × 3/4 in'],
  ['8', '200', '380', '39.7', '330.2', '12 × 7/8 in'], ['10', '250', '445', '46.1', '387.4', '16 × 1 in'], ['12', '300', '520', '49.3', '450.9', '16 × 1-1/8 in'],
  ['14', '350', '585', '52.4', '514.4', '20 × 1-1/8 in'], ['16', '400', '650', '55.6', '571.5', '20 × 1-1/4 in'], ['18', '450', '710', '58.8', '628.7', '24 × 1-1/4 in'],
  ['20', '500', '775', '62.0', '685.8', '24 × 1-1/4 in'], ['24', '600', '915', '68.3', '812.8', '24 × 1-1/2 in'],
];
const HEAD_MM = ['Nominal size (NPS)', 'DN', 'Flange OD (mm)', 'Min. thickness (mm)', 'Bolt circle / PCD (mm)', 'Bolts (number × size)'];

// Pipe: walls and weights by schedule (data/pipeSizes.js)
const DASH = '–';
const named = (s) => (/^\d/.test(s) ? `Sch ${s}` : s);
const PIPE_HEAD = ['NPS (in)', 'DN', 'OD (mm)'];
const PIPE_WALLS = PIPE_SIZES.map(([nps, dn, od, walls]) => [nps, dn, od.toFixed(1), ...walls.map((t) => (t ? t.toFixed(2) : DASH))]);
const PIPE_KG = PIPE_SIZES.map(([nps, dn, od, walls]) => [nps, dn, od.toFixed(1), ...walls.map((t) => (t ? kgText(kgPerMetre(od, t)) : DASH))]);
const STAINLESS = PIPE_SIZES.filter(([, , , , walls]) => walls.some(Boolean))
  .map(([nps, dn, od, , walls]) => [nps, dn, od.toFixed(1), ...walls.map((t) => (t ? `${t.toFixed(2)} / ${kgText(kgPerMetre(od, t))}` : DASH))]);

const JUMP = [
  ['#flange-sizes', 'Flange sizes, Class 150 and 300'],
  ['#pipe-sizes', 'Pipe wall thickness by schedule'],
  ['#pipe-weights', 'Pipe weight per metre'],
  ['#stainless-pipe', 'Stainless pipe, 5S to 80S'],
];

const LINKS = [
  ['/tech-info/flange-dimension-finder/', 'Flange dimension finder', 'Every flange type and class to NPS 24, plus B16.47 Series A and B.'],
  ['/tech-info/flange-bolt-gasket-chart/', 'Flange bolt and gasket chart', 'Stud size, length and ring-joint ring for each size and class.'],
  ['/tech-info/flange-pressure-temperature-rating/', 'Pressure-temperature rating checker', 'Working pressure in bar for each B16.5 class, material group and temperature.'],
  ['/tech-info/flange-compatibility-checker/', 'Flange compatibility checker', 'ASME B16.5 and B16.47 against EN 1092-1 and JIS B2220 drilling.'],
  ['/standards/asme-b16-5/', 'ASME B16.5 standard overview', 'Scope, pressure classes, facings and materials.'],
  ['/standards/asme-b16-47/', 'ASME B16.47 large-diameter flanges', 'NPS 26 and above, Series A and Series B.'],
  ['/products/flanges/weld-neck-flange/', 'Weld neck flange', 'Hub and bore details for butt-welded joints.'],
  ['/products/flanges/slip-on-flange/', 'Slip-on flange', 'Uses, ends and ordering notes for slip-on flanges.'],
  ['/products/flanges/blind-flange/', 'Blind flange', 'Closures for pipe ends and nozzles.'],
  ['/products/buttweld-fittings/', 'Butt weld fittings', 'Elbows, tees and reducers ordered by the same size and schedule.'],
  ['/tech-info/weight-chart/', 'Weight chart', 'Approximate weights for estimating freight and handling.'],
];

const Table = ({ id, title, rows, head = HEAD }) => (
  <section id={id} className="scroll-mt-28 bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden mb-10">
    <h2 className="px-6 py-4 bg-[#0F172A] text-lg font-bold text-white">{title}</h2>
    <p className="px-4 pt-3 text-sm text-slate-600 sm:hidden">Swipe sideways to see every column.</p>
    <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={title}>
      <table className="w-full text-sm text-center whitespace-nowrap">
        <thead className="bg-slate-100 text-[#0F172A]">
          <tr>{head.map((h) => <th key={h} scope="col" className="px-3 py-2 border border-slate-300">{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]} className="odd:bg-white even:bg-slate-50">
              {r.map((c, i) => i === 0
                ? <th key={i} scope="row" className="px-3 py-2 border border-slate-200 font-bold">{c}</th>
                : <td key={i} className="px-3 py-2 border border-slate-200">{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </section>
);

const FlangeDimensionCharts = () => (
  <div className="min-h-screen bg-slate-50 pt-20 font-sans">
    <div className="bg-[#0F172A] text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-slate-300 mb-4">
          <Link to="/" aria-label="Home" className="hover:text-white"><Home size={14} aria-hidden="true" /></Link>
          <ChevronRight size={14} aria-hidden="true" />
          <span>Tech Info</span>
          <ChevronRight size={14} aria-hidden="true" />
          <span aria-current="page" className="text-white font-medium">Flange and Pipe Dimensions</span>
        </nav>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">Flange and Pipe Dimension Charts in mm</h1>
        <p className="mt-3 max-w-3xl text-slate-300">Flange sizes to ASME B16.5, and pipe outside diameter, wall thickness and weight per metre to ASME B36.10M and B36.19M.</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {JUMP.map(([to, label]) => (
            <li key={to}><a href={to} className="inline-block rounded-full border border-slate-500 px-4 py-2 text-sm text-white hover:border-white">{label}</a></li>
          ))}
        </ul>
        <HeroQuote className="mt-6 hidden lg:flex" />
      </div>
    </div>

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <section className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 mb-10 space-y-4 text-slate-700 leading-relaxed">
        <h2 className="text-2xl font-bold text-[#0F172A]">How to Read These Flange Dimension Tables</h2>
        <p>ASME B16.5 sets the dimensions of pipe flanges from NPS 1/2 to NPS 24 in pressure classes 150, 300, 400, 600, 900, 1500 and 2500. The tables below give the Class 150 and Class 300 figures buyers ask for most: flange outside diameter, minimum flange thickness, bolt circle diameter and the number and size of bolt holes. The first two tables are in millimetres: outside diameter and thickness are the metric values of B16.5, the bolt circle (PCD) is converted from inches and rounded to 0.1 mm, and bolt sizes are given in inches. The two after them give the same flanges in inches. Pipe sizes, schedules and weights follow further down.</p>
        <p>For a given size and class, the outside diameter, bolt circle and drilling are the same for weld neck, slip-on, socket weld, threaded, lap joint and blind flanges, so any two of them bolt together. Hub dimensions vary by flange type. The minimum thickness is the same for every type except Class 150 and 300 lap joint flanges, which are thicker, and it does not include the raised face. Each bolt hole is 1/8 inch larger than the bolt it takes, so a 0.62 in hole takes a 1/2 in bolt.</p>
        <p>Flanges above NPS 24 are covered by ASME B16.47, whose Series A and Series B drillings differ from each other. Use these tables to check fit-up and to prepare an enquiry. For design and inspection, work from the current edition of the standard.</p>
      </section>

      <Table id="flange-sizes" title="ASME B16.5 Class 150 Flange Dimensions (mm)" rows={MM_150} head={HEAD_MM} />
      <Table title="ASME B16.5 Class 300 Flange Dimensions (mm)" rows={MM_300} head={HEAD_MM} />
      <Table title="ASME B16.5 Class 150 Flange Dimensions (inches)" rows={CLASS_150} />
      <Table title="ASME B16.5 Class 300 Flange Dimensions (inches)" rows={CLASS_300} />
      <QuoteCta product="ASME B16.5 flanges" message="From the flange dimension chart. Sizes, class, type, facing, grade and quantity: " label="Quote flanges to these dimensions" />
      <PageGuide path="/tech-info/dimensions/" withFaqSchema={false} />

      <section className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 mb-10 space-y-4 text-slate-700 leading-relaxed">
        <h2 className="text-2xl font-bold text-[#0F172A]">Pipe Sizes: Outside Diameter, Wall Thickness and Weight</h2>
        <p>The first two tables cover carbon and alloy steel pipe to ASME B36.10M, from NPS 1/8 to NPS 36: wall thickness in mm, then weight in kg per metre. The third covers stainless pipe to ASME B36.19M. Find the size on the left, then read across to the schedule. A dash means the standard has no such wall for that size.</p>
        <p>Weights are for plain-end steel pipe at 7.85 g/cm³, worked out from the outside diameter and the nominal wall. Austenitic stainless such as 304L and 316L is about 2% heavier.</p>
      </section>
      <Table id="pipe-sizes" title="Pipe Wall Thickness by Schedule in mm (ASME B36.10M)" rows={PIPE_WALLS} head={[...PIPE_HEAD, ...SCHEDULES.map(named)]} />
      <Table id="pipe-weights" title="Pipe Weight by Schedule in kg per Metre (ASME B36.10M)" rows={PIPE_KG} head={[...PIPE_HEAD, ...SCHEDULES.map(named)]} />
      <Table id="stainless-pipe" title="Stainless Pipe: Wall in mm / Weight in kg per Metre (ASME B36.19M)" rows={STAINLESS} head={[...PIPE_HEAD, ...S_SCHEDULES.map(named)]} />
      <PageGuide path="/tech-info/dimensions/#pipes" withFaqSchema={false} />
      <PageSchema schemas={[faqSchema([...pageGuides['/tech-info/dimensions/'].faqs, ...pageGuides['/tech-info/dimensions/#pipes'].faqs])]} />

      <section className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold text-[#0F172A] mb-6">More Dimension Charts and Flange Pages</h2>
        <ul className="grid sm:grid-cols-2 gap-4">
          {LINKS.map(([to, name, note]) => (
            <li key={to}>
              <Link to={to} className="font-semibold text-[#B3141A] hover:underline">{name}</Link>
              <p className="text-sm text-slate-600">{note}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  </div>
);

export default FlangeDimensionCharts;
