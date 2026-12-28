import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useQuotePopup } from '../../context/QuotePopupContext.jsx';

// Opens the quote form once when the mouse leaves a product or data page towards the tabs or the address bar.
// Computers only: phones have no such moment. Of the export pages only the USA and Singapore hubs, not the town pages.
const PAGES = /^\/(products|product-details|tech-info|materials|standards|industries)\/|^\/(oil-gas-pipe-fittings|export\/(usa|singapore))\/?$/;
let shown = false;

const ExitIntentModal = () => {
  const { pathname } = useLocation();
  const { openExitPopup, mayShowExitPopup } = useQuotePopup();

  useEffect(() => {
    if (!PAGES.test(pathname) || !window.matchMedia('(min-width: 1024px)').matches) return undefined;
    const onLeave = (e) => {
      if (shown || e.clientY > 0 || !mayShowExitPopup()) return;
      shown = true;
      try {
        if (sessionStorage.getItem('remax_exit_shown') === 'true') return;
        sessionStorage.setItem('remax_exit_shown', 'true');
      } catch {
        // storage blocked: once per page load
      }
      openExitPopup();
    };
    document.addEventListener('mouseleave', onLeave);
    return () => document.removeEventListener('mouseleave', onLeave);
  }, [pathname, openExitPopup, mayShowExitPopup]);

  return null;
};

export default ExitIntentModal;
