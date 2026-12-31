// The list that the MCP tool "search_pages" looks through (public/mcp.php).
import { MAIN_PAGES } from './llms.js';

const SIGNS = { '½': ' 1/2', '¼': ' 1/4', '¾': ' 3/4', 'İ': 'I', 'ğ': 'g' };

/** The words of a text: lower case, letters and numbers apart (A105 -> a 105), no plural s. words() in mcp.php does the same. */
export const words = (text) => ` ${text.replace(/[½¼¾İğ]/g, (c) => SIGNS[c]).toLowerCase()
  .replace(/[^a-z0-9]+/g, ' ')
  .replace(/(?<=[a-z])(?=\d)|(?<=\d)(?=[a-z])/g, ' ')
  .replace(/(?<=[a-z]{3})s\b/g, '')
  .trim()} `;

const headings = (markdown) => [...markdown.matchAll(/^#{2,4} (.+)$/gm)].map(([, h]) => h.replace(/\]\([^)]*\)/g, ' ')).join(' ');

// Main pages come first. Pages of single states and towns are for a search that names the place. Indian towns have
// their page at the top level (/rajkot/).
const PLACE = /^\/(market-area\/.*|export\/[^/]+\/[^/]+\/|[^/]+\/)$/;
const weight = (page) => (page.startsWith('/market-area/') ? 0.7 : MAIN_PAGES.has(page) ? 1.3 : PLACE.test(page) ? 0.7 : 1);

/** [address, title, description, weight, words of the title, the H1, the headings, the description and the address name] */
export const pageIndex = (pages) => pages.map(({ page, title, h1, description, text }) => [
  page, title, description, weight(page), words(title), words(h1), words(headings(text)), words(description),
  words(page.split('/').at(-2)),
]);
