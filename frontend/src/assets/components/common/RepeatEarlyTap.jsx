import { useEffect } from 'react';
import { updateDraft } from '../../services/quoteDraft.js';

// Takes over what the visitor did before React was ready (kept by the script in index.html): the last button they
// tapped, such as Get Quote, and what they typed into a quote form or sent.
const RepeatEarlyTap = () => {
  useEffect(() => {
    const { typed, typedIn, sentForm } = window.repeatEarlyTap?.() || {};
    const quoteForm = (id) => document.querySelector(`form[data-quote-form="${id}"]`);
    if (typedIn) {
      updateDraft(typed);
      quoteForm(typedIn[0])?.elements[typedIn[1]]?.focus({ preventScroll: true });
    }
    if (sentForm) setTimeout(() => quoteForm(sentForm)?.querySelector('[type=submit]').click(), 0); // once the fields hold the text again
  }, []);
  return null;
};

export default RepeatEarlyTap;
