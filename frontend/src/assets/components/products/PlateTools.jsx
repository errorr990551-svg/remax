import React, { useState } from 'react';
import { Pick, Num, Result } from '../common/FlangeToolShell.jsx';
import { QuoteButton } from '../common/BuyerGuide.jsx';
import { plateKg, boxFor, platesPerBox, BOX, FIT } from '../../data/plateWeight.js';

// Plate calculators for the price page and the UAE page. The buyer types their own figures; the pages
// show no prices and no currency (see CLAUDE.md, "No fake prices").

const IN = 25.4;
const LB = 2.20462;
const n0 = (x) => Math.round(x).toLocaleString('en-US');
const n1 = (x) => x.toLocaleString('en-US', { maximumFractionDigits: 1 });
const panel = 'rounded-xl border border-slate-300 bg-slate-50 p-5 sm:p-7';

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
    <div data-screen-only className={panel}>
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
    <div data-screen-only className={panel}>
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

export const PlateContainer = () => {
  const [v, setV] = useState({ grade: 'Hardox 450', t: '10', w: '2000', l: '5800', q: '30', port: 'Jebel Ali' });
  const set = (k) => (x) => setV((o) => ({ ...o, [k]: x }));
  const [t, w, l, q] = [v.t, v.w, v.l, v.q].map(Number);
  const ok = t > 0 && w > 0 && l > 0 && q >= 1;
  const each = plateKg(t, w, l);
  const box = boxFor(w, l);
  const per = BOX[box] ? platesPerBox(each, box) : 0;
  const ships = box === 'wide' ? `Too wide for a container door. Cut it to ${n0(FIT.width)} mm or ask for a flat rack.`
    : box === 'long' ? `Too long. Cut it to ${n0(FIT[40])} mm or ask for a flat rack.`
      : per < 1 ? 'One plate is heavier than a container may carry. Ask for a flat rack.'
        : `${Math.ceil(q / per)} × ${box} ft container`;
  const size = `${v.t} × ${v.w} × ${v.l} mm`;

  return (
    <div data-screen-only className={panel}>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Pick label="Grade" value={v.grade} onChange={set('grade')} options={['Hardox 400', 'Hardox 450', 'Hardox 500', 'Hardox 600']} />
        <Num label="Thickness (mm)" value={v.t} onChange={set('t')} min="0" step="any" />
        <Num label="Width (mm)" value={v.w} onChange={set('w')} min="0" step="any" />
        <Num label="Length (mm)" value={v.l} onChange={set('l')} min="0" step="any" />
        <Num label="Number of plates" value={v.q} onChange={set('q')} min="1" step="1" />
        <Pick label="UAE port" value={v.port} onChange={set('port')} options={['Jebel Ali', 'Khalifa Port', 'Khor Fakkan', 'Fujairah', 'Not sure yet']} />
      </div>
      <div className="mt-6 rounded-lg bg-white p-5" aria-live="polite">
        {ok ? (
          <>
            <p className="text-lg font-bold text-[#0F172A]">{ships}</p>
            <Result rows={[
              ['Weight of one plate', `${n1(each)} kg`],
              ['Weight of the order', `${n1(each * q)} kg`],
              per > 0 && [`Plates one ${box} ft container can carry`, n0(per)],
              per > 0 && ['Weight limit used, with packing', `${Math.round(((each * q) / Math.ceil(q / per) + FIT.packing) / BOX[box].kg * 100)}%`],
            ]} />
            {per > 0 && q / per < 0.35 && <p className="mt-4 text-sm text-slate-700">This is a small load for a full container. Ask for a shared-container price as well, and compare it with buying locally.</p>}
          </>
        ) : <p>Enter a thickness, width, length and quantity above zero.</p>}
      </div>
      {ok && (
        <div className="mt-5">
          <QuoteButton product={`${v.grade} plate for the UAE`} message={`${v.grade} plate, ${size}, ${v.q} pcs (about ${n0(each * q)} kg).\nShipping: ${ships}\nUAE port: ${v.port}\nTerms: FOB / CFR / CIF\nCutting: none / to drawing\nReceiving company: mainland / free zone`} label="Get an export quote for this" />
        </div>
      )}
      <p className="mt-4 text-sm text-slate-600">For plates that lie flat. It uses Hapag-Lloyd&rsquo;s payload limits and leaves {n0(FIT.packing)} kg for wood and lashings. The shipping line, the port or a road limit may be lower, so the loading plan on your order decides.</p>
    </div>
  );
};
