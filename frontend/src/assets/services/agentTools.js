// Tools for AI assistants that work inside the visitor's browser (WebMCP). index.html loads this file only where the
// browser offers them. It runs before the page itself does, so it must not import anything the page uses
// (vite.config.js checks that).
//
// They look something up, or open the quote form with the buyer's words in it. They never send an enquiry and never
// return a price or a contact detail. The buyer checks the form and presses the button. So no form of this site may get
// the attributes "toolname" or "toolautosubmit" (see "Contact gate" and "Quote popup" in CLAUDE.md).
import { TOOLS } from '../../../agents/mcp.js';

// Our MCP server (public/mcp.php) answers, so an assistant in the browser and one outside get the same text
const lookUp = (name) => async (input, options) => {
  const response = await fetch('/mcp', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name, arguments: input } }),
    signal: options?.signal,
  });
  const { result, error } = await response.json();
  if (error) throw new Error(error.message);
  return result;
};

const text = (value, max) => (typeof value === 'string' ? value.trim().slice(0, max) : '');

const formIsOpen = () => !!document.querySelector('[role="dialog"] form[data-quote-form]');

const openQuoteForm = async ({ enquiry, name, company, phone, email }) => {
  const person = { name: text(name, 100), company: text(company, 100), phone: text(phone, 40), email: text(email, 100) };
  // Until the form stays open: the page may still be starting, and a change of page closes the popup
  for (let i = 0; i < 50; i += 1) {
    if (!i || !formIsOpen()) window.openFilledQuotePopup?.(text(enquiry, 3000), person); // see QuotePopupContext
    await new Promise((done) => { setTimeout(done, 200); });
    if (formIsOpen()) {
      return { content: [{ type: 'text', text: 'The quote form is open on the screen with this enquiry in it. Nothing has been sent. Ask the buyer to check it, add name, phone number and email address if they are missing, and press "Get my written quote". The company answers with a written quote by email.' }] };
    }
  }
  throw new Error('The quote form did not open. Reload the page and try again.');
};

const optional = (what) => ({ type: 'string', maxLength: 100, description: `${what}, only if the buyer gave it.` });

const PAGE_TOOLS = [
  ...TOOLS.map((tool) => ({ ...tool, execute: lookUp(tool.name) })),
  {
    name: 'open_quote_form',
    title: 'Open the quote form',
    description: 'Opens the quote form of Remax Forge & Fittings on this page and writes what the buyer needs into it. Use it when the buyer wants a price, stock, a delivery date or a quote, because the website does not publish them. It sends nothing: the buyer checks the form and presses the button.',
    inputSchema: {
      type: 'object',
      properties: {
        enquiry: { type: 'string', maxLength: 3000, description: 'What the buyer needs, one line for each item. For flanges: type, standard, size, class or PN, facing, material grade, pipe schedule for weld neck and socket weld, quantity. Then delivery place and certificates.' },
        name: optional('Name of the buyer'),
        company: optional('Company'),
        phone: optional('Phone number with country code'),
        email: optional('Email address, to which the quote goes'),
      },
      required: ['enquiry'],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: false, consequentialHint: false },
    execute: openQuoteForm,
  },
];

// Browsers with the final interface have it on document, earlier ones on navigator. A tool that is already there is
// refused by the browser, which is fine.
const register = async (context, tool) => context.registerTool(tool);
for (const context of new Set([document.modelContext, navigator.modelContext].filter(Boolean))) {
  PAGE_TOOLS.forEach((tool) => register(context, tool).catch(() => {}));
}
