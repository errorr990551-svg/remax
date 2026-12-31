import React from 'react';
import BuyerGuide, { P, H3, Tbl, Ticks, OrderText } from '../common/BuyerGuide.jsx';
import { materialsData } from '../../data/materialsData.js';
import { MATERIAL_BUY, MATERIAL_SOURCES } from '../../data/materialBuyData.js';
import { PSI_34, BAR_38 } from '../../data/ptNickel.js';
import { PT } from '../../data/flangeTools.js';

// One layout for the 12 flange material pages. The words and figures are per grade, in
// data/materialBuyData.js (specification, ratings, equivalents, order text) and data/materialsData.js
// (chemistry, uses, notes, questions).

const SHOW = [['150', 1], ['300', 2], ['600', 4], ['900', 5], ['1500', 6], ['2500', 7]];
const HEAD = ['Temperature', ...SHOW.map(([c]) => `Class ${c}`)];
const temp = (t) => (t === -29 ? '-29 to 38 °C' : `${t} °C`);

const ratingRows = ({ group, nickel, temps }) => {
  if (nickel === '3.4') return PSI_34.map((r, i) => [i ? `${Math.round((r[0] - 32) / 1.8)} °C` : '-29 to 38 °C', ...SHOW.map(([, k]) => (r[k] * 0.0689476).toFixed(1))]);
  if (nickel === '3.8') return BAR_38.map((r) => [temp(r[0]), ...SHOW.map(([, k]) => r[k].toFixed(1))]);
  return temps.map((t) => {
    const r = PT[group].bar.find((x) => x[0] === t);
    return [temp(t), ...SHOW.map(([, k]) => (typeof r[k] === 'number' ? r[k].toFixed(1) : '-'))];
  });
};

const chemistryRows = (m, two) => m.chemicalComposition.map((r) => {
  const clean = (v) => String(v ?? '-').replace(/ \((F\d+\w*|A105|A350 LF2)\)$/, '').replace(/ - /g, ' to ');
  return two ? [r.element, clean(r.a105), clean(r.lf2)] : [r.element, clean(r.a105)];
});

const MaterialPage = ({ slug }) => {
  const m = materialsData[slug];
  const b = MATERIAL_BUY[slug];
  const two = b.strengthHead.length > 1;
  const quote = {
    product: b.product,
    message: `Material: ${b.product}. Flange type __, size __, class __, face __, quantity __. Tests: __. Delivery place: __. Needed by: __.`,
    label: `Get a quote for ${b.name} flanges`,
  };

  const sections = [
    { id: 'specification', title: `${b.name} flanges: specification`, body: <Tbl label={`${b.name} flange specification`} head={['What', 'Details']} rows={b.specs} /> },
    {
      id: 'pressure', title: `Pressure rating of ${b.name} flanges in bar`,
      body: (
        <>
          <P>{b.ratingText}</P>
          {b.ratings.map((r, i) => (
            <React.Fragment key={r.title}>
              {b.ratings.length > 1 && <H3>{r.title}</H3>}
              <Tbl narrow label={`Pressure rating of ${r.title} flanges in bar, by temperature and class`} head={HEAD} rows={ratingRows(r)} note={i === b.ratings.length - 1 ? `Gauge pressure in bar, from ASME B16.5. ${b.ratingNote}` : undefined} />
            </React.Fragment>
          ))}
        </>
      ),
    },
    {
      id: 'strength', title: 'Strength and chemistry',
      body: (
        <>
          <Tbl label={`Strength of ${b.name} flanges`} head={['Property', ...b.strengthHead]} rows={b.strength} note={`Minimums of ${m.governingStandard}. The certificate shows the results of your heat.`} />
          <Tbl label={`Chemical composition of ${b.name}, percent by weight`} head={['Element', ...(m.chemistryHead || b.strengthHead)]} rows={chemistryRows(m, two && !m.chemistryHead)} note="Percent by weight." />
        </>
      ),
    },
    {
      id: 'equivalent', title: `Equivalent grades of ${b.name}`,
      body: (
        <>
          <Tbl label={`Equivalent grades of ${b.name}`} head={b.equivalents.head} rows={b.equivalents.rows} note="Equivalent means close, not the same. Order the grade on your drawing. If you can accept another one, write that in the enquiry." />
          {b.equivalents.after && <P>{b.equivalents.after}</P>}
        </>
      ),
    },
    { id: 'uses', title: `Where ${b.name} flanges are used`, body: <Ticks items={m.applications} /> },
    ...(m.sections || []).map((s, i) => ({
      id: `note-${i + 1}`, title: s.h2,
      body: <>{(s.paras || []).map((p) => <P key={p}>{p}</P>)}{s.list && <Ticks items={s.list} />}</>,
    })),
    {
      id: 'order', title: `How to order ${b.name} flanges`,
      body: (
        <>
          <P>Copy this text, change the lines to your job and send it. You can attach your list or drawing to the form.</P>
          <OrderText product={b.product} text={b.order} />
        </>
      ),
    },
  ];

  return (
    <BuyerGuide
      crumbs={[['/products/flanges/', 'Flanges']]}
      crumb={b.name}
      h1={m.h1}
      answer={b.answer}
      quote={quote}
      sections={sections}
      faqs={m.faqs}
      related={m.relatedLinks.map((l) => [l.url, l.title])}
      sources={b.sources.map((s) => MATERIAL_SOURCES[s])}
      checked={['2026-12-31', '31 December 2026']}
      closing={{ title: `Need ${b.name} flanges?`, text: 'Send the type, size, class, face and quantity, or attach your list. The quote is in writing, with a price for each line.' }}
    />
  );
};

export default MaterialPage;
