import React, { useState } from 'react';
import { ToolPage, Card, Pick, Num, Notes, QuoteCta } from '../../components/common/FlangeToolShell.jsx';
import { CLASSES, GRADES, NOTES, PT } from '../../data/flangeTools.js';

const PATH = '/tech-info/flange-pressure-temperature-rating/';
const CAP_F = { 260: 500, 315: 600, 425: 800, 538: 1000 };
const U = { bar: { t: '°C', t0: 38, low: -29, lowTxt: '−29 °C (−20 °F)' }, psi: { t: '°F', t0: 100, low: -20, lowTxt: '−20 °F (−29 °C)' } };

// The first table row covers −29 to 38 °C (−20 to 100 °F); B16.5 allows linear interpolation
// between temperatures, never between classes. null = not rated, undefined = above the limit.
const rate = (rows, k, x, t0) => {
  const pts = rows.map((r, i) => (i ? r : [t0, ...r.slice(1)]));
  const i = pts.findIndex((r) => r[0] >= x);
  if (i < 0) return undefined;
  if (pts[i][0] === x || i === 0) return pts[i][k];
  const a = pts[i - 1], b = pts[i];
  if (a[k] == null || b[k] == null) return null;
  return a[k] + ((b[k] - a[k]) * (x - a[0])) / (b[0] - a[0]);
};
// Flanged fittings (not flanges) are shell tested at 1.5 x the 38 °C rating, rounded up to 1 bar / 25 psi
const shell = (v, sys) => (sys === 'bar' ? Math.ceil(1.5 * v - 1e-9) : Math.ceil((1.5 * v) / 25 - 1e-9) * 25);

const FlangePTRating = () => {
  const [g, setG] = useState('0');
  const [sys, setSys] = useState('bar');
  const [t, setT] = useState('38');
  const [p, setP] = useState('');

  const [grade, group, cap, note] = GRADES[+g];
  const u = U[sys];
  const rows = PT[group][sys];
  const tEnd = rows[rows.length - 1][0];
  const capT = cap && (sys === 'bar' ? cap : CAP_F[cap]);
  const maxT = capT ? Math.min(tEnd, capT) : tEnd;
  const tv = parseFloat(t);
  const pv = parseFloat(p);
  const ok = !Number.isNaN(tv) && tv <= maxT;
  const x = Math.max(tv, u.t0);
  const fmt = (v) => (v == null ? 'Not rated' : sys === 'bar' ? `${v.toFixed(1)} bar` : `${Math.round(v)} psi`);
  const ratings = CLASSES.map((c, i) => [c, ok ? rate(rows, i + 1, x, u.t0) : undefined, shell(rows[0][i + 1], sys)]);
  const pick = pv > 0 && ok ? ratings.find(([, v]) => v != null && v >= pv) : null;
  const hot = sys === 'bar' ? 538 : 1000;

  // Switching units converts the inputs so the answer does not silently change meaning
  const changeSys = (s) => {
    if (s === sys) return;
    const toF = s === 'psi';
    if (!Number.isNaN(tv)) setT(String(Math.round(toF ? (tv * 9) / 5 + 32 : ((tv - 32) * 5) / 9)));
    if (pv > 0) setP(String(Math.round(toF ? pv * 14.5038 : (pv / 14.5038) * 10) / (toF ? 1 : 10)));
    setSys(s);
  };

  const msg = `${grade} flanges to ASME B16.5${pick ? `, Class ${pick[0]}` : ''}. Design conditions: ${pv > 0 ? `${p} ${sys}` : '__'} at ${t} ${u.t}. Flange type and size: __. Quantity: __ pcs.`;

  return (
    <ToolPage
      path={PATH}
      crumb="Pressure-Temperature Rating"
      h1="Flange Pressure-Temperature Rating Checker"
      intro="Choose the flange material and enter the design temperature to get the maximum working pressure of every ASME B16.5 class. Add your design pressure and the checker marks the lowest class that holds it."
    >
      <Card title="Check a rating">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Pick label="Flange material" value={g} onChange={setG} options={GRADES.map(([n, gr], i) => [String(i), `${n} (Group ${gr})`])} />
          <Pick label="Units" value={sys} onChange={changeSys} options={[['bar', 'bar and °C'], ['psi', 'psi and °F']]} />
          <Num label={`Design temperature (${u.t})`} value={t} onChange={setT} step="any" />
          <Num label={`Design pressure (${sys}, optional)`} value={p} onChange={setP} min="0" step="any" />
        </div>
      </Card>

      <Card title={`${grade} (Material Group ${group}) at ${t || '?'} ${u.t}`}>
        {ok ? (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-center">
              <thead className="bg-slate-100 text-[#0F172A]">
                <tr>
                  <th scope="col" className="px-3 py-2 border border-slate-300">Class</th>
                  <th scope="col" className="px-3 py-2 border border-slate-300">Maximum working pressure</th>
                  <th scope="col" className="px-3 py-2 border border-slate-300">Shell test, flanged fittings</th>
                </tr>
              </thead>
              <tbody>
                {ratings.map(([c, v, s]) => (
                  <tr key={c} className={pick && pick[0] === c ? 'bg-green-50 font-semibold' : 'odd:bg-white even:bg-slate-50'}>
                    <th scope="row" className="px-3 py-2 border border-slate-200">{c}{pick && pick[0] === c ? ' (lowest class that holds your pressure)' : ''}</th>
                    <td className="px-3 py-2 border border-slate-200">{fmt(v)}</td>
                    <td className="px-3 py-2 border border-slate-200">{s} {sys}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <Notes tone="warn" items={[Number.isNaN(tv) ? 'Enter a design temperature.' : `ASME B16.5 gives no rating for ${grade} above ${maxT} ${u.t}.`]} />
        )}
        <Notes tone="warn" items={[
          pv > 0 && ok && !pick && `No B16.5 class holds ${p} ${sys} at ${t} ${u.t} in ${grade}. Choose a stronger material group, or send us the conditions for review.`,
          tv < u.low && `Below ${u.lowTxt} the rating is no greater than the ${u.lowTxt} value shown. Ratings do not cover toughness: some codes require impact testing, and you must tell the manufacturer before ordering.`,
        ]} />
        <Notes items={[
          capT && `B16.5 does not allow ${grade} above ${cap} °C (${CAP_F[cap]} °F).`,
          note && NOTES[note],
          group.startsWith('2') && tv > hot && 'Above 538 °C (1000 °F) B16.5 leaves special requirements for stainless material to the buyer: state the service temperature on your order.',
          tv > hot && ratings[0][1] === null && 'Class 150 has no rating for this material group above 538 °C (1000 °F).',
          tv > (sys === 'bar' ? 200 : 400) && `Flanged joints may leak above 200 °C (400 °F) in Class 150 and above 400 °C (750 °F) in other classes unless severe external loads and thermal gradients are avoided (B16.5 para. 2.5).`,
          'Values between listed temperatures are interpolated linearly, as B16.5 permits. Flanges are not required to be pressure tested; the shell test column is for flanged fittings (1.5 × the 38 °C rating, rounded up).',
        ]} />
        <QuoteCta product={`${grade} flange`} message={msg} />
      </Card>

      <Card title={`Full rating table, Material Group ${group} (${sys === 'bar' ? 'bar' : 'psi'})`}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-center whitespace-nowrap">
            <thead className="bg-slate-100 text-[#0F172A]">
              <tr>
                <th scope="col" className="px-3 py-2 border border-slate-300">Temperature ({u.t})</th>
                {CLASSES.map((c) => <th key={c} scope="col" className="px-3 py-2 border border-slate-300">Class {c}</th>)}
              </tr>
            </thead>
            <tbody>
              {rows.filter((r) => r[0] <= maxT).map((r, i) => (
                <tr key={r[0]} className="odd:bg-white even:bg-slate-50">
                  <th scope="row" className="px-3 py-2 border border-slate-200">{i ? r[0] : `${r[0]} to ${u.t0}`}</th>
                  {r.slice(1).map((v, k) => <td key={CLASSES[k]} className="px-3 py-2 border border-slate-200">{v ?? '-'}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm text-slate-600">
          Source: ASME B16.5-2013 Tables 2-1.1 to 2-2.8 (bar) and Mandatory Appendix II (psi), rows up to the limit for {grade}. A dash means not rated. Check against the edition named in your contract.
        </p>
      </Card>
    </ToolPage>
  );
};

export default FlangePTRating;
