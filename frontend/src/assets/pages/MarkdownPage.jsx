import React, { useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, ChevronRight } from 'lucide-react';
import { Text, Block, HERO_LINK } from '../components/common/MdText.jsx';
import HeroQuote from '../components/common/HeroQuote.jsx';
import { PageSchema, faqSchema } from '../components/common/usePageSchema.js';
import { hubNames } from '../components/common/SEOManager.jsx';
import { sheet4MetaData } from '../data/sheet4MetaData.js';
import { parse, plain, faqs } from '../content/markdown.js';

// A page written in markdown (assets/content, see routes.jsx). Title, description and breadcrumb name come
// from data/sheet4MetaData.js; the quote form at the end of the page (#rfq) is added for every page by App.jsx.

const MarkdownPage = ({ markdown }) => {
  const { pathname } = useLocation();
  const path = pathname.endsWith('/') ? pathname : `${pathname}/`;
  const blocks = useMemo(() => parse(markdown), [markdown]);
  const [h1, ...rest] = blocks;
  const intro = rest[0]?.type === 'p' ? rest.shift() : null;
  const meta = sheet4MetaData[path] || {};
  const hubs = Object.entries(hubNames).filter(([hub]) => path.startsWith(hub) && hub !== path);
  const questions = faqs(blocks);
  const title = plain(h1.text);
  let label = title; // tables are named after the heading above them

  return (
    <div className="min-h-screen bg-slate-50 pt-20 font-sans">
      <PageSchema schemas={questions.length ? [faqSchema(questions)] : []} />
      <header className="bg-[#0F172A] text-white">
        {/* Phones: the quote button straight under the heading (order), so it is in the first screen however long the intro */}
        <div className="max-w-5xl mx-auto flex flex-col px-4 sm:block sm:px-6 lg:px-8 pt-10 pb-12">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-slate-300 mb-6">
            <Link to="/" aria-label="Home" className="hover:text-white"><Home size={14} aria-hidden="true" /></Link>
            {hubs.map(([to, name]) => (
              <React.Fragment key={to}>
                <ChevronRight size={14} aria-hidden="true" />
                <Link to={to} className="hover:text-white">{name}</Link>
              </React.Fragment>
            ))}
            <ChevronRight size={14} aria-hidden="true" />
            <span aria-current="page" className="font-medium text-white">{meta.crumb || title}</span>
          </nav>
          <h1 className="max-w-4xl text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">{title}</h1>
          {intro && <p className="order-1 mt-6 max-w-3xl text-lg md:text-xl leading-relaxed text-slate-100"><Text text={intro.text} linkClass={HERO_LINK} /></p>}
          <HeroQuote className="mt-6 flex sm:mt-8" />
        </div>
      </header>

      <div className="max-w-5xl mx-auto sm:px-6 lg:px-8 sm:py-10">
        <article className="space-y-4 bg-white px-4 py-8 text-[17px] leading-relaxed text-slate-700 sm:rounded-2xl sm:border sm:border-slate-200 sm:p-10 sm:shadow-sm">
          {rest.map((block, i) => {
            if (/^h[23]$/.test(block.type)) label = plain(block.text);
            return <Block key={i} block={block} label={label} />;
          })}
        </article>
      </div>
    </div>
  );
};

export default MarkdownPage;
