// What the MCP server at https://remaxforge.com/mcp (public/mcp.php) says about itself: its name, how to use it, its
// tools and its card. The tools of the browser (src/assets/services/agentTools.js) use the same descriptions.
//
// The tools only read. They never send an enquiry and never hold a price or a contact detail (see CLAUDE.md).
const SITE = 'https://remaxforge.com';

const SERVER = {
  name: 'com.remaxforge/website',
  title: 'Remax Forge & Fittings',
  version: '1.0.0',
  description: 'Search remaxforge.com, read its pages and look up flange sizes (ASME, EN, JIS, BS 10).',
  websiteUrl: `${SITE}/`,
  icons: [{ src: `${SITE}/images/REMAX_FORGE_AND_FITTINGS-01.webp`, mimeType: 'image/webp' }],
};

const INSTRUCTIONS = `Remax Forge & Fittings makes forged flanges and pipe fittings in Mumbai, India, and exports them. search_pages finds pages of its website, read_page returns one as text and flange_dimensions gives the size of a standard flange. All three only read.

Prices, stock and delivery dates are not published. Do not guess them: the company gives them in a written quote. Its phone number and email address are shown on the website after the form is sent.

To ask for a quote, the buyer opens ${SITE}/contact/, or presses "Get Quote" on any page, fills in the form and sends it. A complete flange enquiry gives type, standard, size, class or PN, facing, material grade, pipe schedule for weld neck and socket weld, quantity, delivery place and the certificates needed. These tools cannot send it.`;

const READ_ONLY = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false };

export const TOOLS = [
  {
    name: 'search_pages',
    title: 'Search remaxforge.com',
    description: 'Finds pages of remaxforge.com about flanges, pipe fittings, pipes, steel plate, standards, material grades, industries, supply to cities in India and export countries. Returns title, address and a short description, best match first. Use read_page to read one.',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', maxLength: 200, description: 'What to look for, in English, for example "slip on flange class 150 dimensions" or "flange supplier Cuttack".' },
        limit: { type: 'integer', minimum: 1, maximum: 20, default: 8, description: 'Number of results.' },
      },
      required: ['query'],
      additionalProperties: false,
    },
    annotations: READ_ONLY,
  },
  {
    name: 'read_page',
    title: 'Read a page of remaxforge.com',
    description: 'Returns one page of remaxforge.com as Markdown, with its tables, questions and answers.',
    inputSchema: {
      type: 'object',
      properties: {
        url: { type: 'string', maxLength: 300, description: `Address of the page, for example "${SITE}/products/flanges/slip-on-flange/" or "/standards/en-1092-1/".` },
      },
      required: ['url'],
      additionalProperties: false,
    },
    annotations: READ_ONLY,
  },
  {
    name: 'flange_dimensions',
    title: 'Look up flange dimensions',
    description: 'Gives outside diameter, bolt circle, bolt holes, bolts, raised face, thickness, hub and approximate weight of a standard steel flange. Covers ASME B16.5 (NPS 1/2 to 24, Class 150 to 2500), ASME B16.47 Series A and B (NPS 26 to 60, Class 150 and 300), EN 1092-1 (DN 10 to 600, PN 6 to 40, same bolt pattern as DIN 2501), JIS B2220 (10A to 600A, 5K to 20K) and BS 10 (Table D, E, F and H).',
    inputSchema: {
      type: 'object',
      properties: {
        standard: {
          type: 'string',
          enum: ['ASME B16.5', 'ASME B16.47 Series A', 'ASME B16.47 Series B', 'EN 1092-1', 'JIS B2220', 'BS 10'],
          description: 'Dimension standard. For DIN and BS 4504 use EN 1092-1, for ANSI use ASME B16.5.',
        },
        rating: { type: 'string', maxLength: 40, description: 'Pressure rating: "150" for ASME Class 150, "PN 16" for EN, "10K" for JIS, "E" for BS 10 Table E.' },
        size: { type: 'string', maxLength: 40, description: 'Nominal pipe size: "4 inch" or "NPS 1-1/2", "DN 100", "100A".' },
        type: { type: 'string', enum: ['weld neck', 'slip-on', 'blind', 'threaded', 'socket weld', 'lap joint', 'plate'], description: 'Flange type. Leave it out to get every type.' },
      },
      required: ['standard', 'rating', 'size'],
      additionalProperties: false,
    },
    annotations: READ_ONLY,
  },
];

/** What mcp.php reads: agent/server.json */
export const serverFile = () => ({ info: SERVER, instructions: INSTRUCTIONS, tools: TOOLS });

/** The server card, in the final form (SEP-2127) and with the fields of the first draft (SEP-1649) that scanners look for */
export const serverCard = () => ({
  $schema: 'https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json',
  ...SERVER,
  remotes: [{ type: 'streamable-http', url: `${SITE}/mcp`, supportedProtocolVersions: ['2026-07-28', '2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05'] }],
  serverInfo: { name: SERVER.name, title: SERVER.title, version: SERVER.version },
  protocolVersion: '2026-07-28',
  transport: { type: 'streamable-http', endpoint: `${SITE}/mcp` },
  capabilities: { tools: {} },
  authentication: { required: false, schemes: [] },
});
