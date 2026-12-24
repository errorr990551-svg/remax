import { createElement } from 'react';
import { Link } from 'react-router-dom';

// Keeps a number and its unit on the same line ("60 °C", "8 mm").
export const unit = (x) => (typeof x === 'string' ? x.replace(/(\d) (°C|mm|in|MPa|ksi|kg|lb|bar|km)(?![\w-])/g, '$1\u00a0$2') : x);

// Text from the data files: "[label](/path/)" becomes a link to that page.
export const rich = (text) => {
  if (typeof text !== 'string' || !text.includes('](/')) return unit(text);
  return text.split(/(\[[^\]]+\]\(\/[^)]*\))/).map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\((\/[^)]*)\)$/);
    return m
      ? createElement(Link, { key: i, to: m[2], className: 'font-semibold text-[#B3141A] underline underline-offset-2 hover:text-[#0F172A]' }, m[1])
      : unit(part);
  });
};
