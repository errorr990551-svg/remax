// Buyer notes for the flange pages that share CommercialFlangePage.jsx, one entry per page address:
//   facts: [[label, value]]                       the "At a glance" table
//   table, rings, ratings, alloySaving, custom    the figures shown in components/products/flanges/FlangeFigures.jsx
//   after: the paragraph under the figures        bulk: [heading, [paragraphs]]
//   order: enquiry text to copy                   check: what to look at when the flanges arrive
//   faqs: extra questions, shown after the ones in flangeApplicationContent.js
//   src: keys from sources.js
import weldNeck from './weldNeck.js';
import slipSocketThreaded from './slipSocketThreaded.js';
import blind from './blind.js';
import spectacleLap from './spectacleLap.js';
import classesFaces from './classesFaces.js';
import places from './places.js';
import compare from './compare.js';

export const flangeNotes = { ...weldNeck, ...slipSocketThreaded, ...blind, ...spectacleLap, ...classesFaces, ...places, ...compare };
