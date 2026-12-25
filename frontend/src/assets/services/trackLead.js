const GA4 = 'G-3KREY3BL81';

// The steps of the quote form, so the owner can see where visitors stop: quote_form_view (a form on the page came into
// view), quote_form_open (popup), quote_form_start (first text), quote_form_error, quote_form_close (popup closed
// without sending), generate_lead (sent) and quote_form_file (the photo or drawing that follows it: arrived or lost).
// They show up under Events in GA4 and as filters for the recordings in Microsoft Clarity. Never pass anything the
// visitor typed.
// gtag() is defined inline in index.html, so calls made before gtag.js has loaded are queued.
export const trackStep = (event, params = {}) => {
  window.clarity?.('event', event);
  window.gtag?.('event', event, { send_to: GA4, ...params });
  window.dataLayer?.push({ event, page_path: window.location.pathname, ...params }); // for Google Tag Manager
};

// A quote, contact or callback form was sent and arrived: also a Google Ads conversion
export const trackLead = (formId, params = {}) => {
  window.gtag?.('event', 'conversion', { send_to: 'AW-18254252296/Hd6pCKHMlcIcEIiSp4BE', value: 1.0, currency: 'INR' });
  trackStep('generate_lead', { form_id: formId, ...params });
};
