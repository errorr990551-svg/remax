import React, { useState } from 'react';
import { Plus, Trash2, Copy, Check } from 'lucide-react';
import { Pick, Num } from '../../common/FlangeToolShell.jsx';
import { useQuotePopup } from '../../../context/QuotePopupContext.jsx';
import { NPS, CLASSES, B16 } from '../../../data/flangeTools.js';
import { flangeWeight, kgText } from '../../../data/flangeWeight.js';

const TYPES = { W: 'Weld neck', S: 'Slip on', B: 'Blind', K: 'Socket weld', T: 'Threaded', L: 'Lap joint' };
const FACES = { RF: 'Raised face (RF)', FF: 'Flat face (FF)', RTJ: 'Ring joint (RTJ)' };
// [grade, density in kg/litre]
const GRADES = [
  ['ASTM A105', 7.85], ['ASTM A105N', 7.85], ['ASTM A350 LF2', 7.85],
  ['ASTM A182 F304L', 8.0], ['ASTM A182 F316L', 8.0], ['ASTM A182 F321', 8.0], ['ASTM A182 F347', 8.0],
  ['ASTM A182 F11', 7.85], ['ASTM A182 F22', 7.85], ['ASTM A182 F91', 7.85],
  ['ASTM A182 F51 (duplex)', 7.8], ['ASTM A182 F53 (super duplex)', 7.8],
  ['Inconel 625', 8.44], ['Monel 400', 8.8], ['Hastelloy C276', 8.89],
  ['Other grade', 7.85],
];
const STORE = 'remax-flange-list';
const CONTAINER_KG = 25000; // safe cargo weight for a 20 ft container (carriers quote 25 to 28 t)

// Keep the list if the buyer opens another page and comes back
const savedRows = () => {
  try {
    const saved = JSON.parse(sessionStorage.getItem(STORE));
    return Array.isArray(saved) ? saved.filter((r) => r?.kg > 0 && r.qty > 0) : [];
  } catch { return []; } // storage blocked
};
const lineText = (r) => [
  TYPES[r.type], `NPS ${r.nps}`, `Class ${r.cls}`, r.face, r.sch && (r.sch === '?' ? 'schedule to be confirmed' : `Sch ${r.sch}`), r.grade,
].filter(Boolean).join(', ');

const FlangeListBuilder = () => {
  const openQuotePopup = useQuotePopup()?.openQuotePopup;
  const [form, setForm] = useState({ type: 'W', nps: '4', cls: '150', face: 'RF', sch: '40', grade: 'ASTM A105', qty: '50' });
  const [rows, setRows] = useState(savedRows);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const set = (k) => (v) => setForm((f) => ({ ...f, [k]: v }));

  const save = (next) => {
    setRows(next);
    try { sessionStorage.setItem(STORE, JSON.stringify(next)); } catch { /* storage blocked */ }
  };

  // Only offer sizes, classes and faces that ASME B16.5 lists for the chosen type
  const { type } = form;
  const classes = CLASSES.map(String).filter((c) => NPS.some((n) => B16[c][n]?.ty.includes(type)));
  const cls = classes.includes(form.cls) ? form.cls : classes[0];
  const sizes = NPS.filter((n) => B16[cls][n]?.ty.includes(type));
  const nps = sizes.includes(form.nps) ? form.nps : sizes.find((n) => NPS.indexOf(n) >= NPS.indexOf(form.nps)) || sizes[sizes.length - 1];
  const faces = type === 'L' ? ['FF'] : ['RF', 'FF', ...(B16[cls][nps].ring ? ['RTJ'] : [])];
  const face = faces.includes(form.face) ? form.face : faces[0];
  const needsBore = type === 'W' || type === 'K';

  const add = () => {
    const qty = Math.floor(Number(form.qty));
    if (!(qty >= 1)) { setError('Enter a quantity of 1 or more.'); return; }
    setError('');
    const sch = needsBore ? form.sch : '';
    const density = GRADES.find(([g]) => g === form.grade)[1];
    const kg = flangeWeight({ type, cls, nps, sch: sch === '?' ? '40' : sch || '40', face: face === 'FF' ? 'FF' : 'RF', density });
    const row = { type, nps, cls, face, sch, grade: form.grade, qty, kg };
    const same = rows.findIndex((r) => lineText(r) === lineText(row));
    save(same < 0 ? [...rows, row] : rows.map((r, i) => (i === same ? { ...r, qty: r.qty + qty } : r)));
  };

  const pieces = rows.reduce((t, r) => t + r.qty, 0);
  const total = rows.reduce((t, r) => t + r.qty * r.kg, 0);
  const share = total / CONTAINER_KG;
  const load = share < 0.01 ? 'less than 1% of the weight a 20 ft container can carry'
    : share <= 1 ? `about ${Math.round(share * 100)}% of the weight a 20 ft container can carry`
      : `the weight of about ${share.toFixed(1)} full 20 ft containers`;

  const text = [
    'Bulk flange enquiry, ASME B16.5',
    ...rows.map((r, i) => `${i + 1}. ${lineText(r)}: ${r.qty} pcs`),
    `Total: ${pieces} pcs, about ${kgText(total)} kg`,
    'Certificate: EN 10204 3.1',
    'Third-party inspection: yes / no',
    'Delivery place:',
    'Needed by:',
  ].join('\n');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { /* clipboard blocked */ }
  };

  return (
    <div data-screen-only className="rounded-xl border border-slate-300 bg-slate-50 p-5 sm:p-7">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Pick label="Flange type" value={type} onChange={set('type')} options={Object.entries(TYPES)} />
        <Pick label="Pipe size" value={nps} onChange={set('nps')} options={sizes.map((n) => [n, `NPS ${n}`])} />
        <Pick label="Pressure class" value={cls} onChange={set('cls')} options={classes.map((c) => [c, `Class ${c}`])} />
        <Pick label="Facing" value={face} onChange={set('face')} options={faces.map((f) => [f, FACES[f]])} />
        {needsBore && <Pick label="Pipe schedule (bore)" value={form.sch} onChange={set('sch')} options={[['40', 'Sch 40'], ['80', 'Sch 80'], ['160', 'Sch 160'], ['?', 'Not sure yet']]} />}
        <Pick label="Material" value={form.grade} onChange={set('grade')} options={GRADES.map(([g]) => g)} />
        <Num label="Quantity (pieces)" value={form.qty} onChange={set('qty')} min="1" step="1" aria-invalid={Boolean(error)} />
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-4">
        <button type="button" onClick={add} className="inline-flex items-center gap-2 rounded-lg bg-[#0F172A] px-6 py-3.5 font-bold text-white hover:bg-slate-700">
          <Plus size={18} aria-hidden="true" /> Add to list
        </button>
        {error && <p role="alert" className="text-[15px] font-semibold text-[#B3141A]">{error}</p>}
      </div>

      <div className="mt-7 border-t border-slate-300 pt-6">
        <h3 className="text-lg font-bold text-[#0F172A]">Your flange list</h3>
        {rows.length === 0 ? (
          <p className="mt-2 text-[15px]">Nothing added yet. Pick a flange above and add it. You can mix types, sizes and materials.</p>
        ) : (
          <ol className="mt-3 divide-y divide-slate-300">
            {rows.map((r, i) => (
              <li key={lineText(r)} className="flex items-start justify-between gap-4 py-3">
                <div>
                  <p className="font-semibold text-[#0F172A]">{i + 1}. {lineText(r)}</p>
                  <p className="text-[15px]">{r.qty.toLocaleString('en-US')} pcs × {kgText(r.kg)} kg = about {kgText(r.qty * r.kg)} kg</p>
                </div>
                <button type="button" onClick={() => save(rows.filter((_, j) => j !== i))} aria-label={`Remove line ${i + 1}`} className="rounded-lg border border-slate-300 bg-white p-3 text-slate-600 hover:border-[#B3141A] hover:text-[#B3141A]">
                  <Trash2 size={17} aria-hidden="true" />
                </button>
              </li>
            ))}
          </ol>
        )}
        <p aria-live="polite" className={rows.length ? 'mt-4 rounded-lg bg-white p-4 text-[#0F172A]' : 'sr-only'}>
          {rows.length > 0 && <><strong>{rows.length} {rows.length === 1 ? 'line' : 'lines'}, {pieces.toLocaleString('en-US')} flanges, about {kgText(total)} kg.</strong> That is {load}.</>}
        </p>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          {rows.length > 0 && (
            <>
              <button type="button" onClick={() => openQuotePopup?.('Bulk flange order', text)} className="rounded-lg bg-[#D71920] px-6 py-3.5 font-bold text-white shadow-md hover:bg-red-700">
                Send this list for a quote
              </button>
              <button type="button" onClick={copy} className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-400 bg-white px-5 py-3.5 font-semibold text-[#0F172A] hover:border-[#0F172A]">
                {copied ? <Check size={17} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}
                <span aria-live="polite">{copied ? 'Copied' : 'Copy list'}</span>
              </button>
              <button type="button" onClick={() => save([])} className="rounded-lg px-5 py-3.5 font-semibold text-slate-600 underline hover:text-[#B3141A]">Clear list</button>
            </>
          )}
          <button type="button" onClick={() => openQuotePopup?.('Bulk flange order', 'Paste your flange list below. One line per item: type, size, class, facing, schedule, material, quantity.\n\n')} className="rounded-lg border border-slate-400 bg-white px-5 py-3.5 font-semibold text-[#0F172A] hover:border-[#0F172A]">
            Paste a list from Excel instead
          </button>
        </div>
      </div>
      <p className="mt-5 text-sm text-slate-600">
        Weights are worked out from the minimum dimensions in ASME B16.5. Real flanges usually come within about 10% of this. Use them to plan freight, not to check an invoice.
      </p>
    </div>
  );
};

export default FlangeListBuilder;
