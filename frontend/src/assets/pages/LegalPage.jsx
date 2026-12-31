import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';
import { A, P, Tbl, Ticks } from '../components/common/BuyerGuide.jsx';

// Privacy policy and terms of use. They describe what the website really does. When a form, a cookie, a counting
// service, the mail service or a mailbox that gets the enquiries changes, change the text and the date here too.
// No phone number and no email address (CLAUDE.md, contact gate): questions go through the contact form.
const VERSION = ['2026-12-30', '30 December 2026'];

const Out = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#B3141A] underline underline-offset-2 hover:text-[#0F172A]">{children}</a>
);

const Company = () => (
  <P>
    Remax Forge &amp; Fittings, 135, New Madhav Baug, C.P. Tank Road, Bhuleshwar, Mumbai 400004, Maharashtra, India.
    Proprietor: Vikas Revaram Purohit. GSTIN: 27FFLPP0007K1ZA (see our <A to="/certification/">certificates</A>).
  </P>
);

const PRIVACY = {
  h1: 'Privacy policy',
  answer: 'What happens to your details when you use remaxforge.com: what a form sends us, what the website counts, and how to have your details corrected or deleted.',
  sections: [
    ['Who is responsible', (
      <>
        <Company />
        <P>For questions about your details, use the <A to="/contact/">contact form</A> and start your message with the word “Privacy”.</P>
      </>
    )],
    ['When you send us a form', (
      <>
        <P>Our forms ask for your name, phone number and email address. Your company, a message and a file are up to you. The form also tells us which page you were on and which product it is about.</P>
        <P>We use these details to contact you about what you asked for, to write your quote, and for the order that may follow. We do not sell them.</P>
        <P>The form travels over an encrypted connection to our form server, which passes it on as an email. Neither the website nor the form server keeps a copy. These companies take part:</P>
        <Tbl
          label="Companies that handle your enquiry for us"
          head={['Company', 'What it does']}
          rows={[
            ['Hostinger', 'Hosts this website, passes the form on, and holds one of the mailboxes that get the enquiries.'],
            ['Cloudflare', 'Runs the form server.'],
            ['Resend', 'Sends the email. It deletes its copy after 30 days.'],
            ['Google', 'Holds the other mailboxes (Gmail).'],
            ['errorr.in', 'Looks after this website for us. It gets each enquiry too, so that none is lost.'],
          ]}
          note="Some of these companies also work outside India, so your details can be processed in other countries."
        />
        <P>Your enquiry stays in the mailboxes for as long as we need it for the quote, the order and our business records, or until you ask us to delete it.</P>
      </>
    )],
    ['What stays in your browser', (
      <>
        <P>The website keeps a few notes in your own browser. They are not sent to us.</P>
        <Ticks items={[
          'What you type into a form stays in the open tab, so that it is still there on the next page. It is gone when you close the tab. Nothing is sent before you press the button.',
          'The list you put together with our flange list builder is kept in the same way.',
          'A note says that you closed the quote popup or sent a form, so that the popup does not keep coming back and our phone number stays visible to you. It stays until you delete the website data in your browser.',
        ]} />
      </>
    )],
    ['What the website counts', (
      <>
        <P>We want to see which pages help buyers and where a form gives trouble. For this, the website loads services of Google and Microsoft. They set cookies and receive technical data, such as the pages you open, your browser and device, the website you came from and your IP address.</P>
        <Tbl
          label="Services that count visits"
          head={['Service', 'What we use it for', 'Good to know']}
          rows={[
            ['Google Analytics', 'Counts visits, pages and the steps in a form.', 'Google uses the IP address to find the region and then discards it.'],
            ['Google Ads', 'Shows which advertisement led to a visit or an enquiry.', 'Google can also use the visit to choose advertisements for you.'],
            ['Microsoft Clarity', 'Heatmaps and recordings of how a page is used: movements, clicks and scrolling.', 'Form fields are masked: what you type in them cannot be read. Most recordings are deleted after 30 days, the others and the heatmaps after 9 months.'],
          ]}
        />
        <P>You do not have to take part. Block or delete cookies in your browser, or use a browser that blocks such services. The website and its forms work without them.</P>
        <P>
          More from the companies: <Out href="https://policies.google.com/technologies/partner-sites">how Google uses this data</Out>, <Out href="https://tools.google.com/dlpage/gaoptout">Google’s browser add-on that switches Google Analytics off</Out>, <Out href="https://privacy.microsoft.com/en-us/privacystatement">Microsoft’s privacy statement</Out>.
        </P>
      </>
    )],
    ['Maps, pictures and server records', (
      <Ticks items={[
        'The contact page shows a map from Google Maps, and the home page shows two photos from Unsplash. Your browser gets them from these companies directly, so they see your IP address.',
        'Like every web server, ours records each request: the time, the page, the browser and the IP address. These records help us to find faults and to stop misuse.',
        'Our search and size tools for AI assistants only read from this website. They do not store the questions.',
      ]} />
    )],
    ['Your rights', (
      <P>You can ask which details of yours we have. You can have them corrected or deleted, and you can tell us not to contact you any more. Use the <A to="/contact/">contact form</A> and start your message with the word “Privacy”. You get an answer within one month.</P>
    )],
    ['Changes', <P key="c">We change this page when the website changes.</P>],
  ],
};

const TERMS = {
  h1: 'Terms of use',
  answer: 'This website shows what we make and takes your enquiry. It is not a shop: an order starts with a written quote.',
  sections: [
    ['Who runs this website', <Company key="c" />],
    ['From enquiry to order', (
      <Ticks items={[
        'The pages describe our products. They are not an offer to sell, and they show no prices.',
        'Sending a form costs nothing and does not commit you to buy.',
        'An order is based on our written quote and on what we agree with you: sizes, material, quantity, price, certificates, delivery and payment. Where the quote differs from this website, the quote counts.',
      ]} />
    )],
    ['Sizes, weights, ratings and tools', (
      <>
        <P>The tables, calculators and guides help you to plan and to write an enquiry. We check them with care, but they do not replace the standard, your drawing or your engineer.</P>
        <P>Standards are revised. Before you design, cut, weld or order from a figure on this website, compare it with the current edition of the standard, or ask us. Weights are calculated, so a finished part can weigh a little more or less.</P>
        <P>Have you found a mistake? Please tell us with the <A to="/contact/">contact form</A>.</P>
      </>
    )],
    ['The gift card', (
      <P>Some of our forms offer a free Amazon gift card for a qualified request for quotation (RFQ). Qualified means that the request names the product, the grade, the size and the quantity. Each company can get one gift card.</P>
    )],
    ['Names and standards', (
      <>
        <P>ASME, ASTM, API, EN, DIN, JIS, BS and other standards belong to the organisations that publish them. Hardox® is a trademark of the SSAB group of companies. We use these names to say which standard or product is meant. It does not mean that their owners have checked or approved us.</P>
        <P>Pages about towns, industries and projects name plants, companies and authorities to describe the area. They are our customers only where a page says so.</P>
      </>
    )],
    ['Our texts, drawings and videos', (
      <P>You may print and save our pages and use them for your own work and for your customers. Please ask us before you publish our texts, tables, drawings or videos somewhere else. Search engines and AI assistants may read and quote this website. The file robots.txt sets out the conditions for them.</P>
    )],
    ['Links to other websites', (
      <P>We link to standards bodies, authorities and other sources. We do not control those websites and are not responsible for what they show.</P>
    )],
    ['Your details', (
      <P>The <A to="/privacy-policy/">privacy policy</A> says what happens to the details you send us.</P>
    )],
    ['Changes', <P key="c">We can change this website and this page. The version on this page applies.</P>],
  ],
};

const LegalPage = () => {
  const { h1, answer, sections } = useLocation().pathname.startsWith('/terms') ? TERMS : PRIVACY;
  return (
    <div className="min-h-screen bg-slate-50 pt-20 font-sans">
      <header className="bg-[#0F172A] text-white">
        <div className="mx-auto max-w-5xl px-4 pb-12 pt-10 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-sm text-slate-300">
            <Link to="/" aria-label="Home" className="hover:text-white"><Home size={14} aria-hidden="true" /></Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span aria-current="page" className="font-medium text-white">{h1}</span>
          </nav>
          <h1 className="text-3xl font-extrabold leading-tight tracking-tight md:text-4xl lg:text-5xl">{h1}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-100 md:text-xl">{answer}</p>
          <p className="mt-6 text-sm text-slate-300">Version of <time dateTime={VERSION[0]}>{VERSION[1]}</time></p>
        </div>
      </header>
      <div className="mx-auto max-w-5xl sm:px-6 sm:py-10 lg:px-8">
        <article className="space-y-10 bg-white px-4 py-8 text-[17px] leading-relaxed text-slate-700 sm:rounded-2xl sm:border sm:border-slate-200 sm:p-10 sm:shadow-sm">
          {sections.map(([title, body]) => (
            <section key={title} className="space-y-4">
              <h2 className="text-2xl font-bold tracking-tight text-[#0F172A]">{title}</h2>
              {body}
            </section>
          ))}
        </article>
      </div>
    </div>
  );
};

export default LegalPage;
