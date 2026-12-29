import React from 'react';
import { Link } from 'react-router-dom';
import { flangeVariantLinks, flangeStandardLinks } from '../../../data/flangeVariantLinks.js';

const LinkCards = ({ links, cols = 'lg:grid-cols-3' }) => (
  <ul className={`grid grid-cols-1 md:grid-cols-2 ${cols} gap-4`}>
    {links.map(([to, label, note]) => (
      <li key={to} className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-sm">
        <Link to={to} className="font-bold text-[#B91C1C] hover:underline">{label}</Link>
        <p className="mt-1 text-slate-600 leading-relaxed">{note}</p>
      </li>
    ))}
  </ul>
);

// Size charts for PN, JIS and BS 10 flanges. main: a section of its own (h2) on the flanges page.
export const FlangeStandardLinks = ({ main = false }) => {
  const Heading = main ? 'h2' : 'h3';
  return (
    <div className={main ? 'mb-16' : 'mb-10'}>
      <Heading className={main ? 'text-2xl font-bold text-slate-900 mb-2' : 'text-lg font-bold text-slate-800 mb-1'}>Flange sizes to DIN, EN, JIS and BS</Heading>
      <p className={`mb-4 text-slate-600 ${main ? '' : 'text-sm'}`}>For a pump, valve or line that is not drilled to ASME. Every size chart has a quote button.</p>
      <LinkCards links={flangeStandardLinks} cols="lg:grid-cols-4" />
    </div>
  );
};

// Links from a flange type page to its industry and grade pages (data: flangeVariantLinks.js), then to the size charts.
const FlangeVariantLinks = ({ slug }) => {
  const data = flangeVariantLinks[slug];
  if (!data) return null;
  return (
    <>
      <div className="mb-10">
        <h3 className="text-lg font-bold text-slate-800 mb-4">{data.heading}</h3>
        <LinkCards links={data.links} />
      </div>
      <FlangeStandardLinks />
    </>
  );
};

export default FlangeVariantLinks;
