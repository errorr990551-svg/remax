import React from 'react';
import { Link } from 'react-router-dom';
import { flangeVariantLinks } from '../../../data/flangeVariantLinks.js';

// Links from a flange type page to its industry and grade pages (data: flangeVariantLinks.js).
const FlangeVariantLinks = ({ slug }) => {
  const data = flangeVariantLinks[slug];
  if (!data) return null;
  return (
    <div className="mb-10">
      <h3 className="text-lg font-bold text-slate-800 mb-4">{data.heading}</h3>
      <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {data.links.map(([to, label, note]) => (
          <li key={to} className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-sm">
            <Link to={to} className="font-bold text-[#B91C1C] hover:underline">{label}</Link>
            <p className="mt-1 text-slate-600 leading-relaxed">{note}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FlangeVariantLinks;
