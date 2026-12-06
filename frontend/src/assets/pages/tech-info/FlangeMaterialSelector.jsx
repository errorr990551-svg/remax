import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ToolPage, Card, Pick, Num, Notes, QuoteCta } from '../../components/common/FlangeToolShell.jsx';

const PATH = '/tech-info/flange-material-selector/';
const SERVICES = [
  ['hc', 'Oil, gas, steam, air or other non-corrosive service'],
  ['water', 'Fresh, cooling or process water with chlorides'],
  ['sea', 'Seawater or brine'],
  ['chem', 'Acids, alkalis or other chemicals'],
];
const G = {
  A105: ['A105 carbon steel', '/materials/carbon-steel-flanges/'],
  LF2: ['A350 LF2 low-temperature carbon steel', '/materials/carbon-steel-flanges/'],
  F304L: ['A182 F304L', '/materials/stainless-steel-304-flanges/'],
  F316L: ['A182 F316L', '/materials/stainless-steel-316-flanges/'],
  F304H: ['A182 F304H', '/materials/stainless-steel-304-flanges/'],
  F316H: ['A182 F316H', '/materials/stainless-steel-316-flanges/'],
  F11: ['A182 F11 Cl.2', '/materials/alloy-steel-f11-f22-flanges/'],
  F22: ['A182 F22 Cl.3', '/materials/alloy-steel-f11-f22-flanges/'],
  F91: ['A182 F91', '/materials/alloy-steel-f91-flanges/'],
  F51: ['A182 F51 duplex (S31803)', '/materials/duplex-2205-flanges/'],
  F53: ['A182 F53 super duplex (S32750)', '/materials/super-duplex-2507-flanges/'],
  F55: ['A182 F55 super duplex (S32760)', '/materials/super-duplex-zeron-100-flanges/'],
};
// Pitting resistance equivalent number ranges from UK Water Industry IGN 4-25-02
const PREN = [['304L', '17.5 to 19.5'], ['316L', '23.5 to 28.5'], ['F51 (2205 duplex)', '31 to 39'], ['F53 (S32750)', '38 to 46'], ['F55 (S32760)', '38 to 45.5']];

// Screening logic: B16.5 limits for hot and cold service, IGN 4-25-02 chloride bands for water.
const select = (svc, tmax, tmin, cl) => {
  const r = { pick: [], why: [], warn: [], notes: [] };
  if (svc === 'chem') {
    r.warn.push('Chemical service depends on the exact fluid, its concentration and temperature, so no grade is suggested here. Send them with your enquiry so the grade can be confirmed before quoting.');
    return r;
  }
  if (svc === 'hc') {
    if (tmax > 816) r.warn.push('Above 816 °C is beyond every ASME B16.5 rating table.');
    else if (tmax > 650) { r.pick = ['F304H', 'F316H']; r.why.push('The austenitic H grades are rated in B16.5 up to 816 °C (Groups 2.1 and 2.2).'); r.notes.push('Above 538 °C B16.5 leaves special requirements for stainless material to the buyer: state the service temperature on your order.'); }
    else if (tmax > 590) { r.pick = ['F91']; r.why.push('F91 (Group 1.15) is rated in B16.5 up to 650 °C, where F11 and F22 are not recommended for prolonged use above 590 °C.'); }
    else if (tmax > 425) { r.pick = ['F11', 'F22']; r.why.push('Above 425 °C the carbide phase of carbon steel may convert to graphite, so A105 is not recommended for prolonged use. Chrome-moly F11 Cl.2 and F22 Cl.3 are the usual step up; use them up to 590 °C for prolonged service.'); }
    else if (tmin >= -29) { r.pick = ['A105']; r.why.push('A105 forged carbon steel is the standard flange grade for non-corrosive service up to 425 °C.'); }
    if (tmin < -29 && tmax > 425) { r.pick = []; r.why = []; r.warn.push('A range from below −29 °C to above 425 °C needs a specialist material review.'); return r; }
    if (tmin < -29) {
      r.pick = [...new Set([...(tmax <= 425 ? ['LF2'] : []), 'F304L', 'F316L', ...r.pick])];
      r.why.push('Carbon steels can lose ductility at low temperature, so cold service needs impact-tested material. A350 LF2 is the low-temperature carbon steel grade: check that its impact test temperature covers your minimum design temperature. Austenitic stainless F304L and F316L cover lower temperatures.');
      r.notes.push('State the minimum design temperature and any impact test requirement on your order; B16.5 makes this the buyer\'s responsibility.');
    }
    if (tmax > 538 && tmax <= 816) r.notes.push('Class 150 has no B16.5 rating above 538 °C for these grades: use Class 300 or higher.');
    r.notes.push('Sour (H2S) service: state NACE MR0175 / ISO 15156 on the order.');
    return r;
  }
  if (svc === 'sea') {
    r.pick = ['F53', 'F55'];
    r.why.push('IGN 4-25-02: a pitting resistance equivalent number (PREN) above 40 is the generally accepted requirement for good seawater resistance at ambient temperature, and its seawater band lists only super duplex and 6% Mo super-austenitic grades.');
    r.notes.push('Crevice corrosion at pressurised seawater flanges has attacked 316L, 2205 and occasionally even super duplex: IGN 4-25-02 calls flange design and gasket materials exceptionally important in avoiding it.');
    if (tmax > 40) r.warn.push('IGN 4-25-02 notes that ambient temperatures reach 40 °C in some parts of the world. For seawater hotter than that, get a specialist review of the duty.');
  } else {
    const scc = tmax > 50 && cl >= 250;
    if (tmax > 100 && cl >= 250) r.warn.push('Duplex is usually free of chloride stress corrosion cracking only below 100 °C (IGN 4-25-02). Hotter chloride service needs a specialist review of the full water analysis.');
    else if (cl < 200 && !scc) r.pick = ['F304L', 'F316L'];
    else if (cl < 1000 && !scc) r.pick = ['F316L', 'F51'];
    else if (cl < 3600) r.pick = ['F51'];
    else r.pick = ['F53', 'F55'];
    r.why.push('IGN 4-25-02 chloride bands: below 200 mg/L, 304 or 316; 200 to 1000 mg/L, 316 or 2205 duplex; 1000 to 3600 mg/L, 2205 duplex; above 3600 mg/L and seawater, super duplex or 6% Mo.');
    if (scc) r.why.push('Above 50 °C, 304 and 316 can suffer chloride stress corrosion cracking (unlikely below 250 mg/L chloride), so duplex is the choice here.');
    r.notes.push('Chlorinated water: IGN 4-25-02 limits 304 to 200 mg/L chloride with up to 2 mg/L free chlorine, and 316 to 1000 mg/L chloride with up to 5 mg/L free chlorine.');
    r.notes.push('IGN 4-25-02 also lists lean duplex, but it is a plate and sheet grade: forged flanges use F316L or F51 instead.');
  }
  if (tmax > 315 && r.pick.some((k) => ['F51', 'F53', 'F55'].includes(k))) r.warn.push('B16.5 does not allow F51, F53 or F55 above 315 °C: they may become brittle after service at moderately elevated temperatures.');
  return r;
};

const FlangeMaterialSelector = () => {
  const [svc, setSvc] = useState('hc');
  const [tmax, setTmax] = useState('200');
  const [tmin, setTmin] = useState('-10');
  const [cl, setCl] = useState('100');
  const hi = parseFloat(tmax), lo = parseFloat(tmin), c = parseFloat(cl);
  const bad = Number.isNaN(hi) || (svc === 'hc' && Number.isNaN(lo)) || (svc === 'water' && !(c >= 0));
  const r = bad ? null : select(svc, hi, Number.isNaN(lo) ? 0 : lo, c);
  const names = r ? r.pick.map((k) => G[k][0]) : [];
  const svcTxt = SERVICES.find(([k]) => k === svc)[1].toLowerCase();
  const msg = `Flanges for ${svcTxt}${svc === 'water' ? `, chlorides ${cl} mg/L` : ''}, ${svc === 'hc' ? `${tmin} to ` : 'up to '}${tmax} °C. Suggested material: ${names.join(' or ') || 'to be confirmed'}. Flange type, size and class: __. Quantity: __ pcs.`;

  return (
    <ToolPage
      path={PATH}
      crumb="Material Selector"
      h1="Flange Material Selector"
      intro="Describe the fluid, its chloride content and the temperature range to get a first choice of forged flange material: A105, low-temperature LF2, chrome-moly, F316L, duplex F51 or super duplex F53 and F55, with the reasons from the standards behind each choice."
    >
      <Card title="Describe the service">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Pick label="Fluid" value={svc} onChange={setSvc} options={SERVICES} />
          <Num label="Maximum temperature (°C)" value={tmax} onChange={setTmax} step="any" />
          {svc === 'hc' && <Num label="Minimum temperature (°C)" value={tmin} onChange={setTmin} step="any" />}
          {svc === 'water' && <Num label="Chlorides (mg/L)" value={cl} onChange={setCl} min="0" step="any" />}
        </div>
      </Card>

      <Card title="Screening result">
        {r ? (
          <>
            {r.pick.length > 0 && (
              <ul className="flex flex-wrap gap-3 mb-4">
                {r.pick.map((k) => (
                  <li key={k}><Link to={G[k][1]} className="inline-block bg-[#0F172A] text-white font-semibold px-4 py-2 rounded-lg hover:bg-[#D71920]">{G[k][0]}</Link></li>
                ))}
              </ul>
            )}
            <ul className="space-y-2 text-slate-700">{r.why.map((w) => <li key={w}>{w}</li>)}</ul>
            <Notes tone="warn" items={r.warn} />
            <Notes items={[...r.notes, 'Screening guide only, not a corrosion study: the grade must suit the full fluid analysis, the piping code and your client\'s specification.']} />
            <p className="mt-4 text-sm text-slate-600">
              Next, check the pressure class at your temperature with the <Link to="/tech-info/flange-pressure-temperature-rating/" className="text-[#B3141A] hover:underline">pressure-temperature rating checker</Link>.
            </p>
            <QuoteCta product={names.length ? `${names[0]} flange` : 'Flange'} message={msg} label="Quote flanges in this material" />
          </>
        ) : (
          <Notes tone="warn" items={['Enter the temperatures and, for water, the chloride content.']} />
        )}
      </Card>

      {(svc === 'water' || svc === 'sea') && (
        <Card title="Pitting resistance of the stainless grades">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-center">
              <thead className="bg-slate-100 text-[#0F172A]">
                <tr><th scope="col" className="px-3 py-2 border border-slate-300">Grade</th><th scope="col" className="px-3 py-2 border border-slate-300">PREN range</th></tr>
              </thead>
              <tbody>
                {PREN.map(([k, v]) => (
                  <tr key={k} className="odd:bg-white even:bg-slate-50"><th scope="row" className="px-3 py-2 border border-slate-200">{k}</th><td className="px-3 py-2 border border-slate-200">{v}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-slate-600">PREN = %Cr + 3.3 × (%Mo + 0.5 × %W) + 16 × %N, worked out over the composition limits of EN 10088-2. A higher number means better resistance to pitting, but it is a ranking, not a guarantee. Source: UK Water Industry IGN 4-25-02, Table A-1.</p>
        </Card>
      )}
    </ToolPage>
  );
};

export default FlangeMaterialSelector;
