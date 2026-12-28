import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import PopUp from "../pages/PopUp.jsx";
import { isContactUnlocked, CONTACT_UNLOCKED_EVENT } from "../data/contactDetails.js";
import { dropUntouchedPrefill, prefillMessage } from "../services/quoteDraft.js";
import { trackStep } from "../services/trackLead.js";

const QuotePopupContext = createContext();

// Names of the forms in Google Analytics (form_id)
const FORM_IDS = { quote: "floating_quote_form", callback: "callback_popup_form", contact: "show_contact_form", exit: "exit_popup_form" };

const remember = (key) => {
  try {
    localStorage.setItem(key, "true");
    sessionStorage.setItem(key, "true");
  } catch {
    // storage blocked: the popup may come back on the next page
  }
};

const remembered = (key) => {
  try {
    return localStorage.getItem(key) === "true" || sessionStorage.getItem(key) === "true";
  } catch {
    return false;
  }
};

// Is the visitor filling in a quote form right now? Then no popup may open by itself.
const isTyping = () => !!document.activeElement?.closest?.("form[data-quote-form]");

export const QuotePopupProvider = ({ children }) => {
  const { pathname } = useLocation();
  const [popup, setPopup] = useState(null); // { mode, formId, product, key } while one is open
  // Contact details (phone / email) stay hidden until a quote/contact form is submitted
  const [isUnlocked, setIsUnlocked] = useState(isContactUnlocked);
  const current = useRef(null);
  const sent = useRef(false);
  const lastButton = useRef("");
  const closedAt = useRef(0);

  useEffect(() => {
    const onUnlock = () => setIsUnlocked(true);
    window.addEventListener(CONTACT_UNLOCKED_EVENT, onUnlock);
    return () => window.removeEventListener(CONTACT_UNLOCKED_EVENT, onUnlock);
  }, []);

  const open = useCallback((mode, product, message, openedBy) => {
    prefillMessage(message);
    sent.current = false;
    current.current = { mode, formId: FORM_IDS[mode], product, key: Date.now() };
    setPopup(current.current);
    trackStep("quote_form_open", { form_id: FORM_IDS[mode], opened_by: openedBy || lastButton.current || "button" });
  }, []);

  // product and message are optional (e.g. from the flange tools): the message is prefilled into the form.
  // Many buttons pass their click event instead, hence the checks.
  const openQuotePopup = useCallback((product, message) => {
    open("quote", typeof product === "string" ? product : "", typeof message === "string" ? message : "");
  }, [open]);
  const openCallbackPopup = useCallback(() => open("callback"), [open]);
  const openContactPopup = useCallback(() => open("contact"), [open]);
  const openExitPopup = useCallback(() => open("exit", "", "", "leaving the page"), [open]);

  const markSent = useCallback(() => { sent.current = true; }, []);

  const closePopup = useCallback(() => {
    if (!current.current) return;
    const { mode, formId } = current.current;
    current.current = null;
    closedAt.current = Date.now();
    remember("remax_rfq_popup_dismissed");
    if (mode === "exit") remember("remax_exit_dismissed");
    if (!sent.current) trackStep("quote_form_close", { form_id: formId });
    setPopup(null);
  }, []);

  // Another page: close the popup (back button) and forget a suggested text nobody changed
  useEffect(() => () => {
    closePopup();
    dropUntouchedPrefill();
  }, [pathname, closePopup]);

  // Attach global functions and click interception for sitewide 'req a call' / 'Request Callback'
  useEffect(() => {
    window.openQuotePopup = openQuotePopup;
    window.openCallbackPopup = openCallbackPopup;

    const handleDocumentClick = (e) => {
      const el = e.target.closest("button, a");
      if (!el) return;
      // Phone and WhatsApp links exist only after a form was sent (contact gate). data-thanks: the form whose thank-you showed it.
      const contactClick = el.protocol === "tel:" ? "phone_call_click" : el.hostname === "wa.me" ? "whatsapp_click" : "";
      if (contactClick) trackStep(contactClick, { link_location: el.closest("[data-thanks]")?.dataset.thanks || "page" });
      const label = (el.getAttribute("aria-label") || el.textContent || "").trim();
      // Only for a popup that this very click opens
      lastButton.current = label.slice(0, 60);
      setTimeout(() => { lastButton.current = ""; }, 0);
      const text = (el.textContent || "").trim().toLowerCase();

      // Match variants of request callback / req a call
      if (
        text.includes("req a call") ||
        text.includes("request callback") ||
        text.includes("request a callback") ||
        text.includes("request a call") ||
        text.includes("request call") ||
        el.getAttribute("aria-label") === "Request Callback"
      ) {
        e.preventDefault();
        e.stopPropagation();
        openCallbackPopup();
      }
    };

    document.addEventListener("click", handleDocumentClick, true);
    return () => {
      document.removeEventListener("click", handleDocumentClick, true);
    };
  }, [openQuotePopup, openCallbackPopup]);

  // Auto-show Instant RFQ Popup for first-time visitors (Home page or any other landing page)
  useEffect(() => {
    const path = window.location.pathname.toLowerCase();
    // Contact and brochure open with their own form in view
    const isExcluded = path.includes("/thank-you") || path.includes("/contact") || path.includes("/brochure");
    // No auto-opening full-screen popup on phones/tablets: Google treats it as an intrusive
    // interstitial (mobile ranking penalty). The sticky bar's "Get Quote" opens it on demand.
    const isMobile = window.matchMedia("(max-width: 1023px)").matches;

    // Not during prerender, or the open modal gets baked into the static HTML.
    if (remembered("remax_rfq_popup_dismissed") || isExcluded || isMobile || window.__PRERENDER__) return undefined;
    const timer = setTimeout(() => {
      // isContactUnlocked: this visitor has already sent us a form
      if (remembered("remax_rfq_popup_dismissed") || current.current || isTyping() || isContactUnlocked()) return;
      open("quote", "", "", "automatic");
    }, 1000); // 1 second: owner wants the quote form shown almost immediately
    return () => clearTimeout(timer);
  }, [open]);

  // Not right after another popup was closed, never again once it was closed, never to someone who already wrote to us
  const mayShowExitPopup = useCallback(
    () => !current.current && !isUnlocked && !isTyping() && !remembered("remax_exit_dismissed") && Date.now() - closedAt.current > 30000,
    [isUnlocked],
  );

  return (
    <QuotePopupContext.Provider
      value={{ popup, isUnlocked, openQuotePopup, openCallbackPopup, openContactPopup, openExitPopup, mayShowExitPopup, closePopup, markSent }}
    >
      {children}
      <PopUp />
    </QuotePopupContext.Provider>
  );
};

export const useQuotePopup = () => useContext(QuotePopupContext);
