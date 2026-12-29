import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { CheckCircle2, Loader2, Lock, Mail, MessageCircle, Paperclip, Phone, X } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { useQuotePopup } from '../../context/QuotePopupContext.jsx';
import { getContactDetails } from '../../data/contactDetails.js';
import { FILE_TYPES, cleanPhone, emailOk, phoneOk, prepareFile, sendEnquiry, suggestEmail } from '../../services/enquiry.js';
import { exampleFor, pageCountry, pageSubject, pageType, slugWords } from '../../services/pageSubject.js';
import { updateDraft, useQuoteDraft } from '../../services/quoteDraft.js';
import { trackLead, trackStep } from '../../services/trackLead.js';
import QuoteIncentive, { IncentiveTerms } from './QuoteIncentive.jsx';
import { isMdPage } from '../../content/pages.js';

// The one quote form of the site: in the popup, on the pages, on the contact page. A fix here works everywhere.
// Only name, phone and email are required (CLAUDE.md: a submit must send these three). Everything the buyer has to do
// comes first, everything we want to say about ourselves after it.
const MODES = {
  quote: {
    title: 'Get a written quote',
    ask: 'What do you need?',
    hint: 'A few words are enough.',
    button: 'Get my written quote',
    done: 'Quote Request Received!',
    tag: 'QUOTE REQUEST',
  },
  exit: {
    title: 'Before you go: send us your list',
    intro: 'Attach your list or drawing, or write one line. You get a written quote back.',
    ask: 'What do you need?',
    hint: 'A few words are enough.',
    button: 'Get my written quote',
    done: 'Quote Request Received!',
    tag: 'QUOTE REQUEST',
  },
  // Call, Show phone and Show email. Says why there is a form first (contact details appear after sending, see CLAUDE.md)
  contact: {
    title: 'Call or email us',
    intro: 'Fill in this short form. Our phone number and email address appear as soon as you send it.',
    ask: 'What is it about?',
    hint: 'A few words are enough.',
    button: 'Show phone and email',
    done: 'Sent successfully. This is how to reach us:',
    tag: 'CONTACT REQUEST',
  },
  // The button must not say "request a call": QuotePopupContext opens this form on every button with those words
  callback: {
    title: 'Request a callback',
    intro: 'Leave your number and we will call you.',
    ask: 'What is it about, and when can we call?',
    hint: 'A few words are enough.',
    button: 'Call me back',
    done: 'Callback request sent successfully',
    tag: 'CALLBACK REQUEST',
  },
  // The short form in the header of product, standard, material, town and export pages (HeroQuote.jsx)
  rfq: {
    title: 'Get a written quote',
    intro: 'Write what you need or attach your list.',
    button: 'Get my written quote',
    done: 'Quote Request Received!',
    tag: 'QUOTE REQUEST',
    rfq: true,
  },
  brochure: {
    title: 'Download the catalogue (PDF)',
    intro: 'The download starts as soon as you send this form.',
    button: 'Download the catalogue',
    tag: 'BROCHURE DOWNLOAD REQUEST',
  },
};

const INPUT = 'w-full rounded-lg border bg-white px-3 py-2.5 text-[15px] text-slate-900 placeholder:text-slate-400 outline-none focus:border-[#D71920] focus:ring-2 focus:ring-red-100';

// The page's own forms that are on the screen now. While there is one, the floating Get Quote buttons step aside:
// they would cover its fields (index.css).
const onScreen = new Set();
const setOnScreen = (id, visible) => {
  if (visible) onScreen.add(id);
  else onScreen.delete(id);
  document.body.classList.toggle('quote-form-on-screen', onScreen.size > 0);
};

const check = ({ name, phone, email }) => {
  const errors = {};
  if (!name.trim()) errors.name = 'Please enter your name.';
  if (!phoneOk(phone)) errors.phone = phone.trim() ? 'This number is too short. Please check it.' : 'Please enter your phone number.';
  if (!emailOk(email)) errors.email = email.trim() ? 'This address is not complete. It should look like name@company.com.' : 'Please enter your email address. Your quote goes there.';
  return errors;
};

// title: '' where the page around the form already has a heading
const QuoteForm = ({ id, mode = 'quote', product, title, intro, titleId, onSent, onClose, badges: promo = true }) => {
  const { pathname } = useLocation();
  const badges = promo && !isMdPage(pathname);
  const { isUnlocked } = useQuotePopup();
  const draft = useQuoteDraft();
  const [errors, setErrors] = useState({});
  const [failed, setFailed] = useState('');
  const [busy, setBusy] = useState(false);
  const [slow, setSlow] = useState(false);
  const [fileBusy, setFileBusy] = useState(false);
  const [sent, setSent] = useState(null);
  const [sentFile, setSentFile] = useState(null); // { name, state: 'arrived' | 'lost' | 'sending', percent, reason }
  const form = useRef(null);
  const thanks = useRef(null);
  const box = useRef(null);
  const viewed = useRef(false);
  const started = useRef(false);
  const askedAbout = useRef('');
  const reading = useRef(null);
  const turn = useRef(0);

  const text = MODES[mode];
  const subject = product || pageSubject(pathname);
  const field = (name) => `${id}-${name}`;
  const room = onClose ? 'pr-10' : ''; // for the close button of the popup
  // The RFQ form's own fields. Not in the draft that all forms share: the product belongs to this page.
  const blankRfq = () => ({ product: /^Flanges for /.test(subject) ? 'Flanges' : subject, grade: '', size: '', quantity: '', country: pageCountry(pathname) });
  const [rfq, setRfq] = useState(blankRfq);
  const small = text.rfq; // compact, so the form fits in the first screen next to or under the heading
  const inputClass = small ? INPUT.replace('px-3 py-2.5 text-[15px]', 'px-2.5 py-2 text-sm') : INPUT;
  const labelClass = small ? 'mb-0.5 block text-xs font-semibold text-slate-800' : 'mb-1 block text-sm font-semibold text-slate-800';

  // The message box grows with its text, up to 8 lines, so a pasted list is not cut off. It only shrinks once it is
  // empty: a box that gets smaller while someone types makes the popup jump.
  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    if (!draft.message) el.rows = 2;
    const missing = Math.round((el.scrollHeight - el.clientHeight) / parseFloat(getComputedStyle(el).lineHeight));
    if (missing > 0) el.rows = Math.min(8, el.rows + missing);
  }, [draft.message, sent]);

  useEffect(() => {
    if (!sent) return;
    thanks.current?.focus({ preventScroll: true });
    thanks.current?.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }, [sent]);

  useEffect(() => {
    if (!busy) return undefined;
    const timer = setTimeout(() => setSlow(true), 6000);
    return () => { clearTimeout(timer); setSlow(false); };
  }, [busy]);

  // The popup reports that it was opened; a form on a page reports that it came into view
  useEffect(() => {
    if (onClose || sent || !window.IntersectionObserver || window.__PRERENDER__) return undefined;
    const watch = new IntersectionObserver(([{ intersectionRatio }]) => {
      setOnScreen(id, intersectionRatio >= 0.25);
      if (intersectionRatio < 0.5 || viewed.current) return;
      viewed.current = true;
      trackStep('quote_form_view', { form_id: id });
    }, { threshold: [0, 0.25, 0.5] });
    watch.observe(form.current);
    return () => { watch.disconnect(); setOnScreen(id, false); };
  }, [id, onClose, sent]);

  const start = () => {
    if (started.current) return;
    started.current = true;
    trackStep('quote_form_start', { form_id: id });
  };

  const change = (e) => {
    const { name, value } = e.target;
    start();
    updateDraft({ [name]: value });
    setFailed('');
    if (errors[name]) setErrors((all) => ({ ...all, [name]: '' }));
  };

  const changeRfq = (e) => {
    const { name, value } = e.target;
    start();
    setRfq((all) => ({ ...all, [name.replace('rfq_', '')]: value }));
    setFailed('');
  };

  const pickFile = async (e) => {
    const picked = e.target.files[0];
    e.target.value = ''; // so the same file can be picked again
    if (!picked) return;
    start();
    setFileBusy(true);
    setErrors((all) => ({ ...all, file: '' }));
    // submit waits for this: a large photo takes a slow phone a few seconds, and the button may be pressed before
    reading.current = prepareFile(picked).then((file) => {
      updateDraft({ file });
      return file;
    }, (err) => {
      setErrors((all) => ({ ...all, file: err.message }));
      trackStep('quote_form_error', { form_id: id, reason: 'file' });
      return { filename: picked.name, content: '' };
    });
    await reading.current;
    reading.current = null;
    setFileBusy(false);
  };

  const submit = async (e) => {
    e.preventDefault();
    if (busy) return;
    const found = check(draft);
    setErrors(found);
    const wrong = Object.keys(found);
    if (wrong.length) {
      form.current.elements[wrong[0]].focus();
      trackStep('quote_form_error', { form_id: id, reason: wrong.join(', ') });
      return;
    }
    // Ask once about a likely typing slip. Not while typing: the button would move away under the finger.
    if (suggestEmail(draft.email) && askedAbout.current !== draft.email) {
      askedAbout.current = draft.email;
      setErrors({ email: 'slip' });
      trackStep('quote_form_error', { form_id: id, reason: 'email slip' });
      return;
    }

    const about = subject || slugWords(pathname.split('/').filter(Boolean).pop()) || 'Home page';
    const phone = cleanPhone(draft.phone);
    const details = text.rfq ? [['Product', rfq.product], ['Material / grade', rfq.grade], ['Size range', rfq.size], ['Quantity', rfq.quantity], ['Destination country', rfq.country]]
      .filter(([, value]) => value.trim()).map(([label, value]) => `${label}: ${value.trim()}`) : [];
    const message = [
      `[${text.tag} - ${about}]`,
      text.ask && (draft.message.trim() || '(The buyer left the details empty. Please ask for size, class, grade and quantity.)'),
      ...details,
      text.rfq && !rfq.grade.trim() && !rfq.size.trim() && !rfq.quantity.trim() && !draft.file && '(The buyer gave no grade, size or quantity. Please ask for them.)',
      phone !== draft.phone.trim().replace(/\s+/g, ' ') && `Phone as typed: ${draft.phone.trim()}`,
      // Hidden from people. Marked instead of thrown away, so a browser that fills it in never costs a real enquiry.
      form.current.elements.website_hp.value && '(Possible spam: a hidden field was filled in.)',
    ].filter(Boolean).join('\n');

    setBusy(true);
    setFailed('');
    const file = text.ask || text.rfq ? await (reading.current || draft.file) : null;
    const mine = ++turn.current;
    const update = (changes) => turn.current === mine && setSentFile((was) => ({ ...was, ...changes }));
    try {
      const { route, file: state, reason, rest } = await sendEnquiry({
        name: draft.name.trim(),
        company: draft.company.trim(),
        phone,
        email: draft.email.trim(),
        message,
        product_name: (text.rfq && rfq.product.trim()) || subject || undefined,
        request_type: mode,
        page_url: window.location.href,
        ga_client_id: document.cookie.match(/_ga=([^;]+)/)?.[1] || '',
      }, file, (part) => update({ percent: Math.round(part * 100) }));
      // Every sent form is a lead, the brochure form too (it sends name, phone and email)
      if (mode === 'brochure') trackStep('brochure_download', { form_id: id, route });
      // Only here, after the server has confirmed the enquiry (sendEnquiry throws otherwise)
      trackLead(id, {
        form_name: id,
        page_type: pageType(pathname),
        product: (text.rfq && rfq.product.trim()) || about,
        destination_country: text.rfq ? rfq.country.trim() : pageCountry(pathname),
        product_name: about,
        route,
        with_file: state === 'arrived' || state === 'sending',
      });
      setSentFile(state ? { name: file.filename, state, percent: 0, reason } : null);
      setSent({ email: draft.email.trim(), phone, name: draft.name.trim() });
      rest?.then(({ file: end, reason: why }) => {
        update({ state: end, reason: why });
        trackStep('quote_form_file', { form_id: id, result: end });
      });
      if (text.ask) updateDraft({ message: '', prefill: '', file: null });
      if (text.rfq) {
        updateDraft({ file: null });
        setRfq(blankRfq());
      }
      onSent?.();
    } catch (err) {
      setFailed(err.refusal || 'Your enquiry did not go through. Nothing you typed is lost. Please check your internet connection and press the button again.');
      trackStep('quote_form_error', { form_id: id, reason: err.status ? `server ${err.status}` : 'no connection' });
    }
    setBusy(false);
  };

  if (sent) {
    // Unlocked by the enquiry that was just sent (services/api.js)
    const contact = isUnlocked ? getContactDetails() : null;
    const chat = `Hello Remax Forge, I have just sent an enquiry on remaxforge.com${subject ? ` about ${subject}` : ''}. My name is ${sent.name}.`;
    const line = 'flex items-center gap-3 rounded-lg border border-slate-300 px-4 py-3 font-semibold text-slate-900 hover:border-[#D71920]';
    return (
      <div data-thanks={id} className="space-y-4 py-2 text-[15px] leading-relaxed text-slate-700">
        <div ref={thanks} tabIndex={-1} role="status" className="space-y-4 outline-none">
          <h2 id={titleId} className={`flex items-start gap-3 text-2xl font-extrabold leading-tight text-slate-900 ${room}`}>
            <CheckCircle2 aria-hidden="true" className="mt-0.5 h-7 w-7 shrink-0 text-emerald-600" />
            {text.done}
          </h2>
          {mode === 'callback' && <p>We will call you on <strong className="break-words text-slate-900">{sent.phone}</strong>.</p>}
          {(mode === 'quote' || mode === 'exit' || mode === 'rfq') && (
            <p>
              Your written quote goes to <strong className="break-words text-slate-900">{sent.email}</strong>{badges ? ' within 30 minutes' : ''}.
              {badges && ' Qualified RFQs get an Amazon gift card.'}
            </p>
          )}
        </div>
        {sentFile && (
          <p role="status" className={`break-words rounded-lg border p-3 text-slate-900 ${sentFile.state === 'lost' ? 'border-amber-300 bg-amber-50' : 'border-slate-300 bg-slate-50'}`}>
            {sentFile.state === 'sending' && <>We have your enquiry. Your file “{sentFile.name}” is still being sent<span aria-hidden="true">: {sentFile.percent}%</span>. Please keep this page open until it has arrived.</>}
            {sentFile.state === 'arrived' && <>Your file “{sentFile.name}” has arrived too.</>}
            {sentFile.state === 'lost' && <>Your enquiry arrived, but the file “{sentFile.name}” did not.{sentFile.reason && ` ${sentFile.reason}`} Please send the file to the email address below.</>}
          </p>
        )}
        {contact && (
          <div className="space-y-2">
            {/* The site's only WhatsApp link: after a sent form (CLAUDE.md). New tab, so a file still being sent keeps going. */}
            <a href={`${contact.whatsappHref}?text=${encodeURIComponent(chat)}`} target="_blank" rel="noopener noreferrer" className="mb-4 flex items-center justify-center gap-2 rounded-lg bg-emerald-700 px-4 py-3 font-bold text-white hover:bg-emerald-800">
              <MessageCircle size={18} aria-hidden="true" className="shrink-0" />Continue on WhatsApp<span className="sr-only"> (opens in a new tab)</span>
            </a>
            {mode !== 'contact' && <p>Is the {mode === 'callback' ? 'number' : 'address'} wrong, or do you want to add something? Reach us here:</p>}
            <a href={contact.phoneHref} className={line}><Phone size={18} aria-hidden="true" className="shrink-0 text-[#D71920]" />{contact.phoneDisplay}</a>
            <a href={contact.landlineHref} className={line}><Phone size={18} aria-hidden="true" className="shrink-0 text-[#D71920]" />{contact.landlineDisplay}</a>
            <a href={contact.emailHref} className={`${line} break-all`}><Mail size={18} aria-hidden="true" className="shrink-0 text-[#D71920]" />{contact.email}</a>
          </div>
        )}
        <div className="flex flex-wrap gap-x-6 gap-y-2 pt-1">
          {onClose && <button type="button" onClick={onClose} className="rounded-lg bg-slate-900 px-6 py-3 font-bold text-white hover:bg-slate-700">Close</button>}
          <button type="button" onClick={() => setSent(null)} className="py-3 font-semibold text-[#B3141A] underline underline-offset-2 hover:text-slate-900">Send another request</button>
        </div>
      </div>
    );
  }

  const betterEmail = suggestEmail(draft.email);
  const useBetterEmail = () => {
    updateDraft({ email: betterEmail });
    setErrors({});
  };
  const emailSlip = (
    <>
      Did you mean{' '}
      <button type="button" onClick={useBetterEmail} className="break-all rounded bg-slate-900 px-2 py-1 font-semibold text-white">{betterEmail}</button>?
      {' '}If your address is right, press the button below again.
    </>
  );
  const input = (name, label, props = {}, className = '') => (
    <div className={className}>
      <label htmlFor={field(name)} className={labelClass}>{label}</label>
      <input
        id={field(name)}
        name={name}
        value={draft[name]}
        onChange={change}
        aria-invalid={!!errors[name]}
        aria-describedby={errors[name] ? field(`${name}-error`) : undefined}
        className={`${inputClass} ${errors[name] ? 'border-red-600' : 'border-slate-300'}`}
        {...props}
      />
      {errors[name] && <p id={field(`${name}-error`)} role="alert" className="mt-1 text-sm font-medium text-red-700">{errors[name] === 'slip' ? emailSlip : errors[name]}</p>}
    </div>
  );

  const rfqInput = (name, label, props = {}) => (
    <div className="min-w-0">
      <label htmlFor={field(`rfq_${name}`)} className={labelClass}>{label}</label>
      <input id={field(`rfq_${name}`)} name={`rfq_${name}`} value={rfq[name]} onChange={changeRfq} className={`${inputClass} border-slate-300`} {...props} />
    </div>
  );

  return (
    <div>
      {title !== '' && <div className={small ? 'mb-2' : 'mb-3'}>
        {subject && mode !== 'brochure' && !small && <p className={`mb-0.5 text-sm font-bold text-[#B3141A] ${room}`}>{subject}</p>}
        <h2 id={titleId} className={`${small ? 'text-lg' : 'text-2xl'} font-extrabold leading-tight text-slate-900 ${room}`}>{title || text.title}</h2>
        {(intro || text.intro) && <p className={small ? 'mt-0.5 text-sm leading-snug text-slate-700' : 'mt-1.5 text-[15px] leading-snug text-slate-700'}>{intro || text.intro}</p>}
      </div>}
      {badges && <QuoteIncentive className="mb-3" />}

      <form ref={form} data-quote-form={id} noValidate onSubmit={submit} className={small ? 'space-y-2' : 'space-y-3'}>
        {/* Bots fill this in, people never see it */}
        <input type="text" name="website_hp" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: 'none' }} />

        {text.ask && (
          <div>
            <label htmlFor={field('message')} className="mb-1 block text-sm font-semibold text-slate-800">
              {text.ask} <span className="font-normal text-slate-600">{text.hint}</span>
            </label>
            <textarea
              id={field('message')}
              name="message"
              ref={box}
              rows={2}
              value={draft.message}
              onChange={change}
              placeholder={mode === 'callback' ? 'Example: price for 200 blind flanges, after 3 pm' : exampleFor(pathname)}
              className={`${INPUT} block resize-y border-slate-300`}
            />
            <div className="mt-1.5 text-sm">
              {draft.file ? (
                <p className="flex items-center gap-2 font-semibold text-slate-800">
                  <Paperclip size={16} aria-hidden="true" className="shrink-0 text-emerald-700" />
                  <span className="min-w-0 truncate">{draft.file.filename}</span>
                  <button type="button" onClick={() => updateDraft({ file: null })} aria-label="Remove the file" className="rounded p-1 text-slate-500 hover:text-red-700"><X size={16} aria-hidden="true" /></button>
                </p>
              ) : (
                <label className="inline-flex cursor-pointer items-center gap-2 rounded py-1 font-semibold text-[#B3141A] underline underline-offset-2 focus-within:outline focus-within:outline-2 focus-within:outline-[#D71920] hover:text-slate-900">
                  <Paperclip size={16} aria-hidden="true" className="shrink-0" />
                  {fileBusy ? 'Reading the file…' : 'Attach a list, drawing or photo'}
                  <input type="file" accept={FILE_TYPES.map((t) => `.${t}`).join(',')} onChange={pickFile} disabled={fileBusy} className="sr-only" />
                </label>
              )}
              {errors.file && <p role="alert" className="mt-1 font-medium text-red-700">{errors.file}</p>}
            </div>
          </div>
        )}

        {small && (
          <div className="grid grid-cols-2 gap-2">
            {rfqInput('product', 'Product')}
            {rfqInput('grade', 'Material / grade', { placeholder: 'A105, SS 316L' })}
            {rfqInput('size', 'Size range', { placeholder: 'NPS / class / mm' })}
            {rfqInput('quantity', 'Quantity', { placeholder: 'nos / tonnes' })}
            {rfqInput('country', 'Destination country', { autoComplete: 'country-name' })}
            <div className="min-w-0">
              <span className={labelClass}>Drawing / BOQ</span>
              {draft.file ? (
                <p className="flex h-[2.375rem] items-center gap-1 rounded-lg border border-emerald-300 bg-emerald-50 pl-2 text-xs font-semibold text-slate-800">
                  <Paperclip size={14} aria-hidden="true" className="shrink-0 text-emerald-700" />
                  <span className="min-w-0 flex-1 truncate">{draft.file.filename}</span>
                  <button type="button" onClick={() => updateDraft({ file: null })} aria-label="Remove the file" className="rounded p-1.5 text-slate-500 hover:text-red-700"><X size={14} aria-hidden="true" /></button>
                </p>
              ) : (
                <label className="flex h-[2.375rem] cursor-pointer items-center gap-1.5 rounded-lg border border-dashed border-slate-400 px-2 text-xs font-semibold text-[#B3141A] focus-within:outline focus-within:outline-2 focus-within:outline-[#D71920] hover:border-[#D71920]">
                  <Paperclip size={14} aria-hidden="true" className="shrink-0" />
                  {fileBusy ? 'Reading…' : 'Attach file'}
                  <input type="file" accept={FILE_TYPES.map((t) => `.${t}`).join(',')} onChange={pickFile} disabled={fileBusy} className="sr-only" />
                </label>
              )}
              <p className="mt-0.5 text-[11px] leading-tight text-slate-500">PDF, XLSX or JPG, max 10 MB</p>
            </div>
            {errors.file && <p role="alert" className="col-span-2 text-sm font-medium text-red-700">{errors.file}</p>}
          </div>
        )}

        <div className={`grid grid-cols-2 ${small ? 'gap-2' : 'gap-3'}`}>
          {input('name', 'Your name', { autoComplete: 'name' })}
          {input('company', <>Company <span className="font-normal text-slate-600">(optional)</span></>, { autoComplete: 'organization' })}
          {input('phone', 'Phone', { type: 'tel', autoComplete: 'tel', placeholder: '+91 98765 43210' }, small ? '' : 'col-span-2 sm:col-span-1')}
          {input('email', 'Email', { type: 'email', autoComplete: 'email', placeholder: small ? undefined : 'name@company.com' }, small ? '' : 'col-span-2 sm:col-span-1')}
        </div>

        {failed && <p role="alert" className="rounded-lg border border-red-300 bg-red-50 p-3 text-[15px] font-medium text-red-800">{failed}</p>}

        <button type="submit" disabled={busy} className={`flex ${small ? 'min-h-[2.75rem] py-2.5' : 'min-h-[3.25rem] py-3'} w-full items-center justify-center gap-2 rounded-lg bg-[#D71920] px-4 text-base font-bold text-white shadow-md hover:bg-red-700 disabled:opacity-80`}>
          {busy && <Loader2 size={20} aria-hidden="true" className="animate-spin" />}
          {busy ? (slow ? 'Still sending, please wait…' : 'Sending…') : text.button}
        </button>

        <div className={`space-y-1 ${small ? 'text-xs' : 'text-[13px]'} leading-snug text-slate-600`}>
          <p className="flex items-start gap-1.5">
            <Lock size={14} aria-hidden="true" className="mt-0.5 shrink-0" />
            <span>Your details stay private.{mode !== 'contact' && !isUnlocked && ' Our phone number and email appear after you send the form.'}</span>
          </p>
          {badges && <IncentiveTerms />}
        </div>
      </form>
    </div>
  );
};

export default QuoteForm;
