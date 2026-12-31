import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  ShieldCheck, 
  Clock, 
  ArrowRight, 
  ChevronRight, 
  MapPin, 
  Factory, 
  FileCheck,
  ExternalLink 
} from 'lucide-react';
import { cityStrategyData } from '../data/cityStrategyData.js';
import { INDIA_STATES } from '../data/indiaStates.js';
import useStrategySeo from '../components/common/useStrategySeo.js';
import { QuoteCard } from '../components/common/QuoteSection.jsx';

const MarketAreaIndex = () => {
  const pageData = cityStrategyData['market_area'];
  useStrategySeo(pageData);
  const navigate = useNavigate();

  const scrollToRfq = () => {
    const el = document.getElementById('rfq');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const states = INDIA_STATES;

  return (
    <main className="w-full pt-24 bg-slate-50 font-sans text-slate-800">
      
      {/* 1.0 Breadcrumb */}
      <div className="bg-slate-100 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 text-xs text-slate-600">
              <li>
                <Link to="/" className="hover:text-[#D71920] transition-colors">Home</Link>
              </li>
              <ChevronRight size={12} className="text-slate-400" />
              <li aria-current="page" className="font-bold text-slate-900">
                Areas We Supply
              </li>
            </ol>
          </nav>
        </div>
      </div>

      {/* 2.0 Hero */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 text-white py-14 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-[#D71920]/20 border border-[#D71920]/40 px-3.5 py-1.5 rounded-full text-xs font-bold text-red-200 tracking-wide uppercase mb-6">
            <ShieldCheck size={14} className="text-[#D71920]" />
            National Supply Network · Mumbai Forge Works
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4 tracking-tight">
            {pageData.h1}
          </h1>

          <p className="text-lg sm:text-xl text-slate-300 mb-6 font-medium leading-relaxed">
            Forged flanges made in Mumbai and delivered by road to plants, EPC contractors and fabricators across India.
          </p>

          <p className="text-sm sm:text-base text-slate-400 max-w-2xl mx-auto leading-relaxed mb-8">
            Pick your state to see the industries we supply there, what their piping engineers usually specify, delivery times from our Mumbai works, and required documents. Send your enquiry through any page's form for a line-by-line quote in writing.
          </p>

          <button
            onClick={scrollToRfq}
            className="inline-flex items-center gap-2 bg-[#D71920] hover:bg-[#b5141a] text-white font-bold px-8 py-3.5 rounded-xl shadow-lg transition"
          >
            Request Quotation
            <ArrowRight size={16} />
          </button>
        </div>
      </section>

      {/* 3.0 Trust Strip */}
      <section className="bg-white border-y border-slate-200 py-4 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-y-3 gap-x-6 text-xs text-slate-700">
            <div className="flex items-center gap-2">
              <ShieldCheck size={16} className="text-[#D71920] shrink-0" />
              <span>
                <strong>GSTIN:</strong> 27FFLPP0007K1ZA{' '}
                <a 
                  href="https://services.gst.gov.in/services/searchtp" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-[#D71920] hover:underline inline-flex items-center gap-0.5"
                >
                  (verify on GST portal <ExternalLink size={10} />)
                </a>
              </span>
            </div>
            <div className="flex items-center gap-2">
              <FileCheck size={16} className="text-slate-500 shrink-0" />
              <span>GST-registered since 2020 · Proprietorship led by Vikas Purohit, CEO</span>
            </div>
            <div className="flex items-center gap-2">
              <Factory size={16} className="text-slate-500 shrink-0" />
              <span>Manufacturing Unit: Marine Lines, Mumbai · ISO 9001:2015 QMS</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={16} className="text-slate-500 shrink-0" />
              <span>Written quotes by email · No calls needed</span>
            </div>
          </div>
        </div>
      </section>

      {/* 4.0 State & City Supply Directory */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-[#D71920] block mb-1">
              Select Your Location
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-3">
              Choose Your State or City
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Explore local project requirements, standard specifications, delivery corridors, and pricing guidance.
            </p>
          </div>

          {/* Quick City Selector Bar */}
          <div data-screen-only className="bg-slate-50 border border-slate-200 rounded-2xl p-5 sm:p-6 mb-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-red-100 text-[#D71920] flex items-center justify-center shrink-0">
                <MapPin size={22} />
              </div>
              <div>
                <h3 className="font-extrabold text-slate-900 text-base">Quick City / Hub Selector</h3>
                <p className="text-xs text-slate-500">Jump directly to dedicated city supply specifications, local transit times & prices</p>
              </div>
            </div>
            <div className="w-full md:w-80 shrink-0">
              <select
                aria-label="Select City or State Hub"
                onChange={(e) => {
                  if (e.target.value) navigate(e.target.value);
                }}
                defaultValue=""
                className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#D71920] cursor-pointer shadow-sm"
              >
                <option value="" disabled>-- Select City / State Hub --</option>
                <optgroup label="Andhra Pradesh (Active Hubs & Cities)">
                  <option value="/market-area/andhra-pradesh/">All Andhra Pradesh Hub</option>
                  <option value="/visakhapatnam/">Visakhapatnam (Vizag Port & RINL)</option>
                  <option value="/vijayawada/">Vijayawada (Amaravati & NTTPS)</option>
                  <option value="/guntur/">Guntur (Agro & Cold Storage)</option>
                  <option value="/nellore/">Nellore (Krishnapatnam & BPCL)</option>
                  <option value="/kurnool/">Kurnool (Pinnapuram & HNSS)</option>
                </optgroup>
                <optgroup label="Arunachal Pradesh (Active Hub & Cities)">
                  <option value="/market-area/arunachal-pradesh/">All Arunachal Pradesh Hub</option>
                  <option value="/itanagar/">Itanagar (Capital Complex)</option>
                </optgroup>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {states.map((st, idx) => (
              <div 
                key={idx}
                className="bg-slate-50 rounded-xl p-6 border border-slate-200 shadow-sm hover:border-[#D71920] transition duration-300"
              >
                <div className="flex items-center justify-between border-b border-slate-200 pb-3 mb-4">
                  <div className="flex items-center gap-2">
                    <MapPin size={18} className="text-[#D71920]" />
                    <h3 className="font-extrabold text-base text-slate-900">
                      {st.name}
                    </h3>
                  </div>
                  {st.hubUrl && (
                    <Link 
                      to={st.hubUrl}
                      className="text-xs font-bold text-[#D71920] hover:underline inline-flex items-center gap-0.5"
                    >
                      State Hub <ChevronRight size={12} />
                    </Link>
                  )}
                </div>

                <div className="space-y-2">
                  <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                    Cities & Industrial Zones:
                  </div>
                  {/* Towns without their own page link to the state page */}
                  <div className="flex flex-wrap gap-2">
                    {st.cities.map((ct, cIdx) => (
                      <Link
                        key={cIdx}
                        to={ct.path ?? st.hubUrl}
                        className="text-xs bg-white border border-slate-200 hover:border-[#D71920] hover:text-[#D71920] px-3 py-1.5 rounded-lg transition font-medium text-slate-700"
                      >
                        {ct.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-8 text-sm sm:text-base text-slate-700">
            Buying wear plate for a site in Delhi, Haryana or the rest of NCR? See{' '}
            <Link to="/product-details/hardox-plate-delhi-ncr/" className="font-semibold text-[#D71920] underline underline-offset-2">Hardox plate for Delhi NCR</Link>, or <Link to="/product-details/hardox-plate-faridabad/" className="font-semibold text-[#D71920] underline underline-offset-2">Hardox plate for Faridabad</Link> if you build machines there.
          </p>
        </div>
      </section>

      {/* 11.0 Request a Quote - Full RFQ */}
      <section className="py-16 bg-slate-100 border-b border-slate-200">

        {/* Buying from Mumbai: transit, documents, pricing */}
        <div className="bg-white rounded-2xl border border-slate-200 p-8 md:p-12 shadow-sm mb-12">
          <h2 className="text-2xl md:text-3xl font-extrabold text-[#0F172A] border-l-4 border-[#D71920] pl-3 mb-3">
            Buying Flanges from Mumbai for an Indian Plant
          </h2>
          <p className="text-slate-600 text-sm md:text-base font-medium mb-8 max-w-4xl">
            Every city page on this site is served from the same ISO 9001:2015 works in Mumbai. What changes from state to state is the road transit time and the industries that buy. Here is what to expect wherever your plant is.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">Road transit from Mumbai</h3>
              <ul className="text-sm text-slate-600 space-y-1.5">
                <li>Maharashtra, Gujarat: 1–2 days</li>
                <li>Karnataka, Telangana, MP, Rajasthan: 2–3 days</li>
                <li>Tamil Nadu, AP, Punjab, UP, Chhattisgarh: 3–4 days</li>
                <li>Kerala, Bihar, Jharkhand, Odisha, HP, Uttarakhand: 4–5 days</li>
                <li>West Bengal, Sikkim: 5–7 days; Northeast states: 7–10 days</li>
              </ul>
              <p className="text-xs text-slate-500 mt-3">Ex-stock items leave the warehouse within 24–48 hours of order confirmation.</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">Documents with every dispatch</h3>
              <ul className="text-sm text-slate-600 space-y-1.5">
                <li>GST tax invoice and e-way bill</li>
                <li>EN 10204 3.1 mill test certificate per heat</li>
                <li>Dimensional and visual inspection report</li>
                <li>PMI report for alloy and stainless lots</li>
                <li>For steam lines under the Indian Boiler Regulations: write IBR on the enquiry, and the quote confirms the form</li>
                <li>Third-party inspection release note when your PO specifies it</li>
              </ul>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">How prices are quoted</h3>
              <ul className="text-sm text-slate-600 space-y-1.5">
                <li>Per line, in writing, against your BOQ or drawing</li>
                <li>Ex-works Mumbai or delivered to your site, as you prefer</li>
                <li>Valid for the period stated on the quote; raw material is booked on order</li>
                <li>Same unit price for one city or another; only freight differs</li>
              </ul>
              <p className="text-xs text-slate-500 mt-3">Plants and EPC contractors can audit the works in person or by video call before the first order.</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 items-center">
            <span className="text-sm font-bold text-slate-700 mr-2">Most-requested city pages:</span>
            {[['Mumbai','/mumbai/'],['Pune','/pune/'],['Ahmedabad','/ahmedabad/'],['Vadodara','/vadodara/'],['Surat','/surat/'],['Chennai','/chennai/'],['Hyderabad','/hyderabad/'],['Bengaluru','/bengaluru/'],['Visakhapatnam','/visakhapatnam/'],['Kolkata','/kolkata/'],['Ghaziabad','/ghaziabad/'],['Jamshedpur','/jamshedpur/']].map(([n,u]) => (
              <Link key={u} to={u} className="text-xs font-semibold bg-slate-50 hover:bg-red-50 text-slate-700 hover:text-[#D71920] border border-slate-200 hover:border-red-200 px-3 py-1.5 rounded-lg transition">{n}</Link>
            ))}
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-[#D71920] block mb-1">
              National Sourcing
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 mb-3">
              Request a Written Quote
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              A quote-ready enquiry lists: flange type · nominal size (NPS or DN) · pressure class or PN · facing (RF, FF or RTJ) · material specification and grade · bore or schedule for weld neck flanges · quantity · delivery location · testing and certificate needs (NACE, impact test, EN 10204 3.1/3.2, third-party inspection). Upload a BOQ or drawing and we will read it for you.
            </p>
          </div>

          <QuoteCard anchor="rfq" id="city_page_form" title="" className="mx-auto max-w-2xl" />
        </div>
      </section>

      {/* 14.0 Final CTA Band */}
      <section className="py-12 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-extrabold mb-3">
            Looking for Certified Forged Flanges Across India?
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto mb-6 leading-relaxed">
            Send your requirement — we reply in writing. Fill the form or upload your BOQ; you get a written quote within 30 minutes. No phone calls needed — everything is in writing.
          </p>
          <button
            onClick={scrollToRfq}
            className="inline-flex items-center gap-2 bg-[#D71920] hover:bg-[#b5141a] text-white font-bold px-8 py-4 rounded-xl text-base shadow-xl transition transform hover:-translate-y-0.5"
          >
            Get a Written Quote
            <ArrowRight size={18} />
          </button>
        </div>
      </section>

    </main>
  );
};

export default MarketAreaIndex;
