import React from 'react';

// Client logo strip of the city pages (kept by the owner's decision).
const LOGOS = [
  '/images/1.webp',
  '/images/3.webp',
  '/images/4.webp',
  '/images/5.webp',
  '/images/6.webp',
  '/images/8.webp',
  '/images/9.webp',
  '/images/10.webp',
  '/images/11.svg',
  '/images/12.webp',
  '/images/13.webp',
  '/images/14.webp',
  '/images/15.webp',
  '/images/16.webp',
  '/images/17.webp',
  '/images/19.webp',
  '/images/c2.webp',
  '/images/Adani_2012_logo.webp',
  '/images/air-products-logo.webp',
  '/images/Arcelor_Mittal.svg.webp',
  '/images/BHEL_logo.svg.webp',
  '/images/bhilosa.webp',
  '/images/deccan.webp',
  '/images/deepak-chem-tech.webp',
  '/images/DESMET.jpg.webp',
  '/images/gardner-denver.webp',
  '/images/gnfc.webp',
  '/images/godrej-logo.jpg.webp',
  '/images/gujrat-state-fertilizers.webp',
  '/images/Hindustan-Petroleum.webp',
  '/images/indian-oil.jpg.webp',
  '/images/isrro.jpg.webp',
  '/images/jindal-steel.webp',
  '/images/jsw.webp',
  '/images/larsen.webp',
  '/images/linde.webp',
  '/images/nrl-og-logo.webp',
  '/images/ongc.webp',
  '/images/paharpur.webp',
  '/images/pidilite-logo.jpg.webp',
  '/images/Praj.jpg.webp',
  '/images/Shree_Renuka_Sugars.jpg.webp',
  '/images/tata-steel.jpg.webp',
  '/images/thyssenkurpp.webp',
  '/images/upl.webp',
  '/images/wipro-logo-300x300.webp',
];

const altText = (logoPath) => {
  const filename = logoPath.split('/').pop().split('.')[0];
  let name = filename
    .replace(/[-_]logo/gi, '')
    .replace(/_\d+/g, '')
    .replace(/-\d+x\d+/g, '')
    .replace(/[_-]/g, ' ');
  name = name.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  
  if (name === "Bhel") return "BHEL";
  if (name === "Isrro") return "ISRO";
  if (name === "Gnfc") return "GNFC";
  if (name === "Ongc") return "ONGC";
  if (name === "Upl") return "UPL";
  if (name === "Jsw") return "JSW";
  
  if (/^\d+$/.test(name)) {
    return "Industrial Partner";
  }
  return name;
};

const Row = ({ hidden }) => (
  <div className="flex gap-20 px-12 items-center" aria-hidden={hidden || undefined}>
    {LOGOS.map((logo) => (
      <div key={logo} className="flex-shrink-0 w-36 h-24 flex items-center justify-center">
        <img
          src={logo}
          alt={hidden ? '' : `${altText(logo)} logo`}
          loading="lazy"
          className="max-w-full max-h-full object-contain filter grayscale hover:grayscale-0 transition-all duration-300"
        />
      </div>
    ))}
  </div>
);

const ClientLogos = () => (
  <div data-screen-only className="relative w-full overflow-hidden">
    <style>
      {`
        @keyframes infinite-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-infinite-scroll { animation: infinite-scroll 35s linear infinite; }
        .animate-infinite-scroll:hover { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) { .animate-infinite-scroll { animation: none; } }
      `}
    </style>
    {/* The second row is a copy, so the strip can loop without a gap. */}
    <div className="flex w-max animate-infinite-scroll">
      <Row />
      <Row hidden />
    </div>
  </div>
);

export default ClientLogos;
