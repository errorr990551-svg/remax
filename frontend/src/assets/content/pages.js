// The pages written in markdown: one file per URL (products/flanges/blind-flange.md is /products/flanges/blind-flange/),
// shown by pages/MarkdownPage.jsx. Titles, descriptions and the short breadcrumb name live in data/sheet4MetaData.js.
export const mdPages = Object.fromEntries(
  Object.entries(import.meta.glob('./**/*.md', { query: '?raw', import: 'default' })).map(([file, load]) => [`${file.slice(1, -3)}/`, load]),
);

// These pages leave out the claims the owner has not confirmed (30-minute quote, gift card, client names), also in the
// quote form and the popup that every page shares. Works with or without the trailing slash.
export const isMdPage = (pathname) => Boolean(mdPages[pathname.replace(/\/?$/, '/')]);
