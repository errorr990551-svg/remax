import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, ArrowRight, BookOpen, Send } from 'lucide-react';
import api from '../../services/api.js';
import FlangeRfqBlock from '../common/FlangeRfqBlock.jsx';
import { PageSchema, faqSchema } from '../common/usePageSchema.js';
import QuoteIncentive from '../common/QuoteIncentive';

const StandardsCommonContent = ({ standard }) => {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    requirements: ''
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage('');
    try {
      await api.post('/contact', {
        ...formData,
        message: `[STANDARD INQUIRY - ${standard.name}] Requirements: ${formData.requirements}`,
        standard: standard.name,
        product_name: standard.name,
        page_url: window.location.href
      });
      setSubmitted(true);
    } catch (err) {
      console.error(err);
      setErrorMessage(err.response?.data?.message || 'Failed to submit inquiry. Please check your connection and try again in a moment.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-12">
      {/* Scope & Overview */}
      <section className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">Standard Overview & Scope</h2>
        <p className="text-slate-600 leading-relaxed mb-6">{standard.overview}</p>
        <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 mb-4">
          <span className="text-xs uppercase text-slate-500 font-semibold block mb-1">Official Standard Scope</span>
          <p className="text-sm text-slate-800 font-medium">{standard.scope}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-red-50/50 rounded-xl border border-red-100">
            <span className="text-xs uppercase text-slate-500 font-semibold block mb-1">Covered Size Range</span>
            <span className="text-base font-bold text-[#D71920]">{standard.sizeRange}</span>
          </div>
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
            <span className="text-xs uppercase text-slate-500 font-semibold block mb-1">Pressure Ratings / Classes</span>
            <span className="text-sm font-semibold text-slate-800">{standard.pressureClasses.join(', ')}</span>
          </div>
        </div>
      </section>

      {standard.sections && standard.sections.map((sec) => (
        <section key={sec.title} className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">{sec.title}</h2>
          {sec.body.map((t, i) => <p key={i} className="text-slate-600 leading-relaxed mb-3">{t}</p>)}
        </section>
      ))}

      {(standard.crossRef || standard.typeCodes) && (
        <section className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">{standard.crossRef ? 'DIN to EN 1092-1 Flange Type Cross Reference' : 'JIS B2220 Flange Type Codes'}</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left border-collapse border border-slate-200">
              <thead className="bg-slate-100 text-slate-900">
                <tr>
                  <th className="px-4 py-3 border border-slate-200">{standard.crossRef ? 'Legacy DIN Standard' : 'Code'}</th>
                  <th className="px-4 py-3 border border-slate-200">{standard.crossRef ? 'EN 1092-1 Equivalent' : 'Flange Type'}</th>
                </tr>
              </thead>
              <tbody>
                {(standard.crossRef || standard.typeCodes).map((r, idx) => (
                  <tr key={idx} className={idx % 2 === 0 ? 'bg-slate-50' : 'bg-white'}>
                    <td className="px-4 py-3 border border-slate-200 font-semibold text-slate-900">{r.din || r.code}</td>
                    <td className="px-4 py-3 border border-slate-200 text-slate-600">{r.en || r.desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Comparison / Cross Reference Table */}
      {standard.comparisonTable && (
        <section className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">ASME vs Metric Specification Conversion</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-700">
              <thead className="bg-slate-100 text-xs font-bold text-slate-900 uppercase">
                <tr>
                  <th className="p-3">Specification Parameter</th>
                  <th className="p-3">ASME Standard Specification</th>
                  <th className="p-3">European / Metric Equivalent</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {standard.comparisonTable.map((row, idx) => (
                  <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}>
                    <td className="p-3 font-medium text-slate-900">{row.param}</td>
                    <td className="p-3 font-semibold text-[#D71920]">{row.asme}</td>
                    <td className="p-3">{row.metric}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Series Comparison (for B16.47) */}
      {standard.seriesComparison && (
        <section className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Series A (MSS SP-44) vs Series B (API 605)</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-700">
              <thead className="bg-slate-100 text-xs font-bold text-slate-900 uppercase">
                <tr>
                  <th className="p-3">Design Feature</th>
                  <th className="p-3">Series A (MSS SP-44)</th>
                  <th className="p-3">Series B (API 605)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {standard.seriesComparison.map((row, idx) => (
                  <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}>
                    <td className="p-3 font-medium text-slate-900">{row.feature}</td>
                    <td className="p-3 font-semibold text-[#D71920]">{row.seriesA}</td>
                    <td className="p-3">{row.seriesB}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Dimensional Tolerances, Facing Profiles & Marking Compliance (Fixes M7 Thin Content) */}
      <section className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">Dimensional Tolerances, Gasket Facings & Standard Marking</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-slate-600 text-sm leading-relaxed">
          <div className="space-y-3">
            <h3 className="text-base font-bold text-slate-900">Facing Finishes & Gasket Compatibility</h3>
            <p>
              {standard.slug.startsWith('asme')
                ? 'Raised face (RF) and flat face (FF) flanges are machined with a concentric or spiral serrated finish of 125 to 250 µin (3.2 to 6.3 µm Ra). The grooves help to hold spiral wound and sheet gaskets in place.'
                : ['en-1092-1', 'din-2501'].includes(standard.slug)
                  ? 'EN 1092-1 gives flat faces (Type A) and standard raised faces (Type B1) a turned finish of 3.2 to 12.5 µm Ra. Type B2 is a finer raised face of 0.8 to 3.2 µm Ra. State the facing type on the order.'
                  : 'The face finish has to suit the gasket. If your gasket maker or pipe specification asks for a certain finish, write it on the order in µm Ra.'}
            </p>
            <p>
              Ring type joint (RTJ) grooves are cut to the dimensions in ASME B16.5 or B16.47, for oval or octagonal ring gaskets made to ASME B16.20. The groove walls are finished to 63 µin (1.6 µm Ra) or smoother, so that the metal ring can seal.
            </p>
          </div>
          <div className="space-y-3">
            <h3 className="text-base font-bold text-slate-900">Standard Marking & Traceability Requirements</h3>
            <p>
              Each flange is marked on its rim with the maker&rsquo;s mark (&quot;REMAX&quot;), the standard, the size (NPS or DN), the pressure rating (for example Class 300 or PN 16), the material grade (for example A105, F316L or P250GH) and the heat number. Weld neck flanges also carry the pipe schedule or wall thickness.
            </p>
            <p>
              The heat number on the flange matches the one on the EN 10204 3.1 certificate, so you can trace each flange back to the steel it was made from.
            </p>
          </div>
        </div>
      </section>

      {/* Cross Links Hub */}
      {standard.relatedLinks && (
        <section className="bg-slate-900 text-white p-6 md:p-8 rounded-2xl">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-[#D71920]" /> Related Standard & Material Guides
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {standard.relatedLinks.map((link, idx) => (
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

      {/* Supply range + RFQ checklist */}
      <FlangeRfqBlock supply={standard.supply} productName={standard.name} />

      {/* FAQs */}
      <section className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200">
        <PageSchema schemas={[faqSchema(standard.faqs)]} />
        <h2 className="text-2xl font-bold text-slate-900 mb-6">Standard Specification FAQs</h2>
        <div className="space-y-4">
          {standard.faqs.map((faq, idx) => (
            <div key={idx} className="p-4 bg-slate-50 rounded-xl border border-slate-100">
              <h3 className="text-base font-bold text-slate-900 mb-2">Q: {faq.q}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">A: {faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Form CTA Block */}
      <section className="bg-slate-50 border-2 border-[#D71920] p-6 md:p-8 rounded-2xl">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-6">
            <span className="text-[#D71920] font-bold text-xs uppercase tracking-wider block mb-1">Flange RFQ Form</span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">Request Quote for {standard.name}</h2>
            <QuoteIncentive className="mt-3" />
          </div>

          {submitted ? (
            <div className="bg-emerald-50 text-emerald-800 p-6 rounded-xl text-center border border-emerald-200">
              <CheckCircle className="w-12 h-12 text-emerald-600 mx-auto mb-2" />
              <h3 className="text-xl font-bold">Request Submitted!</h3>
              <p className="text-sm text-emerald-700 mt-1">Your written quote reaches you within 30 minutes.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  required
                  placeholder="Full Name *"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full p-3 text-sm bg-white rounded-lg border border-slate-300 focus:border-[#D71920] outline-none"
                />
                <input
                  type="text"
                  required
                  placeholder="Company Name *"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="w-full p-3 text-sm bg-white rounded-lg border border-slate-300 focus:border-[#D71920] outline-none"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="email"
                  required
                  placeholder="Business Email *"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full p-3 text-sm bg-white rounded-lg border border-slate-300 focus:border-[#D71920] outline-none"
                />
                <input
                  type="tel"
                  required
                  placeholder="Phone Number *"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full p-3 text-sm bg-white rounded-lg border border-slate-300 focus:border-[#D71920] outline-none"
                />
              </div>
              <textarea
                required
                rows="3"
                placeholder="Product, grade, size, quantity (e.g. WN flange, SS316, 4 inch Class 150, 50 nos)"
                value={formData.requirements}
                onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
                className="w-full p-3 text-sm bg-white rounded-lg border border-slate-300 focus:border-[#D71920] outline-none"
              ></textarea>

              {errorMessage && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-xs font-medium text-center">
                  {errorMessage}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#D71920] hover:bg-red-700 text-white font-bold py-3.5 rounded-lg transition-all flex items-center justify-center gap-2 shadow-lg"
              >
                <Send className="w-4 h-4" />
                <span>{loading ? 'Submitting...' : 'Request Written Quote'}</span>
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};

export default StandardsCommonContent;
