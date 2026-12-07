import React, { createContext, useContext, useState, useEffect } from "react";
import PopUp from "../pages/PopUp.jsx";
import { isContactUnlocked, unlockContactDetails, CONTACT_UNLOCKED_EVENT } from "../data/contactDetails.js";

const QuotePopupContext = createContext();

export const QuotePopupProvider = ({ children }) => {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [quoteProduct, setQuoteProduct] = useState("");
  const [quoteMessage, setQuoteMessage] = useState("");
  const [isCallbackOpen, setIsCallbackOpen] = useState(false);
  // Contact details (phone / email) stay hidden until a quote/contact form is submitted
  const [isUnlocked, setIsUnlocked] = useState(isContactUnlocked);

  useEffect(() => {
    const onUnlock = () => setIsUnlocked(true);
    window.addEventListener(CONTACT_UNLOCKED_EVENT, onUnlock);
    return () => window.removeEventListener(CONTACT_UNLOCKED_EVENT, onUnlock);
  }, []);

  // message: optional spec text (e.g. from the flange tools) prefilled into the quote form
  const openQuotePopup = (productName = "", message = "") => {
    setQuoteProduct(typeof productName === "string" ? productName : "");
    setQuoteMessage(typeof message === "string" ? message : "");
    setIsQuoteOpen(true);
  };

  const closeQuotePopup = () => {
    setIsQuoteOpen(false);
  };

  const openCallbackPopup = () => {
    setIsCallbackOpen(true);
  };

  const closeCallbackPopup = () => {
    setIsCallbackOpen(false);
  };

  const unlockDetails = () => {
    unlockContactDetails();
  };

  // Attach global functions and click interception for sitewide 'req a call' / 'Request Callback'
  useEffect(() => {
    window.openQuotePopup = openQuotePopup;
    window.openCallbackPopup = openCallbackPopup;

    const handleDocumentClick = (e) => {
      const el = e.target.closest("button, a");
      if (!el) return;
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
  }, []);

  // Auto-show Instant RFQ Popup for first-time visitors (Home page or any other landing page)
  useEffect(() => {
    const isDismissed =
      localStorage.getItem("remax_rfq_popup_dismissed") === "true" ||
      sessionStorage.getItem("remax_rfq_popup_dismissed") === "true";

    const path = window.location.pathname.toLowerCase();
    const isExcluded = path.includes("/thank-you") || path.includes("/contact");
    // No auto-opening full-screen popup on phones/tablets: Google treats it as an intrusive
    // interstitial (mobile ranking penalty). The sticky bar's "Get Quote" opens it on demand.
    const isMobile = window.matchMedia("(max-width: 1023px)").matches;

    // Not during prerender, or the open modal gets baked into the static HTML.
    if (!isDismissed && !isExcluded && !isMobile && !window.__PRERENDER__) {
      const timer = setTimeout(() => {
        const stillNotDismissed =
          localStorage.getItem("remax_rfq_popup_dismissed") === "true" ||
          sessionStorage.getItem("remax_rfq_popup_dismissed") === "true";
        if (!stillNotDismissed) {
          openQuotePopup();
        }
      }, 1000); // 1 second: owner wants the quote form shown almost immediately

      return () => clearTimeout(timer);
    }
  }, []);

  return (
    <QuotePopupContext.Provider
      value={{
        isQuoteOpen,
        openQuotePopup,
        closeQuotePopup,
        quoteProduct,
        quoteMessage,
        isCallbackOpen,
        openCallbackPopup,
        closeCallbackPopup,
        isUnlocked,
        unlockDetails,
      }}
    >
      {children}

      {/* Global Image 2 'Send Us a Message' Popup (Triggered sitewide on 'Request Callback' / 'req a call') */}
      <PopUp
        isOpen={isCallbackOpen}
        onClose={closeCallbackPopup}
        autoShow={false}
        onSuccess={unlockDetails}
      />
    </QuotePopupContext.Provider>
  );
};

export const useQuotePopup = () => useContext(QuotePopupContext);

