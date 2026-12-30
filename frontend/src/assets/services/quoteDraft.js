import { useSyncExternalStore } from 'react';

// What the visitor has typed, shared by every quote form on the page and kept until the tab is closed. Someone who
// closes the popup or opens another page finds their text again. It stays in the browser: nothing is sent before
// they press the button. An attached file is kept in memory only.
const KEY = 'remax_quote_draft';
const EMPTY = { name: '', company: '', phone: '', email: '', message: '', prefill: '', file: null };
const listeners = new Set();
let draft = null;

const read = () => {
  if (!draft) {
    draft = EMPTY;
    try {
      draft = { ...EMPTY, ...JSON.parse(sessionStorage.getItem(KEY)) };
    } catch {
      // storage blocked or damaged: start empty
    }
  }
  return draft;
};

export const updateDraft = (changes) => {
  draft = { ...read(), ...changes };
  try {
    sessionStorage.setItem(KEY, JSON.stringify({ ...draft, file: null }));
  } catch {
    // storage blocked: the text still lives as long as the page does
  }
  listeners.forEach((notify) => notify());
};

// Name, company, phone and email from an AI assistant (agentTools.js). Whatever the visitor typed stays.
export const fillEmptyFields = (fields) => {
  const now = read();
  updateDraft(Object.fromEntries(Object.entries(fields).filter(([key, value]) => value && !now[key])));
};

// Text a page or tool puts into "What do you need?". Whatever the visitor typed stays.
export const prefillMessage = (text) => {
  if (!text) return;
  const { message, prefill } = read();
  if (message.includes(text)) updateDraft({ prefill: text });
  else updateDraft({ message: !message || message === prefill ? text : `${message}\n${text}`, prefill: text });
};

// A suggested text nobody changed must not follow the visitor to other pages
export const dropUntouchedPrefill = () => {
  const { message, prefill } = read();
  if (prefill) updateDraft({ message: message === prefill ? '' : message, prefill: '' });
};

const subscribe = (notify) => {
  listeners.add(notify);
  return () => listeners.delete(notify);
};

export const useQuoteDraft = () => useSyncExternalStore(subscribe, read);
