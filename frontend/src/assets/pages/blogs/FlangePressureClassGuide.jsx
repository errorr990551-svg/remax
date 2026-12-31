import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ChevronRight, Clock, User } from 'lucide-react';
import MetaTags from '../../components/common/MetaTags.jsx';
import PageGuide from '../../components/common/PageGuide.jsx';
import HeroQuote from '../../components/common/HeroQuote.jsx';
import { A, H3, P, QuoteButton, Tbl } from '../../components/common/BuyerGuide.jsx';
import { CLASSES, PT } from '../../data/flangeTools.js';

// Ratings come from the same ASME B16.5 tables as the rating checker. The first row covers -29 to 38 °C (-20 to 100 °F).
const pick = (list, temp, first) => (temp === first ? list[0] : list.find((r) => r[0] === temp)).slice(1);
const bar = (group, c) => pick(PT[group].bar, c, 38).map((v) => v.toFixed(1));
const psi = (group, f) => pick(PT[group].psi, f, 100);
const BAR_TEMPS = [38, 50, 100, 150, 200, 250, 300, 350, 400];
const PSI_TEMPS = [100, 200, 300, 400, 500, 600, 700, 750, 800];

// Class: [name in ISO 7005-1, EN 1092-1 flange with the nearest pressure]
const PN = {
  150: ['PN 20', 'PN 16 or PN 25'], 300: ['PN 50', 'PN 40 or PN 63'], 400: ['-', 'PN 63'], 600: ['PN 110', 'PN 100'],
  900: ['PN 150', 'PN 160'], 1500: ['PN 260', 'PN 250'], 2500: ['PN 420', 'PN 400'],
};

const USES = [
  [150, 'It is the usual class for cooling water, air, low-pressure steam and tank connections. It loses the most with heat: a line at 16 bar and 200 °C already needs Class 300.'],
  [300, 'It is common on steam, hot oil and refinery lines. Many plants use it as the lowest class for hydrocarbons, because the flange is stiffer and the joint stays tight more easily.'],
  [600, 'It is used for high-pressure steam, gas transmission and boiler feed water. Slip-on flanges are still made in this class, but most specifications ask for weld neck.'],
  [900, 'In NPS 1/2 to 2-1/2 there is no separate Class 900 flange: B16.5 uses the Class 1500 dimensions, so order Class 1500 in those sizes. Ring joint (RTJ) faces become common from here on.'],
  [1500, 'It is used on wellhead lines, hydrocrackers and high-pressure boilers. Slip-on and threaded flanges stop at NPS 2-1/2 in this class, so larger sizes are weld neck or blind.'],
  [2500, 'It is the highest class in ASME B16.5 and stops at NPS 12. There are no slip-on or socket weld flanges in Class 2500. Order weld neck or blind, usually with an RTJ face.'],
];

const H2 = ({ id, children }) => <h2 id={id} className="text-2xl font-bold text-[#0F172A] pt-6 pb-2 border-b border-slate-200 scroll-mt-28">{children}</h2>;

const RatingBar = ({ group, name }) => (
  <Tbl
    narrow
    label={`ASME B16.5 pressure ratings in bar for ${name} by temperature`}
    head={[name, ...CLASSES.map((c) => `Class ${c}`)]}
    rows={BAR_TEMPS.map((c) => [c === 38 ? '-29 to 38 °C' : `${c} °C`, ...bar(group, c)])}
    note={`Ratings in bar, ASME B16.5 material group ${group}.`}
  />
);

const FlangePressureClassGuide = () => {
  return (
    <div className="min-h-screen bg-slate-50 pt-20 font-sans">
      <MetaTags 
        title="Flange Pressure Rating Chart: Class 150 to 2500 in Bar, PSI"
        description="How many bar is Class 150, 300, 600, 900, 1500 or 2500? Pressure in bar and psi from 38 to 400 °C for carbon and stainless flanges, and the nearest PN."
        keywords="Flange pressure classes, ASME B16.5 pressure ratings, Class 150 vs Class 300, 600# flange pressure limit, flange pressure temperature derating"
      />
      
      {/* Breadcrumb Header */}
      <div className="bg-[#0F172A] text-white py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-sm text-slate-400 mb-6">
            <Link to="/" aria-label="Home" className="hover:text-[#D71920] transition-colors"><Home size={14} aria-hidden="true" /></Link>
            <ChevronRight size={14} />
            <Link to="/blogs/" className="hover:text-[#D71920] transition-colors">Blogs</Link>
            <ChevronRight size={14} />
            <span className="text-[#f87171] font-medium truncate">Flange Pressure Class Guide</span>
          </div>
          <div className="inline-block bg-[#D71920] text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-4">
            ASME B16.5 Engineering Reference
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight mb-6">
            Flange Pressure Class Guide: Class 150 to 2500 Ratings in Bar and PSI
          </h1>
          <div className="flex flex-wrap items-center gap-6 text-sm text-slate-300">
            <span className="flex items-center gap-2"><User size={16} className="text-[#D71920]" /> Remax Forge Piping Applications Group</span>
            <span className="flex items-center gap-2"><Clock size={16} className="text-[#D71920]" /> ASME B16.5</span>
          </div>
          <HeroQuote className="mt-6 hidden lg:flex" />
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-12">
          
          <div className="space-y-5 text-slate-700 leading-relaxed">
            <P>
              <strong>The class number is not the pressure.</strong> A Class 300 flange in A105 carbon steel is rated at 51.1 bar (740 psi) up to 38 °C, and the rating falls as the line gets hotter. The rating also depends on the material. The tables below come from ASME B16.5 and cover flanges from NPS 1/2 to 24.
            </P>

            <H2 id="chart">Flange class to bar, psi and PN</H2>
            <Tbl
              label="Flange pressure class in bar and psi at 38 °C with PN equivalent"
              head={['Class', 'Bar at 38 °C (A105)', 'PSI at 100 °F (A105)', 'Bar at 38 °C (F316)', 'PN name in ISO 7005-1', 'Closest EN 1092-1 flange']}
              rows={CLASSES.map((c, i) => [`Class ${c}`, bar('1.1', 38)[i], psi('1.1', 100)[i].toLocaleString('en-US'), bar('2.2', 38)[i], PN[c][0], PN[c][1]])}
              note="PN 20, 50, 110, 150, 260 and 420 are only other names for the ASME classes. Flanges with an EN 1092-1 PN number have different bolt holes and do not bolt to an ASME flange."
            />
            <QuoteButton product="ASME B16.5 Flanges" message="Flanges to ASME B16.5: class __, size NPS __, type __, grade __, facing RF / RTJ, qty __. Design pressure __ bar at __ °C" label="Get a quote for flanges" />

            <H2 id="bar">Pressure rating in bar by temperature: A105 carbon steel</H2>
            <P>These values also apply to A350 LF2, the usual low-temperature carbon steel. Values between two temperatures may be read in a straight line.</P>
            <RatingBar group="1.1" name="A105 carbon steel" />

            <H2 id="psi">Pressure rating in psi by temperature: A105 carbon steel</H2>
            <Tbl
              narrow
              label="ASME B16.5 pressure ratings in psi for A105 carbon steel by temperature"
              head={['Temperature', ...CLASSES.map((c) => `Class ${c}`)]}
              rows={PSI_TEMPS.map((f) => [f === 100 ? 'up to 100 °F (38 °C)' : `${f} °F (${Math.round((f - 32) / 1.8)} °C)`, ...psi('1.1', f).map((v) => v.toLocaleString('en-US'))])}
              note="Ratings in psi. A105 is allowed above 800 °F (425 °C) but not recommended for long use there, because the steel can turn brittle as graphite forms."
            />

            <H2 id="stainless">Pressure rating in bar: stainless steel 316 and 316L</H2>
            <P><strong>Stainless flanges are rated lower than carbon steel for most of the range, and 316L lower again.</strong> At 200 °C a Class 300 flange holds 43.8 bar in A105, 35.7 bar in F316 and 29.2 bar in F316L. If you change a line from carbon steel to 316L, check the class again.</P>
            <RatingBar group="2.2" name="F316 stainless steel" />
            <RatingBar group="2.3" name="F316L and F304L stainless steel" />
            <P>For F304, F321, F347, duplex or alloy steel, use the <A to="/tech-info/flange-pressure-temperature-rating/">flange rating checker</A>. Enter the grade, the temperature and the pressure, and it shows the class you need.</P>

            <H2 id="classes">What each class is used for</H2>
            {USES.map(([c, use]) => {
              const i = CLASSES.indexOf(c);
              return (
                <React.Fragment key={c}>
                  <H3>{`Class ${c} pressure rating in bar`}</H3>
                  <P>
                    <strong>{`Class ${c} is rated at ${bar('1.1', 38)[i]} bar (${psi('1.1', 100)[i].toLocaleString('en-US')} psi) in A105 up to 38 °C, ${bar('1.1', 200)[i]} bar at 200 °C and ${bar('1.1', 400)[i]} bar at 400 °C.`}</strong> {use}
                  </P>
                </React.Fragment>
              );
            })}

            <H2 id="test">What pressure is used for the hydro test?</H2>
            <P><strong>ASME B16.5 does not require loose flanges to be pressure tested by the maker.</strong> They are tested later, together with the pipe, when the finished line is hydro tested. B16.5 limits that test to 1.5 times the rating at 38 °C, rounded up to the next 1 bar or 25 psi. The 2025 edition raises the limit to 1.6 times, so check which edition your project names.</P>
            <Tbl
              label="Highest hydro test pressure for flanged joints at 1.5 times the A105 rating"
              head={['Class', 'Test limit in bar', 'Test limit in psi']}
              rows={CLASSES.map((c, i) => [`Class ${c}`, Math.ceil(bar('1.1', 38)[i] * 1.5 - 1e-6), (Math.ceil(psi('1.1', 100)[i] * 1.5 / 25 - 1e-6) * 25).toLocaleString('en-US')])}
              note="For A105 flanges, worked out from the ratings above with the 1.5 times rule of the 2013 to 2020 editions. Your piping code sets the actual test pressure of the line."
            />

            <PageGuide path="/blogs/flange-pressure-class-guide/" bare />

            <div className="rounded-xl bg-[#0F172A] p-6 text-white sm:p-8">
              <h2 className="text-2xl font-bold mb-3">Send the pressure and temperature with your list</h2>
              <p className="text-slate-300 mb-5 max-w-2xl">
                We make forged flanges in Class 150 to 2500 with EN 10204 3.1 certificates. If you give the design pressure and temperature of the line, we can check the class against the grade before we quote.
              </p>
              <QuoteButton product="Forged Flanges" message="Flanges: class __, size NPS __, type __, grade __, facing __, qty __. Design pressure __ bar at __ °C" label="Send your flange list" />
              <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
                <Link to="/products/flanges/" className="underline underline-offset-2 hover:text-red-300">All flange types</Link>
                <Link to="/tech-info/dimensions/" className="underline underline-offset-2 hover:text-red-300">Flange dimensions chart</Link>
                <Link to="/tech-info/flange-pressure-temperature-rating/" className="underline underline-offset-2 hover:text-red-300">Rating checker</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlangePressureClassGuide;
