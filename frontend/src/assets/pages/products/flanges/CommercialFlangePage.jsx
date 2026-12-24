import React from 'react';
import { useLocation } from 'react-router-dom';
import { Play } from 'lucide-react';
import BuyerGuide, { A, P, Tbl, Ticks, OrderText } from '../../../components/common/BuyerGuide.jsx';
import { figureSection } from '../../../components/products/flanges/FlangeFigures.jsx';
import SpectacleBlindVideo from '../../../components/products/flanges/SpectacleBlindVideo.jsx';
import { flangeApplicationContent } from '../../../data/flangeApplicationContent.js';
import { flangeNotes } from '../../../data/flangeNotes/index.js';
import flangeSources from '../../../data/flangeNotes/sources.js';

// One template for the flange pages listed in data/newFlangePagesData.js.
// The written sections and FAQs are in flangeApplicationContent.js and flangeProductContent.js,
// the facts, tables, order text and arrival checks in data/flangeNotes/ (see index.js there).
// No price, stock or contact detail goes in any of them (CLAUDE.md).

const CHECKED = ['2026-12-25', '25 December 2026'];

const LIST_MESSAGE = 'One line per item: type, size, class, facing, schedule, grade, quantity.\n1. \n2. \n3. \nCertificate: EN 10204 3.1\nDelivery town and PIN: \nNeeded by: ';

const Written = ({ sec }) => (
  <>
    {sec.table && <Tbl label={sec.h2} head={sec.table.head} rows={sec.table.rows} />}
    {(sec.paras || []).map((p) => <P key={p}>{p}</P>)}
    {sec.list && <Ticks items={sec.list} />}
    {sec.videoLink && (
      <p>
        <a href={sec.videoLink[0]} className="inline-flex items-center gap-2 font-bold text-[#B3141A] hover:underline"><Play size={16} fill="currentColor" aria-hidden="true" /> {sec.videoLink[1]}</a>
      </p>
    )}
    {/* The player breaks out of a wide card; this padding stops it at the edge of the screen on a phone. */}
    {sec.video && <div className="px-4 pt-4 md:px-0"><SpectacleBlindVideo stepsLink /></div>}
  </>
);

const CommercialFlangePage = () => {
  const { pathname } = useLocation();
  const path = pathname.endsWith('/') ? pathname : `${pathname}/`;
  const content = flangeApplicationContent[path];
  const notes = flangeNotes[path];
  const { h1 } = notes;
  const figures = figureSection(notes);
  const [bulkTitle, bulkParas] = notes.bulk;

  const sections = [
    { id: 'glance', title: 'At a glance', body: <Tbl label={`${h1}: key facts`} head={['Point', 'What to know']} rows={notes.facts} /> },
    ...content.sections.map((sec, i) => ({ id: `guide-${i + 1}`, title: sec.h2, body: <Written sec={sec} /> })),
    ...(figures ? [figures] : []),
    {
      id: 'bulk',
      title: bulkTitle,
      body: (
        <>
          {bulkParas.map((p) => <P key={p}>{p}</P>)}
          <P>Several sizes on one order? <A to="/products/flanges/bulk-flange-orders/">Build a flange list</A> and see the total weight as you add lines.</P>
        </>
      ),
    },
    {
      id: 'order',
      title: 'Order text you can copy',
      body: (
        <>
          <OrderText product={h1} text={notes.order} />
          <P>We make flanges in Mumbai under an ISO 9001:2015 system. The heat number is stamped on each flange and printed on its EN 10204 3.1 certificate. See <A to="/quality/">how we test</A> and <A to="/certification/">our certificates</A>.</P>
        </>
      ),
    },
    { id: 'arrival', title: 'When the flanges arrive', body: <Ticks items={notes.check} /> },
  ];

  return (
    <BuyerGuide
      crumbs={path.startsWith('/blogs/') ? [['/blogs/', 'Blogs']] : path.startsWith('/about/') ? [] : [['/products/flanges/', 'Flanges']]}
      crumb={h1}
      h1={h1}
      answer={notes.answer || content.intro}
      quote={{ product: h1, message: LIST_MESSAGE, label: 'Get a written quote' }}
      sections={sections}
      faqs={[...content.faqs, ...(notes.faqs || [])]}
      related={content.related}
      sources={notes.src.map((key) => flangeSources[key])}
      checked={CHECKED}
      closing={{ title: 'Send us your flange list', text: 'Give the type, size, class, facing, schedule, grade and quantity, one line per item. You get a written price for each line.' }}
    />
  );
};

export default CommercialFlangePage;
