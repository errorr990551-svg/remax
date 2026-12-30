import React, { useState } from 'react';
import { Pick, Num, Result } from '../common/FlangeToolShell.jsx';
import { QuoteButton } from '../common/BuyerGuide.jsx';
import { plateKg } from '../../data/plateWeight.js';

// Plate calculators for the price page. The buyer types their own figures; the page shows no prices
// and no currency (see CLAUDE.md, "No fake prices").

const IN = 25.4;
const LB = 2.20462;
const n0 = (x) => Math.round(x).toLocaleString('en-US');
const n1 = (x) => x.toLocaleString('en-US', { maximumFractionDigits: 1 });
const box = 'rounded-xl border border-slate-300 bg-slate-50 p-5 sm:p-7';

export const PlateWeight = () => {
  const [unit, setUnit] = useState('mm');
  const [v, setV] = useState({ grade: 'Hardox 450', t: '10', w: '2000', l: '6000', q: '1', rate: '' });
  const set = (k) => (x) => setV((o) => ({ ...o, [k]: x }));
  const change = (u) => {
    // Four decimals in inches and two in mm, so that switching back and forth doesn't change the weight
    const conv = (x) => (x === '' ? '' : `${Number((u === 'in' ? Number(x) / IN : Number(x) * IN).toFixed(u === 'in' ? 4 : 2))}`);
    setUnit(u);
    setV((o) => ({ ...o, t: conv(o.t), w: conv(o.w), l: conv(o.l) }));
  };
  const k = unit === 'in' ? IN : 1;
  const [t, w, l, q, rate] = [v.t, v.w, v.l, v.q, v.rate].map(Number);
  const ok = t > 0 && w > 0 && l > 0 && q >= 1;
  const each = plateKg(t * k, w * k, l * k);
  const size = `${v.t} × ${v.w} × ${v.l} ${unit}`;

  return (
    <div data-screen-only className={box}>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Pick label="Grade" value={v.grade} onChange={set('grade')} options={['Hardox 400', 'Hardox 450', 'Hardox 500', 'Hardox 500 Tuf', 'Any mill, 400 grade', 'Any mill, 450 grade', 'Any mill, 500 grade']} />
        <Pick label="Units" value={unit} onChange={change} options={[['mm', 'Millimetres'], ['in', 'Inches']]} />
        <Num label={`Thickness (${unit})`} value={v.t} onChange={set('t')} min="0" step="any" />
        <Num label={`Width (${unit})`} value={v.w} onChange={set('w')} min="0" step="any" />
        <Num label={`Length (${unit})`} value={v.l} onChange={set('l')} min="0" step="any" />
        <Num label="Number of plates" value={v.q} onChange={set('q')} min="1" step="1" />
        <Num label="Rate per kg from your quote (optional)" value={v.rate} onChange={set('rate')} min="0" step="any" />
      </div>
      <div className="mt-6 rounded-lg bg-white p-5" aria-live="polite">
        {ok ? (
          <Result rows={[
            ['Weight of one plate', `${n1(each)} kg (${n0(each * LB)}\u00a0lb)`],
            ['Weight of the order', `${n1(each * q)} kg (${n0(each * q * LB)}\u00a0lb)`],
            ['Weight per m²', `${n1(7.85 * t * k)} kg`],
            rate > 0 && ['Plate only, at your rate', `${n0(each * q * rate)} in your currency`],
          ]} />
        ) : <p>Enter a thickness, width, length and quantity above zero.</p>}
      </div>
      {ok && (
        <div className="mt-5">
          <QuoteButton product={`${v.grade} plate`} message={`${v.grade} plate, ${size}, ${v.q} pcs (about ${n0(each * q)} kg).\nBrand: this brand only / any mill in the same hardness range\nCutting: none / to drawing\nDelivery place: `} label="Get a price for this plate" />
        </div>
      )}
    </div>
  );
};

const FIELDS = [
  ['plate', 'Plate, delivered'],
  ['fit', 'Cutting, welding and fitting'],
  ['stop', 'Cost of the machine standing still'],
  ['life', 'How long it lasts (months)'],
];

export const OfferCompare = () => {
  const [a, setA] = useState({ plate: '100', fit: '50', stop: '50', life: '12' });
  const [b, setB] = useState({ plate: '140', fit: '50', stop: '50', life: '20' });
  const cost = (o) => Number(o.plate) + Number(o.fit) + Number(o.stop);
  const ca = cost(a), cb = cost(b), la = Number(a.life), lb = Number(b.life);
  const ok = [...Object.values(a), ...Object.values(b)].every((x) => x !== '' && Number(x) >= 0) && ca > 0 && cb > 0 && la > 0 && lb > 0;
  const pa = ca / la, pb = cb / lb;
  const diff = Math.round((1 - Math.min(pa, pb) / Math.max(pa, pb)) * 100);
  const verdict = diff < 1 ? 'Both offers cost about the same per month.'
    : `${pa < pb ? 'Offer A' : 'Offer B'} costs ${diff}% less for each month it runs.`;

  return (
    <div data-screen-only className={box}>
      <div className="grid gap-6 md:grid-cols-2">
        {[['Offer A', a, setA], ['Offer B', b, setB]].map(([name, o, setO]) => (
          <fieldset key={name} className="rounded-lg border border-slate-300 bg-white p-5">
            <legend className="px-2 text-lg font-bold text-[#0F172A]">{name}</legend>
            <div className="space-y-4">
              {FIELDS.map(([key, label]) => <Num key={key} label={label} value={o[key]} onChange={(x) => setO((s) => ({ ...s, [key]: x }))} min="0" step="any" />)}
            </div>
          </fieldset>
        ))}
      </div>
      <div className="mt-6 rounded-lg bg-white p-5" aria-live="polite">
        {ok ? (
          <>
            <p className="text-lg font-bold text-[#0F172A]">{verdict}</p>
            <Result rows={[
              ['Offer A, cost per month', n1(pa)],
              ['Offer B, cost per month', n1(pb)],
              ['Offer B has to last at least', `${n1(cb / pa)} months to match A`],
            ]} />
          </>
        ) : <p>Fill in every box with a number above zero. Use 0 for a cost you don&rsquo;t have.</p>}
      </div>
      <p className="mt-4 text-sm text-slate-600">The numbers shown are only an example. Type your own, in any currency. To compare by tonnes moved instead of months, put tonnes in the last box of both offers.</p>
    </div>
  );
};
