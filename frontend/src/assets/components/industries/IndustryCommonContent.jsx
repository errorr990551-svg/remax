import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, CheckCircle, ArrowRight, Building2, Send } from 'lucide-react';

const IndustryCommonContent = ({ industry }) => {
  return (
    <div className="space-y-12">
      {/* Sector Overview */}
      <section className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">Industry Sector Overview</h2>
        <p className="text-slate-600 leading-relaxed">{industry.overview}</p>
      </section>

      {industry.sections && industry.sections.map((sec) => (
        <section key={sec.title} className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">{sec.title}</h2>
          {sec.body.map((t, i) => <p key={i} className="text-slate-600 leading-relaxed mb-3">{t}</p>)}
        </section>
      ))}

      {/* Operating Challenges */}
      <section className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">Critical Operating Challenges & Design Constraints</h2>
        <div className="space-y-3">
          {industry.challenges.map((c, idx) => (
            <div key={idx} className="flex items-start gap-3 p-4 bg-red-50/40 rounded-xl border border-red-100">
              <ShieldCheck className="w-5 h-5 text-[#D71920] shrink-0 mt-0.5" />
              <span className="text-slate-800 text-sm font-medium">{c}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Recommended Materials Matrix */}
      <section className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">Recommended Material Grade Selection Matrix</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-700">
            <thead className="bg-slate-100 text-xs font-bold text-slate-900 uppercase">
              <tr>
                <th className="p-3">Material Grade</th>
                <th className="p-3">Specific Application & Fluid Service</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {industry.recommendedMaterials.map((row, idx) => (
                <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}>
                  <td className="p-3 font-bold text-[#D71920]">{row.grade}</td>
                  <td className="p-3 font-medium text-slate-800">{row.usage}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Recommended Flange Configurations */}
      <section className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">Recommended Flange Types</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {industry.recommendedFlanges.map((flange, idx) => (
            <div key={idx} className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-center font-semibold text-slate-800 text-sm">
              {flange}
            </div>
          ))}
        </div>
      </section>

      {/* Engineering, QA & Project Compliance Specifications (Fixes M7 Thin Content) */}
      <section className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">Quality Assurance, Testing & Specification Compliance</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-slate-600 text-sm leading-relaxed">
          <div className="space-y-3">
            <h3 className="text-base font-bold text-slate-900">Material Traceability & Metallurgical Testing</h3>
            <p>
              Every flange manufactured for {industry.name} is forged from 100% prime tested steel billets with complete melt-heat traceability. Remax Forge performs Spectro chemical analysis, tensile testing, yield strength verification, elongation measurement, and Brinell or Vickers hardness checks according to ASTM A105, A182, A350, and ASME Section II standards.
            </p>
            <p>
              For critical fluid handling and high-pressure duties, we execute Positive Material Identification (PMI) testing using calibrated XRF analyzers, Charpy V-notch impact testing at design minimum temperatures (down to -46°C for A350 LF2 or cryogenic conditions for austenitic alloys), and grain size examination compliant with ASTM E112.
            </p>
          </div>
          <div className="space-y-3">
            <h3 className="text-base font-bold text-slate-900">Hydrostatic, NDT & Third-Party Inspection</h3>
            <p>
              Non-destructive examination (NDE) procedures including 100% Ultrasonic Testing (UT) for internal defect detection, Liquid Penetrant Inspection (LPI), and Magnetic Particle Inspection (MPI) are conducted per ASME Section V specifications.
            </p>
            <p>
              Every dispatch is accompanied by an EN 10204 Type 3.1 Mill Test Certificate (MTC) detailing complete chemical, mechanical, and heat-treatment batch records. Independent third-party inspection (TPI) by global authorities including Lloyd&apos;s Register, Bureau Veritas, DNV-GL, TÜV, and SGS is routinely facilitated upon project requisition.
            </p>
          </div>
        </div>
      </section>

      {/* Reciprocal Links */}
      {industry.relatedLinks && (
        <section className="bg-slate-900 text-white p-6 md:p-8 rounded-2xl">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Building2 className="w-5 h-5 text-[#D71920]" /> Recommended Material & Product Guides
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {industry.relatedLinks.map((link, idx) => (
              <Link
                key={idx}
                to={link.url}
                className="flex items-center justify-between p-3 bg-slate-800 hover:bg-slate-700 rounded-xl transition-colors text-sm font-medium text-slate-200"
              >
                <span>{link.title}</span>
                <ArrowRight className="w-4 h-4 text-[#D71920]" />
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Industry FAQs */}
      <section className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-900 mb-6">Industry FAQs</h2>
        <div className="space-y-4">
          {industry.faqs.map((faq, idx) => (
            <div key={idx} className="p-4 bg-slate-50 rounded-xl border border-slate-100">
              <h3 className="text-base font-bold text-slate-900 mb-2">Q: {faq.q}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">A: {faq.a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default IndustryCommonContent;
