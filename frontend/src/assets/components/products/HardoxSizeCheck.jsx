import React, { useState } from 'react';
import { Pick, Num, Result, Notes } from '../common/FlangeToolShell.jsx';
import { QuoteButton } from '../common/BuyerGuide.jsx';
import { plateKg } from '../../data/plateWeight.js';
import { GRADES, checkSize } from '../../data/hardoxSizes.js';

// Checks a size against SSAB's published limits and passes it to the quote form.
// It says what the mill makes, never what is in stock (CLAUDE.md, "No fake prices").

const FORM = { plate: 'plate', sheet: 'sheet', cold: 'cold-rolled sheet' };
const n0 = (x) => Math.round(x).toLocaleString('en-US');
const n1 = (x) => Number(x.toFixed(1)).toLocaleString('en-US');
const cap = (s) => s[0].toUpperCase() + s.slice(1);
const list = (a, word) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} ${word} ${a[a.length - 1]}`);
const largest = (f) => {
  if (f.usual) return `usually ${n0(f.usual[0])} × ${n0(f.usual[1])}\u00a0mm`;
  return f.l ? `${n0(f.w)} × ${n0(f.l)}\u00a0mm` : `${n0(f.w)}\u00a0mm wide`;
};

const HardoxSizeCheck = () => {
  const [v, setV] = useState({ grade: '450', t: '10', w: '2000', l: '6000', q: '1' });
  const set = (k) => (x) => setV((o) => ({ ...o, [k]: x }));
  const [t, w, l, q] = [v.t, v.w, v.l, v.q].map(Number);
  const ok = t > 0 && w > 0 && l > 0 && q >= 1;
  const name = `Hardox ${v.grade}`;
  const c = ok ? checkSize(v.grade, t, w, l) : null;
  const made = ok && c.forms.length > 0;
  const good = made && c.fits.length > 0;
  const cut = Math.max(w, l) < 2000; // SSAB's shortest plate is 2,000 mm
  const kg = ok ? plateKg(t, w, l) : 0;
  const each = (pick) => c.forms.map((f) => (c.forms.length > 1 ? `${cap(FORM[f.form])}: ${pick(f)}` : cap(pick(f)))).join('. ');
  const others = ok && c.others.length ? ` This size is within the limits for Hardox ${list(c.others, 'and')}.` : '';

  const verdict = () => {
    if (!made) return `SSAB does not make ${name} in ${t}\u00a0mm. This grade runs from ${c.range[0]} to ${c.range[1]}\u00a0mm.${others}`;
    if (good && cut) return `Yes, this piece can be cut from ${name} ${list(c.fits.map((f) => FORM[f]), 'or')}.`;
    if (good) return `Yes, this size is within SSAB’s limits for ${name} ${list(c.fits.map((f) => FORM[f]), 'or')}.`;
    return `${name} is made in ${t}\u00a0mm, but this piece is larger than the sizes SSAB lists.${others}`;
  };

  return (
    <div className="rounded-xl border border-slate-300 bg-slate-50 p-5 sm:p-7">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <Pick label="Grade" value={v.grade} onChange={set('grade')} options={GRADES.map((g) => [g, `Hardox ${g}`])} />
        <Num label="Thickness (mm)" value={v.t} onChange={set('t')} min="0" step="any" />
        <Num label="Width (mm)" value={v.w} onChange={set('w')} min="0" step="any" />
        <Num label="Length (mm)" value={v.l} onChange={set('l')} min="0" step="any" />
        <Num label="Quantity" value={v.q} onChange={set('q')} min="1" step="1" />
      </div>
      <div className="mt-6 rounded-lg bg-white p-5" aria-live="polite">
        <p className="text-lg font-bold text-[#0F172A]">{ok ? verdict() : 'Enter a thickness, width, length and quantity above zero.'}</p>
        {made && (
          <div className="mt-4">
            <Result rows={[
              ['Largest size', each(largest)],
              ['Hardness', `${c.hbw} HBW`],
              c.real && ['Real plate thickness', `${n1(c.real[0])} to ${n1(c.real[1])}\u00a0mm`],
              ['Out of flat over 1\u00a0m, at most', each((f) => `${f.flat}\u00a0mm`)],
              ['Preheat before welding', c.preheat === 0 ? 'None in normal conditions' : c.preheat ? `${c.preheat}°C` : 'Not in SSAB’s table, so ask first'],
              [q > 1 ? 'Weight of one piece' : 'Weight', `${n1(kg)}\u00a0kg`],
              q > 1 && ['Weight of the order', `${n1(kg * q)}\u00a0kg`],
            ]} />
            <Notes items={[
              c.fits.includes('plate') && c.fits.includes('sheet') && 'You can ask for sheet or plate in this thickness. The sheet is flatter.',
              good && Math.min(w, l) > 2600 && 'This is wider than 2.6\u00a0m, the limit for a vehicle in India. It needs a special permit on the road, or it can be cut first.',
              v.grade === '450' && t > 80 && 'Over 80\u00a0mm thick, SSAB prefers to make Hardox 450 in a width of 1,650\u00a0mm.',
              t < 2.5 && 'Under 2.5\u00a0mm SSAB guarantees the tensile strength, not the hardness.',
              c.ask && `We supply Hardox 400, 450, 500 and 600. The quote will say if we can supply ${v.grade}.`,
              'This shows what SSAB makes, not what is ready to send. The mill may still say no to a very wide or long plate, because the limit changes with the thickness.',
            ]} />
          </div>
        )}
      </div>
      {ok && (
        <div className="mt-5">
          <QuoteButton
            product={`${name}, size check`}
            message={`${name}, ${t} mm × ${w} mm × ${l} mm: ${q} pcs (about ${n0(kg * q)} kg)\n${good ? 'Full plates or cut to drawing: ' : 'This size may not be made. Please offer the nearest size or grade.'}\nUsed for: \nDelivery place: \nNeeded by: `}
            label={good ? 'Get a quote for this size' : 'Ask for the nearest size'}
          />
        </div>
      )}
    </div>
  );
};

export default HardoxSizeCheck;
