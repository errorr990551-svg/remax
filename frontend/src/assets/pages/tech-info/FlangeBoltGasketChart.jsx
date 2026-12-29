import React, { useState } from 'react';
import { ToolPage, Card, Pick, Num, Result, Notes, QuoteCta, frac } from '../../components/common/FlangeToolShell.jsx';
import { NPS, CLASSES, B16, RINGS } from '../../data/flangeTools.js';

const PATH = '/tech-info/flange-bolt-gasket-chart/';
const FACES = { RF: 'Raised face (RF)', RTJ: 'Ring joint (RTJ)', MF: 'Male-female or tongue-groove' };
const inmm = (x) => `${frac(x)} in (${Math.round(x * 25.4)} mm)`;
const groove = (x) => `${x} in (${(x * 25.4).toFixed(1)} mm)`;

const FlangeBoltGasketChart = () => {
  const [cls, setCls] = useState('150');
  const [nps, setNps] = useState('4');
  const [face, setFace] = useState('RF');
  const [joints, setJoints] = useState('1');

  const sizes = NPS.filter((x) => B16[cls][x]);
  const s = sizes.find((x) => NPS.indexOf(x) >= NPS.indexOf(nps)) || sizes[sizes.length - 1];
  const d = B16[cls][s];
  const faces = Object.keys(FACES).filter((k) => (k === 'RF') || (k === 'RTJ' && d.ring && d.sRJ) || (k === 'MF' && d.sMF));
  const f = faces.includes(face) ? face : 'RF';
  const L = { RF: d.sRF, RTJ: d.sRJ, MF: d.sMF }[f];
  const N = Math.max(1, Math.floor(+joints) || 1);
  const ring = f === 'RTJ' && d.ring;
  const g = ring && RINGS[ring];
  const shared = ring ? CLASSES.flatMap((c) => NPS.filter((x) => B16[c][x] && B16[c][x].ring === ring && !(String(c) === cls && x === s)).map((x) => `NPS ${x} Class ${c}`)) : [];
  const rfH = ['150', '300'].includes(cls) ? '1.6 mm (0.06 in)' : '6.4 mm (0.25 in)';
  const msg = `Flanges for ${N} joint${N > 1 ? 's' : ''}: ASME B16.5 NPS ${s} Class ${cls}, ${f === 'RTJ' ? `RTJ (${ring})` : f === 'MF' ? 'male-female / tongue-groove' : 'RF'}, ${2 * N} pcs. Flange type: __. Material grade: __.`;

  return (
    <ToolPage
      path={PATH}
      crumb="Bolt and Gasket Chart"
      h1="Flange Bolt and Gasket Chart"
      intro="Pick the class, size and facing of an ASME B16.5 flange joint to get the number, diameter and length of the stud bolts, the nuts, the gasket type or ring-joint ring number and the groove dimensions, with totals for the number of joints you are building."
    >
      <Card title="Size a joint">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Pick label="Pressure class" value={cls} onChange={setCls} options={CLASSES.map((c) => [String(c), `Class ${c}`])} />
          <Pick label="Nominal pipe size" value={s} onChange={setNps} options={sizes.map((x) => [x, `NPS ${x}`])} />
          <Pick label="Facing" value={f} onChange={setFace} options={faces.map((k) => [k, k === 'RTJ' ? `${FACES[k]}, ${d.ring}` : FACES[k]])} />
          <Num label="Number of joints" value={joints} onChange={setJoints} min="1" step="1" />
        </div>
      </Card>

      <Card title={`NPS ${s} Class ${cls}, ${FACES[f].toLowerCase()}`}>
        <Result rows={[
          ['Stud bolts per joint', d.n],
          ['Stud bolt diameter', `${frac(d.b)} in`],
          ['Stud bolt length (L)', inmm(L)],
          f === 'RF' && d.mRF && ['Machine bolt length, if used', inmm(d.mRF)],
          ['Heavy hex nuts per joint', 2 * d.n],
          N > 1 && [`Studs for ${N} joints`, d.n * N],
          N > 1 && [`Nuts for ${N} joints`, 2 * d.n * N],
          ['Bolt hole diameter', `${frac(d.h)} in`],
          ['Bolt circle diameter', inmm(d.W)],
          f === 'RF' && ['Raised face height (each flange)', rfH],
          f === 'RF' && ['Gasket', 'ASME B16.20 spiral-wound or B16.21 non-metallic flat gasket for this size and class'],
          f === 'MF' && ['Gasket', 'Flat gasket sized to the male-female or tongue-groove facing'],
          ring && ['Ring gasket (ASME B16.20)', `${ring}, oval or octagonal`],
          g && ['Groove pitch diameter (P)', groove(g[0])],
          g && ['Groove depth (E)', groove(g[1])],
          g && ['Groove width (F)', groove(g[2])],
          g && ['Radius at groove bottom', groove(g[3])],
        ]} />
        <Notes items={[
          d.as && `Class ${cls} uses Class ${d.as} dimensions and bolting in this size.`,
          ring && shared.length && `The same ${ring} ring and groove are used on ${shared.join(', ')}.`,
          ring === 'R31' && ['300', '600'].includes(cls) && 'For Class 300 and 600 lapped flanges in this size, B16.5 uses ring R30 instead of R31.',
          'Length L is a reference length: the effective thread length excluding end points, allowing for two heavy hex nuts. B16.5 lets you choose other lengths.',
          'Threads (B16.5 Table 1C): coarse series for carbon steel bolts; alloy steel bolts are coarse series up to 1 in and eight-thread series above. Nuts: ASME B18.2.2 heavy hex (carbon steel nuts of 3/4 in and larger may also be plain hex).',
          'Low-strength bolting (yield 206 MPa / 30 ksi or less) may be used only in Class 150 and 300 joints with the gaskets B16.5 para. 5.4.2 allows, and not above 200 °C (400 °F) or below −29 °C (−20 °F).',
        ]} />
        <QuoteCta product={`Flanges, NPS ${s} Class ${cls}`} message={msg} label="Quote the flanges for this joint" />
        <p className="mt-3 text-sm text-slate-600">We make flanges only: studs, nuts and gaskets come from your bolting and gasket suppliers.</p>
      </Card>

      <Card title={`All sizes: Class ${cls} bolting and rings`}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-center whitespace-nowrap">
            <thead className="bg-slate-100 text-[#0F172A]">
              <tr>
                {['NPS', 'Studs', 'Diameter (in)', 'Length RF (in)', ...(d.sMF ? ['Length M&F/T&G (in)'] : []), 'Length RTJ (in)', 'Ring', ...(d.mRF ? ['Machine bolt RF (in)'] : [])].map((h) => (
                  <th key={h} scope="col" className="px-3 py-2 border border-slate-300">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sizes.map((x) => {
                const r = B16[cls][x];
                return (
                  <tr key={x} className={x === s ? 'bg-red-50 font-semibold' : 'odd:bg-white even:bg-slate-50'}>
                    <th scope="row" className="px-3 py-2 border border-slate-200">{x}</th>
                    <td className="px-3 py-2 border border-slate-200">{r.n}</td>
                    <td className="px-3 py-2 border border-slate-200">{frac(r.b)}</td>
                    <td className="px-3 py-2 border border-slate-200">{frac(r.sRF)}</td>
                    {d.sMF && <td className="px-3 py-2 border border-slate-200">{r.sMF ? frac(r.sMF) : '-'}</td>}
                    <td className="px-3 py-2 border border-slate-200">{r.ring && r.sRJ ? frac(r.sRJ) : '-'}</td>
                    <td className="px-3 py-2 border border-slate-200">{r.ring || '-'}</td>
                    {d.mRF && <td className="px-3 py-2 border border-slate-200">{r.mRF ? frac(r.mRF) : '-'}</td>}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm text-slate-600">Source: ASME B16.5-2013 dimension tables (bolting) and Table 5 (ring-joint grooves). A dash means B16.5 lists no ring joint for that size.</p>
      </Card>
    </ToolPage>
  );
};

export default FlangeBoltGasketChart;
