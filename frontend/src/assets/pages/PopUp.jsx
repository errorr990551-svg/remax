import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { useQuotePopup } from '../context/QuotePopupContext.jsx';
import QuoteForm from '../components/common/QuoteForm.jsx';
import TrustBar from '../components/common/TrustBar.jsx';

// The site's one popup: Get Quote, Request Callback, Call / Show phone, and the exit popup on computers.
// QuotePopupContext decides which of them is open.
const PopUp = () => {
  const { popup, closePopup, markSent } = useQuotePopup();
  const box = useRef(null);
  const open = !!popup;

  useEffect(() => {
    if (!open) return undefined;
    const before = document.activeElement;
    const page = document.getElementById('root').firstElementChild;
    // Keyboard and screen reader stay inside the popup while it is open
    page.inert = true;
    box.current.focus();
    // Hold the page behind still, but only where the scrollbar takes no room: otherwise the page would jump sideways
    const hold = window.innerWidth === document.documentElement.clientWidth;
    if (hold) document.body.style.overflow = 'hidden';
    const onKey = (e) => { if (e.key === 'Escape') closePopup(); };
    document.addEventListener('keydown', onKey);
    return () => {
      page.inert = false;
      if (hold) document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
      before?.focus?.({ preventScroll: true });
    };
  }, [open, closePopup]);

  if (!popup) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center font-sans sm:items-center sm:p-4">
      <div className="absolute inset-0 bg-slate-900/60" onClick={closePopup}></div>

      <div
        ref={box}
        role="dialog"
        aria-modal="true"
        aria-labelledby="popup-title"
        tabIndex={-1}
        className="relative flex max-h-[96vh] w-full max-w-xl flex-col overflow-hidden rounded-t-2xl border-t-4 border-[#D71920] bg-white shadow-2xl outline-none supports-[height:1dvh]:max-h-[96dvh] sm:rounded-2xl"
      >
        <button
          type="button"
          onClick={closePopup}
          aria-label="Close"
          className="absolute right-2 top-2 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:text-red-600"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="overflow-y-auto overscroll-contain px-4 pb-4 pt-3 sm:px-6 sm:pb-5 sm:pt-5">
          <QuoteForm key={popup.key} id={popup.formId} mode={popup.mode} product={popup.product} titleId="popup-title" onSent={markSent} onClose={closePopup} />
          <TrustBar className="mb-0" />
        </div>
      </div>
    </div>
  );
};

export default PopUp;
