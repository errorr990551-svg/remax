import React, { useState } from 'react';
import { ToolPage, Card, Pick, Result, Notes, QuoteCta, frac, dim } from '../../components/common/FlangeToolShell.jsx';
import { NPS, CLASSES, RF, B16, B47 } from '../../data/flangeTools.js';

const PATH = '/tech-info/flange-dimension-finder/';
const TYPES = { W: 'Weld neck', S: 'Slip-on', T: 'Threaded', K: 'Socket weld', L: 'Lap joint', B: 'Blind' };
const STDS = [['B16.5', 'ASME B16.5 (NPS 1/2 to 24)'], ['A', 'ASME B16.47 Series A (NPS 26 to 60)'], ['B', 'ASME B16.47 Series B (NPS 26 to 60)']];
const BIG = Object.keys(B47.A['150']);

// One flange's dimensions in a common shape: B16.5 values are [inch, mm], B16.47 values inch only
const pickDims = (std, c, s, t) => {
  // Our B16.47 tables hold the thickness of the weld neck flange. Blind flanges have their own, so none is shown.
  if (std !== 'B16.5') return t === 'B' ? { ...B47[std][c][s], tf: null } : B47[std][c][s];
  const r = B16[c][s];
  return { ...r, R: RF[s], tf: t === 'L' && r.tfL ? r.tfL : r.tf, Y: { W: r.Ywn, S: r.Yso, T: r.Yso, K: r.Yso, L: r.Ylj }[t] };
};

const FlangeDimensionFinder = () => {
  const [std, setStd] = useState('B16.5');
  const [type, setType] = useState('W');
  const [cls, setCls] = useState('150');
  const [nps, setNps] = useState('4');
  const [big, setBig] = useState('36');
  const [face, setFace] = useState('RF');
  const [unit, setUnit] = useState('in');

  const is5 = std === 'B16.5';
  const classes = is5 ? CLASSES.map(String) : ['150', '300'];
  const c = classes.includes(cls) ? cls : '150';
  const t = is5 || 'WB'.includes(type) ? type : 'W';
  const sizes = is5 ? NPS.filter((x) => B16[c][x]) : BIG;
  // Keep the chosen size, or move up to the next size this class lists (Class 900 has no NPS 3-1/2)
  const s = is5 ? sizes.find((x) => NPS.indexOf(x) >= NPS.indexOf(nps)) || sizes[sizes.length - 1] : big;
  const d = pickDims(std, c, s, t);
  const listed = !is5 || d.ty.includes(t);
  const faces = t === 'L' ? [['FF', 'Flat face (lap joint)']]
    : [['RF', 'Raised face (RF)'], ['FF', 'Flat face (FF)'], ...(is5 && d.ring ? [['RTJ', `Ring joint (RTJ, ${d.ring})`]] : [])];
  const f = faces.some(([v]) => v === face) ? face : faces[0][0];
  const hub = t !== 'B';
  const rfH = is5 && !['150', '300'].includes(c) ? '7 mm (0.25 in)' : '2 mm (0.06 in)';
  const holes = (x) => `${x.n} × ${x.h.toFixed(3).replace(/0$/, '')} in${unit === 'mm' ? ` (${(x.h * 25.4).toFixed(1)} mm)` : ''}`;
  const avail = is5 ? sizes.filter((x) => B16[c][x].ty.includes(t)) : sizes;
  const stdName = is5 ? 'ASME B16.5' : `ASME B16.47 Series ${std}`;
  const faceTxt = { RF: 'RF', FF: 'FF', RTJ: `RTJ (${d.ring})` }[f];
  const msg = `${TYPES[t]} flange, ${stdName}, NPS ${s}, Class ${c}, ${faceTxt}. Material grade: __. ${t === 'W' ? 'Pipe schedule/bore: __. ' : ''}Quantity: __ pcs.`;

  return (
    <ToolPage
      path={PATH}
      crumb="Flange Dimension Finder"
      h1="Flange Dimension Finder"
      intro="Pick the standard, flange type, pressure class and size to get the outside diameter, thickness, raised face, bolt circle, bolt holes, bolt size and hub dimensions, then send the spec to us for a written quote."
    >
      <Card title="Find a flange">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <Pick label="Standard" value={std} onChange={setStd} options={STDS} />
          <Pick label="Flange type" value={t} onChange={setType} options={Object.entries(TYPES).filter(([k]) => is5 || 'WB'.includes(k))} />
          <Pick label="Pressure class" value={c} onChange={setCls} options={classes.map((x) => [x, `Class ${x}`])} />
          <Pick label="Nominal pipe size" value={s} onChange={is5 ? setNps : setBig} options={sizes.map((x) => [x, `NPS ${x}`])} />
          <Pick label="Facing" value={f} onChange={setFace} options={faces} />
          <Pick label="Units" value={unit} onChange={setUnit} options={[['in', 'Inches'], ['mm', 'Millimetres']]} />
        </div>
      </Card>

      <Card title={`${TYPES[t]} flange, ${stdName}, NPS ${s} Class ${c}`}>
        {listed ? (
          <>
            <Result rows={[
              ['Outside diameter (O)', dim(d.O, unit)],
              d.tf && ['Minimum thickness (tf)', dim(d.tf, unit)],
              f === 'RF' && ['Raised face diameter (R)', dim(d.R, unit)],
              f === 'RF' && [is5 ? 'Raised face height, added to tf' : 'Raised face height', rfH],
              t === 'L' && ['Stub end lap diameter (R)', dim(d.R, unit)],
              f === 'RTJ' && ['Ring-joint ring and groove', d.ring],
              ['Bolt circle diameter (W)', dim(d.W, unit)],
              ['Number and size of bolt holes', holes(d)],
              ['Bolts (studs) per joint', `${d.n} × ${frac(d.b)} in`],
              hub && ['Hub diameter at base (X)', dim(d.X, unit)],
              t === 'W' && ['Hub diameter at weld point (A)', dim(d.A, unit)],
              hub && ['Length through hub (Y)', dim(d.Y, unit)],
              t === 'K' && ['Socket depth (D)', dim(d.D, unit)],
              t === 'T' && ['Thread length, minimum (T)', dim(d.T, unit)],
            ]} />
            <Notes items={[
              d.as && `ASME B16.5 uses Class ${d.as} dimensions for Class ${c} flanges in this size.`,
              t === 'L' && is5 && d.tfL && `Class ${c} lap joint flanges are thicker than the other types; B16.5 lists their own minimum thickness.`,
              t === 'L' && 'Lap joint flanges are flat faced; the gasket seats on the stub end lap.',
              t === 'T' && +c >= 600 && 'Pipe threaded into Class 600 and higher flanges must be Schedule 80 or heavier (B16.5 Mandatory Appendix I).',
              t === 'W' && 'The weld neck bore follows the pipe: state the pipe schedule or bore on your order.',
              is5 && 'Thickness tf does not include the raised face. Holes are 1/8 in larger than the bolts. Bolt circle tolerance is ±1.5 mm and the spacing between adjacent holes ±0.8 mm.',
              !d.tf && 'ASME B16.47 gives blind flanges their own minimum thickness, which can be more than that of the weld neck flange. We state it in the quote.',
              !is5 && unit === 'mm' && 'Millimetre values here are converted from the inch tables.',
              !is5 && 'Series A and Series B flanges of the same size and class are drilled differently and do not bolt together.',
            ]} />
            <QuoteCta product={`${TYPES[t]} flange`} message={msg} />
          </>
        ) : (
          <Notes tone="warn" items={[
            avail.length
              ? `ASME B16.5 lists ${TYPES[t].toLowerCase()} flanges in Class ${c} only from NPS ${avail[0]} to NPS ${avail[avail.length - 1]}.`
              : `ASME B16.5 does not list ${TYPES[t].toLowerCase()} flanges in Class ${c} at any size.`,
            `Types listed for NPS ${s} Class ${c}: ${d.ty.split('').map((k) => TYPES[k]).join(', ')}.`,
          ]} />
        )}
      </Card>

      <Card title={`All sizes: ${TYPES[t].toLowerCase()} flanges, ${stdName} Class ${c} (${unit === 'mm' ? 'mm' : 'inches'})`}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-center whitespace-nowrap">
            <thead className="bg-slate-100 text-[#0F172A]">
              <tr>
                {['NPS', 'OD (O)', ...(d.tf ? ['Thickness (tf)'] : []), 'Bolt circle (W)', 'Holes', 'Bolts', ...(hub ? ['Hub length (Y)'] : []), ...(is5 ? ['RTJ ring'] : [])].map((h) => (
                  <th key={h} scope="col" className="px-3 py-2 border border-slate-300">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {avail.map((x) => {
                const r = pickDims(std, c, x, t);
                return (
                  <tr key={x} className={x === s ? 'bg-red-50 font-semibold' : 'odd:bg-white even:bg-slate-50'}>
                    <th scope="row" className="px-3 py-2 border border-slate-200">{x}</th>
                    <td className="px-3 py-2 border border-slate-200">{dim(r.O, unit)}</td>
                    {r.tf && <td className="px-3 py-2 border border-slate-200">{dim(r.tf, unit)}</td>}
                    <td className="px-3 py-2 border border-slate-200">{dim(r.W, unit)}</td>
                    <td className="px-3 py-2 border border-slate-200">{r.n} × {r.h.toFixed(3).replace(/0$/, '')}</td>
                    <td className="px-3 py-2 border border-slate-200">{frac(r.b)} in</td>
                    {hub && <td className="px-3 py-2 border border-slate-200">{dim(r.Y, unit)}</td>}
                    {is5 && <td className="px-3 py-2 border border-slate-200">{r.ring || '-'}</td>}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm text-slate-600">
          {is5 ? 'Source: ASME B16.5-2013 dimension, drilling and ring-joint tables. Bolt and bolt hole sizes stay in inches, as in its metric tables.' : 'Source: ASME B16.47 Class 150 and 300 tables, cross-checked in two published copies.'}
        </p>
      </Card>
    </ToolPage>
  );
};

export default FlangeDimensionFinder;
