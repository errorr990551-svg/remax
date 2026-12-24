import React from 'react';
import BuyerGuide, { A, P, Tbl, Ticks, Steps, OrderText } from '../components/common/BuyerGuide.jsx';
import ClientLogos from '../components/common/ClientLogos.jsx';
import { rich } from '../components/common/richText.js';
import { INDIA_STATES } from '../data/indiaStates.js';

// Page of an Indian city with researched notes (data/cityNotes/, see index.js there for the fields).
// The title and description stay in data/marketAreaMeta.js. No price or contact detail goes in the notes (CLAUDE.md).

const CHECKED = ['2026-12-25', '25 December 2026'];
const cells = (rows) => rows.map((r) => r.map(rich));

const Section = ({ sec }) => (
  <>
    {(sec.paras || []).map((p) => <P key={p}>{rich(p)}</P>)}
    {sec.table && <Tbl label={sec.title} head={sec.table.head} rows={cells(sec.table.rows)} note={sec.table.note} />}
    {sec.list && <Ticks items={sec.list.map(rich)} />}
    {sec.steps && <Steps items={sec.steps.map(rich)} />}
    {sec.after && <P>{rich(sec.after)}</P>}
  </>
);

const CityGuide = ({ slug, data }) => {
  const { notes } = data;
  const state = INDIA_STATES.find((s) => s.cities.some((c) => c.path === `/${slug}/`));
  const product = `Flanges for ${data.city}`;

  const sections = [
    {
      id: 'buyers',
      title: notes.buyers.title,
      body: (
        <>
          {notes.buyers.intro && <P>{rich(notes.buyers.intro)}</P>}
          <Tbl label={notes.buyers.title} head={notes.buyers.head} rows={cells(notes.buyers.rows)} note={notes.buyers.note} />
          {notes.buyers.after && <P>{rich(notes.buyers.after)}</P>}
        </>
      ),
    },
    ...notes.sections.map((sec, i) => ({ id: `guide-${i + 1}`, title: sec.title, body: <Section sec={sec} /> })),
    {
      id: 'weights',
      title: notes.lot.title,
      body: (
        <>
          {notes.lot.intro && <P>{rich(notes.lot.intro)}</P>}
          <Tbl label={notes.lot.title} head={['Line', 'Pieces', 'kg each', 'kg']} rows={notes.lot.rows} note="Worked out from the dimensions in the standard. The packing list has the real weights." />
          <P>{rich(notes.lot.text)}</P>
        </>
      ),
    },
    {
      id: 'delivery',
      title: `From our Mumbai works to ${data.city}`,
      body: (
        <>
          <Tbl label={`Delivery facts for ${data.city}`} head={['Point', 'What to expect']} rows={cells(notes.delivery)} />
          {notes.deliveryNote && <P>{rich(notes.deliveryNote)}</P>}
        </>
      ),
    },
    {
      id: 'order',
      title: 'Order text you can copy',
      body: (
        <>
          <OrderText product={product} text={notes.order} />
          <P>Our works run under an ISO 9001:2015 system. The heat number is stamped on each flange and printed on its EN 10204 3.1 certificate. See <A to="/quality/">how we test</A> and <A to="/certification/">our certificates</A>.</P>
        </>
      ),
    },
    { id: 'clients', title: 'Our clients', body: <ClientLogos /> },
  ];

  return (
    <BuyerGuide
      crumbs={[['/market-area/', 'Market Area'], ...(state?.hubUrl ? [[state.hubUrl, state.name]] : [])]}
      crumb={data.city}
      h1={data.banner.h1}
      answer={notes.answer}
      quote={{ product, message: notes.message, label: 'Get a written quote' }}
      sections={sections}
      faqs={notes.faqs}
      related={notes.related}
      sources={notes.sources}
      checked={CHECKED}
      closing={{ title: `Send your ${data.city} list`, text: notes.closing }}
      schemas={data.schema.map((s) => ({ ...s, url: `https://remaxforge.com/${slug}/` }))}
    />
  );
};

export default CityGuide;
