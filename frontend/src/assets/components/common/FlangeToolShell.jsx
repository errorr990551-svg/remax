import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ChevronRight } from 'lucide-react';
import PageGuide from './PageGuide.jsx';
import { useQuotePopup } from '../../context/QuotePopupContext.jsx';
import HeroQuote from './HeroQuote.jsx';

// Shared layout and inputs for the five flange tools (data in data/flangeTools.js).
export const TOOLS = [
  ['/tech-info/flange-dimension-finder/', 'Flange dimension finder', 'OD, thickness, bolt circle, holes and hub for any B16.5 or B16.47 flange.'],
  ['/tech-info/flange-pressure-temperature-rating/', 'Pressure-temperature rating checker', 'B16.5 working pressure of 30 flange grades at your temperature.'],
  ['/tech-info/flange-bolt-gasket-chart/', 'Bolt and gasket chart', 'Stud count, size and length, nuts, gasket type or RTJ ring and groove.'],
  ['/tech-info/flange-compatibility-checker/', 'Will it mate? flange checker', 'ASME B16.5 and B16.47 against EN 1092-1 and JIS B2220 drilling and facing.'],
  ['/tech-info/flange-material-selector/', 'Flange material selector', 'A105, F316L, duplex F51 or super duplex F53 from fluid, chlorides and temperature.'],
];

const RELATED = [
  ['/standards/asme-b16-5/', 'ASME B16.5 standard overview'],
  ['/standards/en-1092-1/', 'EN 1092-1 flanges'],
  ['/standards/din-2501/', 'DIN 2501 flange dimensions'],
  ['/standards/jis-b2220/', 'JIS B2220 flange dimensions'],
  ['/standards/bs-10-bs-4504/', 'BS 10 Table D and E sizes'],
  ['/tech-info/dimensions/', 'Class 150 and 300 dimension charts'],
  ['/products/flanges/weld-neck-flange/', 'Weld neck flanges'],
];

// 0.625 -> "5/8", 1.125 -> "1-1/8" (bolt sizes and stud lengths are in 1/16 in steps or coarser)
export const frac = (x) => {
  const w = Math.floor(x + 1e-9);
  let n = Math.round((x - w) * 16), d = 16;
  if (!n) return `${w}`;
  while (n % 2 === 0) { n /= 2; d /= 2; }
  return w ? `${w}-${n}/${d}` : `${n}/${d}`;
};
// [inch, mm] pair or inch-only number, shown in the chosen unit
export const dim = (v, unit) => {
  const [i, m] = Array.isArray(v) ? v : [v, Math.round(v * 254) / 10];
  return unit === 'mm' ? `${m} mm` : `${i.toFixed(2)} in`;
};

export const Card = ({ title, children }) => (
  <section className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200 mb-8">
    {title && <h2 className="text-2xl font-bold text-[#0F172A] mb-6">{title}</h2>}
    {children}
  </section>
);

const inputCls = 'mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-slate-900 font-normal focus:border-[#D71920] outline-none';

export const Pick = ({ label, value, onChange, options }) => (
  <label className="block text-sm font-semibold text-slate-700">
    {label}
    <select value={value} onChange={(e) => onChange(e.target.value)} className={inputCls}>
      {options.map((o) => {
        const [v, t] = Array.isArray(o) ? o : [o, o];
        return <option key={v} value={v}>{t}</option>;
      })}
    </select>
  </label>
);

export const Num = ({ label, value, onChange, ...rest }) => (
  <label className="block text-sm font-semibold text-slate-700">
    {label}
    <input type="number" inputMode="decimal" value={value} onChange={(e) => onChange(e.target.value)} className={inputCls} {...rest} />
  </label>
);

export const Result = ({ rows }) => (
  <dl className="grid sm:grid-cols-2 gap-x-10">
    {rows.filter(Boolean).map(([k, v]) => (
      <div key={k} className="flex justify-between gap-4 py-2 border-b border-slate-100">
        <dt className="text-slate-600">{k}</dt>
        <dd className="font-semibold text-slate-900 text-right">{v}</dd>
      </div>
    ))}
  </dl>
);

export const Notes = ({ items, tone = 'slate' }) => {
  const list = items.filter(Boolean);
  if (!list.length) return null;
  const cls = tone === 'warn' ? 'bg-amber-50 border-amber-200 text-amber-900' : 'bg-slate-50 border-slate-200 text-slate-700';
  return (
    <ul className={`mt-6 space-y-2 text-sm border rounded-xl p-4 ${cls}`}>
      {list.map((n) => <li key={n}>{n}</li>)}
    </ul>
  );
};

// Opens the sitewide quote popup with the spec typed into the requirements box.
export const QuoteCta = ({ product, message, label = 'Quote this flange' }) => {
  const openQuotePopup = useQuotePopup()?.openQuotePopup;
  return (
    <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-3">
      <button type="button" onClick={() => openQuotePopup?.(product, message)} className="bg-[#D71920] hover:bg-red-700 text-white font-bold py-3 px-6 rounded-lg shadow-md">
        {label}
      </button>
      <p className="text-sm text-slate-600">Opens the quote form with this spec filled in. You get a written quote within 30 minutes.</p>
    </div>
  );
};

export const ToolPage = ({ path, crumb, h1, intro, children }) => (
  <div className="min-h-screen bg-slate-50 pt-20 font-sans">
    <div className="bg-[#0F172A] text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-slate-300 mb-4">
          <Link to="/" aria-label="Home" className="hover:text-white"><Home size={14} aria-hidden="true" /></Link>
          <ChevronRight size={14} aria-hidden="true" />
          <span>Tech Info</span>
          <ChevronRight size={14} aria-hidden="true" />
          <span aria-current="page" className="text-white font-medium">{crumb}</span>
        </nav>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">{h1}</h1>
        <p className="mt-4 max-w-3xl text-lg text-slate-300 leading-relaxed">{intro}</p>
        <HeroQuote className="mt-6 hidden lg:flex" />
      </div>
    </div>

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {children}
      <PageGuide path={path} />
      <section className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold text-[#0F172A] mb-6">More flange tools</h2>
        <ul className="grid sm:grid-cols-2 gap-4">
          {TOOLS.filter(([to]) => to !== path).map(([to, name, note]) => (
            <li key={to}>
              <Link to={to} className="font-semibold text-[#B3141A] hover:underline">{name}</Link>
              <p className="text-sm text-slate-600">{note}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-slate-600">
          Reference pages:{' '}
          {RELATED.map(([to, name], i) => (
            <React.Fragment key={to}>{i > 0 && ' · '}<Link to={to} className="text-[#B3141A] hover:underline">{name}</Link></React.Fragment>
          ))}
        </p>
      </section>
    </div>
  </div>
);
