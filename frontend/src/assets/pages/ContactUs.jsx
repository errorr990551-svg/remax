import React from 'react';
import { Home, ChevronRight, Phone, Mail, MapPin } from 'lucide-react';
import MetaTags from '../components/common/MetaTags.jsx';
import { useQuotePopup } from '../context/QuotePopupContext.jsx';
import { getContactDetails } from '../data/contactDetails.js';
import PageGuide from '../components/common/PageGuide.jsx';
import { CtrIntro, CtrQuestions } from '../components/common/CtrCopy.jsx';
import { QuoteCard } from '../components/common/QuoteSection.jsx';

const ContactUs = () => {
  const { isUnlocked, openContactPopup } = useQuotePopup();
  // Site rule: contact details only after the quote/contact form has been submitted
  const contact = isUnlocked ? getContactDetails() : null;

  return (
    <div className="min-h-screen bg-slate-50 pt-20 font-sans">
      <MetaTags 
        title="Contact Remax Forge: Flange & Pipe Fittings Quote"
        description="Send Remax Forge your flange and pipe fittings RFQ. Attach an Excel list, PDF, DWG or photo for a written line-by-line quote. EN 10204 3.1 MTC."
        keywords="Remax Forge Contact Number, Forged Fittings Supplier Mumbai, Flange Manufacturer Address India, Industrial Fittings Sales Email, Remax Forge Bhuleshwar Mumbai, Custom Forging Quote, Pipe Fittings Exporter Contact."
      />
      {/* Breadcrumb Header */}
      <div className="bg-[#0F172A] text-white py-6 lg:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-sm text-slate-400 mb-2 lg:mb-4">
            <a href="/" aria-label="Home" className="hover:text-[#D71920] transition-colors"><Home size={14} aria-hidden="true" /></a>
            <ChevronRight size={14} />
            <span className="text-[#D71920] font-medium">Contact Us</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">Get in Touch</h1>
          <CtrIntro path="/contact/" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-16">
        <div className="grid grid-cols-1 items-start lg:grid-cols-2 gap-10 lg:gap-20">
          
          {/* Left Column: Contact Information */}
          <div>
            <h2 className="text-3xl font-bold text-[#0F172A] mb-6">Let's Discuss Your Project</h2>
            <p className="text-slate-600 text-lg mb-8 leading-relaxed">
              Have a question about our products or need a custom quote? Send the form. Our phone number and email address appear as soon as it is sent.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4 group">
                <div className="mt-1 bg-white p-3 rounded-lg shadow-md border border-slate-100 group-hover:border-[#D71920] transition-colors">
                  <MapPin size={24} className="text-[#D71920]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#0F172A] mb-1">Factory Address</h3>
                  <p className="text-slate-600 leading-relaxed">
                    135, New Madhav Baug, C.P. Tank Road,<br />
                    Bhuleshwar, Mumbai - 400004, Maharashtra, India.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="mt-1 bg-white p-3 rounded-lg shadow-md border border-slate-100 group-hover:border-[#D71920] transition-colors">
                  <Phone size={24} className="text-[#D71920]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#0F172A] mb-1">Phone</h3>
                  {!contact ? (
                    <button
                      type="button"
                      onClick={openContactPopup}
                      className="mt-1 py-2.5 px-4 bg-[#D71920] hover:bg-red-700 text-white text-xs font-bold rounded transition-colors uppercase tracking-wider shadow-sm"
                    >
                      Show Phone Details
                    </button>
                  ) : (
                    <>
                      <p className="text-slate-600 mb-1">
                        <a href={contact.phoneHref} className="hover:text-[#D71920] transition-colors">{contact.phoneDisplay}</a>
                      </p>
                      <p className="text-slate-600">
                        <a href={contact.landlineHref} className="hover:text-[#D71920] transition-colors">{contact.landlineDisplay}</a>
                      </p>
                    </>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="mt-1 bg-white p-3 rounded-lg shadow-md border border-slate-100 group-hover:border-[#D71920] transition-colors">
                  <Mail size={24} className="text-[#D71920]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#0F172A] mb-1">Email</h3>
                  {!contact ? (
                    <button
                      type="button"
                      onClick={openContactPopup}
                      className="mt-1 py-2.5 px-4 bg-[#D71920] hover:bg-red-700 text-white text-xs font-bold rounded transition-colors uppercase tracking-wider shadow-sm"
                    >
                      Show Email Details
                    </button>
                  ) : (
                    <p className="text-slate-600">
                      <a href={contact.emailHref} className="hover:text-[#D71920] transition-colors">{contact.email}</a>
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: the quote form. First on phones: it is what people come here for */}
          <QuoteCard id="contact_page_form" className="order-first lg:order-none" />

        </div>
        <PageGuide path="/contact/" />
        <CtrQuestions path="/contact/" schema={false} card />
      </div>

      {/* Map Section */}
      <div className="h-96 w-full relative">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3773.470693129753!2d72.8262244!3d18.9548089!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7cfe1e1f41ddb%3A0x48b70c35f9378cd7!2sRemax%20Forge%20And%20Fittings!5e0!3m2!1sen!2sin!4v1775631889093!5m2!1sen!2sin" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen="" 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
          title="Remax Forge And Fittings Location"
        ></iframe>
      </div>
    </div>
  );
};

export default ContactUs;
