import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { sheet4MetaData } from '../../data/sheet4MetaData.js';
import { newFlangePagesData } from '../../data/newFlangePagesData.js';
import { marketAreaMeta } from '../../data/marketAreaMeta.js';
import { INDIA_STATES } from '../../data/indiaStates.js';
import flangeFaqs from '../../data/flange_faqs.json';

// The 20 pages of the top-20 upgrade also carry the Organization schema (the product schema points to it).
// shortcut: only these pages for now; for every page, push orgSchema in all branches (each page then gets a new sitemap date once).
const ORG_PAGES = new Set([
  '/products/flanges/spectacle-blind-flange/',
  '/standards/en-1092-1/',
  '/products/flanges/blind-flange/',
  '/products/flanges/threaded-flange/',
  '/standards/din-2501/',
  '/products/flanges/socket-weld-flange/',
  '/products/flanges/weld-neck-flange/',
  '/products/flanges/lap-joint-flange/',
  '/oil-gas-pipe-fittings/',
  '/materials/stainless-steel-316-flanges/',
  '/products/flanges/long-weld-neck-flange/',
  '/products/flanges/slip-on-flange/',
  '/materials/alloy-steel-f11-f22-flanges/',
  '/materials/super-duplex-2507-flanges/',
  '/products/flanges/custom-special-flange-manufacturer/',
  '/products/buttweld-fittings/concentric-reducer/',
  '/products/buttweld-fittings/eccentric-reducer/',
  '/products/socket-weld-fittings/socket-weld-nipple-fittings/',
  '/export/usa/',
  '/export/singapore/',
]);

const SEOManager = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const baseUrl = 'https://remaxforge.com';

    // Normalize path with trailing slash for canonical tag (except root '/')
    let canonicalPath = pathname;
    if (canonicalPath !== '/' && !canonicalPath.endsWith('/')) {
      canonicalPath += '/';
    }
    const canonicalUrl = `${baseUrl}${canonicalPath}`;

    // Lookup metadata from Sheet 4 data or fallbacks
    const pageMeta = sheet4MetaData[canonicalPath] || sheet4MetaData[pathname] || {};

    let title = pageMeta.title || 'Flanges & Pipe Fittings Manufacturer India | Remax Forge';
    let description = pageMeta.description || 'ISO 9001 manufacturer of flanges, buttweld & forged fittings in Mumbai. Trusted by ONGC, Tata Steel & L&T. Get a written quote.';
    let type = 'website';
    // First content image actually rendered on the page (skips the navbar logo); falls back to the logo.
    // Guessing /images/<slug>.webp pointed most product & blog schemas at files that do not exist.
    const pageImg = Array.from(document.querySelectorAll('#root img')).find((el) => {
      const src = el.getAttribute('src') || '';
      return src.startsWith('/images/') && !src.includes('REMAX_FORGE_AND_FITTINGS') && !el.closest('nav, header, footer');
    });
    let image = pageImg ? encodeURI(`${baseUrl}${pageImg.getAttribute('src')}`) : `${baseUrl}/images/REMAX_FORGE_AND_FITTINGS-01.webp`;
    let schemas = [];
    let noindex = false;

    // Helper to format names
    const formatName = (slug) => {
      if (!slug) return '';
      if (slug === 'duplex-steel-superduplex-steel-pipe') return 'Duplex Steel Superduplex Steel Pipe';
      if (slug === '180-elbow') return '180° Elbow';
      if (slug === '90-elbow') return '90° Elbow';
      if (slug === '45-elbow') return '45° Elbow';
      return slug.split('-').map(word => {
        if (word.toLowerCase() === 'on') return 'On';
        if (word.toLowerCase() === 'vs') return 'vs';
        return word.charAt(0).toUpperCase() + word.slice(1);
      }).join(' ');
    };

    const makeBreadcrumbs = (items) => ({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      'itemListElement': items.map((item, idx) => ({
        '@type': 'ListItem',
        'position': idx + 1,
        'name': item.name,
        'item': `${baseUrl}${item.path.endsWith('/') || item.path === '/' ? item.path : item.path + '/'}`
      }))
    });

    const breadcrumbsHome = { name: 'Home', path: '/' };

    // City pages: Market Area > state hub (where one exists), matching the visible breadcrumb
    const cityStateCrumbs = (path) => {
      const st = INDIA_STATES.find((s) => s.cities.some((c) => c.path === path));
      if (!st) return null;
      return [{ name: 'Market Area', path: '/market-area/' }, ...(st.hubUrl ? [{ name: st.name, path: st.hubUrl }] : [])];
    };

    // Intermediate levels that are real, indexable hub pages (/products/, /materials/ etc. are 301s)
    const hubNames = {
      '/blogs/': 'Blogs',
      '/export/': 'Export',
      '/market-area/': 'Market Area',
      '/products/flanges/': 'Flanges',
      '/products/socket-weld-fittings/': 'Socket Weld Fittings',
      '/products/buttweld-fittings/': 'Butt Weld Fittings',
      '/products/forged-fittings/': 'Forged Fittings'
    };
    const hubCrumbs = (path) => {
      const segs = path.split('/').filter(Boolean);
      const crumbs = [];
      for (let i = 1; i < segs.length; i++) {
        const hubPath = `/${segs.slice(0, i).join('/')}/`;
        if (hubNames[hubPath]) {
          crumbs.push({ name: hubNames[hubPath], path: hubPath });
        } else if (/^\/(export|market-area)\/[^/]+\/$/.test(hubPath)) {
          crumbs.push({ name: formatName(segs[i - 1]), path: hubPath });
        }
      }
      return crumbs;
    };

    // Standard Organization Schema per Sheet 6 #1
    // No telephone/email here on purpose: contact details are gated behind the quote form (CLAUDE.md)
    const orgSchema = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      '@id': 'https://remaxforge.com/#organization',
      'name': 'Remax Forge & Fittings',
      'url': 'https://remaxforge.com/',
      'logo': `${baseUrl}/images/REMAX_FORGE_AND_FITTINGS-01.webp`,
      'description': 'ISO 9001:2015 certified manufacturer of forged flanges, buttweld fittings and pipe fittings in Mumbai, India.',
      'address': {
        '@type': 'PostalAddress',
        'streetAddress': '135, New Madhav Baug, C.P. Tank Road, Bhuleshwar',
        'addressLocality': 'Mumbai',
        'addressRegion': 'Maharashtra',
        'postalCode': '400004',
        'addressCountry': 'IN'
      },
      'sameAs': [
        'https://www.facebook.com/remaxforgefittings',
        'https://www.linkedin.com/company/remax-forge-fittings/',
        'https://www.instagram.com/remax_forge/',
        'https://www.indiamart.com/remaxforge-fittings/'
      ],
      'contactPoint': {
        '@type': 'ContactPoint',
        'contactType': 'sales',
        'url': 'https://remaxforge.com/contact/',
        'areaServed': ['IN', 'AE', 'SA', 'US'],
        'availableLanguage': ['en', 'hi']
      }
    };

    // Standard LocalBusiness Schema per Sheet 6 #2
    const localBusinessSchema = {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      '@id': 'https://remaxforge.com/#localbusiness',
      'name': 'Remax Forge & Fittings',
      'image': `${baseUrl}/images/REMAX_FORGE_AND_FITTINGS-01.webp`,
      'url': 'https://remaxforge.com/',
      'priceRange': '$$',
      'address': {
        '@type': 'PostalAddress',
        'streetAddress': '135, New Madhav Baug, C.P. Tank Road, Bhuleshwar',
        'addressLocality': 'Mumbai',
        'addressRegion': 'Maharashtra',
        'postalCode': '400004',
        'addressCountry': 'IN'
      },
      'geo': {
        '@type': 'GeoCoordinates',
        'latitude': 18.9530,
        'longitude': 72.8250
      },
      'openingHoursSpecification': {
        '@type': 'OpeningHoursSpecification',
        'dayOfWeek': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        'opens': '09:30',
        'closes': '19:00'
      }
    };

    // Standard WebSite Schema per Sheet 6 #3
    const websiteSchema = {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': 'https://remaxforge.com/#website',
      'url': 'https://remaxforge.com/',
      'name': 'Remax Forge & Fittings',
      'publisher': { '@id': 'https://remaxforge.com/#organization' }
    };

    const parts = canonicalPath.split('/').filter(Boolean);

    if (canonicalPath === '/') {
      schemas.push(orgSchema);
      schemas.push(localBusinessSchema);
      schemas.push(websiteSchema);
      schemas.push(makeBreadcrumbs([breadcrumbsHome]));

    } else if (canonicalPath === '/contact/' || canonicalPath === '/mumbai/') {
      schemas.push(localBusinessSchema);
      schemas.push(makeBreadcrumbs([breadcrumbsHome, ...(cityStateCrumbs(canonicalPath) || []), { name: formatName(parts[0]), path: canonicalPath }]));

    } else if ((canonicalPath.startsWith('/product-details/') || canonicalPath.startsWith('/products/')) && !hubNames[canonicalPath] && !pageMeta.guide) {
      const productSlug = parts[parts.length - 1] || '';
      const productName = pageMeta.product?.name || pageMeta.h1 || formatName(productSlug);

      const productSchema = {
        '@context': 'https://schema.org',
        '@type': 'Product',
        'name': productName,
        'image': image,
        'description': description,
        'brand': { '@type': 'Brand', 'name': 'Remax Forge & Fittings' },
        'manufacturer': { '@id': 'https://remaxforge.com/#organization' },
        'material': 'Stainless Steel, Carbon Steel, Alloy Steel, Duplex',
        // No offers/price/stock/rating: owner rule, never publish prices or stock that are not real (see CLAUDE.md)
      };
      // Optional per-page product facts from sheet4MetaData (alternate names, real specs)
      if (pageMeta.product) {
        const { additionalProperty, ...productFacts } = pageMeta.product;
        Object.assign(productSchema, productFacts);
        if (additionalProperty) {
          productSchema.additionalProperty = additionalProperty.map((prop) => ({ '@type': 'PropertyValue', ...prop }));
        }
      }
      schemas.push(productSchema);

      const rawFaqs = flangeFaqs[productSlug]; // CommercialFlangePage pages emit their own through BuyerGuide
      // Fitting pages emit their visible FAQs via FittingBuyerGuide; these would be a second, invisible FAQPage.
      if (rawFaqs && rawFaqs.length > 0 && !/^\/products\/(buttweld|socket-weld)-fittings\//.test(canonicalPath)) {
        schemas.push({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          'mainEntity': rawFaqs.map(f => ({
            '@type': 'Question',
            'name': f.question || f.q,
            'acceptedAnswer': { '@type': 'Answer', 'text': f.answer || f.a }
          }))
        });
      }

      schemas.push(makeBreadcrumbs([
        breadcrumbsHome,
        ...hubCrumbs(canonicalPath),
        { name: productName, path: canonicalPath }
      ]));

    } else if ((canonicalPath.startsWith('/blogs/') && parts.length > 1) || pageMeta.guide) {
      // pageMeta.guide: a buyer guide that lives under a product (bulk orders, plate price), not a product itself
      type = 'article';

      const articleSchema = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        'headline': title,
        'image': image,
        'author': { '@type': 'Organization', 'name': 'Remax Forge & Fittings', '@id': 'https://remaxforge.com/#organization' },
        'publisher': { '@id': 'https://remaxforge.com/#organization' },
        'datePublished': pageMeta.article?.datePublished || '2025-10-10',
        'dateModified': pageMeta.article?.dateModified || '2026-08-10',
        'mainEntityOfPage': canonicalUrl
      };
      schemas.push(articleSchema);
      schemas.push(makeBreadcrumbs([
        breadcrumbsHome,
        ...(pageMeta.crumbs || hubCrumbs(canonicalPath)),
        { name: pageMeta.h1 || title, path: canonicalPath }
      ]));

    } else {
      const citySlug = parts[parts.length - 1]?.toLowerCase() || '';
      const cityData = marketAreaMeta[citySlug];
      if (cityData) {
        title = cityData.title || title;
        description = cityData.description || description;
      }

      schemas.push(makeBreadcrumbs([
        breadcrumbsHome,
        ...(cityStateCrumbs(canonicalPath) || hubCrumbs(canonicalPath)),
        { name: pageMeta.h1 || formatName(parts[parts.length - 1] || 'Page'), path: canonicalPath }
      ]));
    }

    if (ORG_PAGES.has(canonicalPath)) schemas.unshift(orgSchema);

    const knownStaticPaths = new Set([
      '/', '/contact/', '/about-us/', '/quality/', '/certification/', '/certificates/',
      '/career/', '/brochure/', '/market-area/', '/export/', '/oil-gas-pipe-fittings/',
      '/pipe-fittings-manufacturer-india/', '/buttweld-fittings-exporter-india/',
      '/blogs/'
    ]);

    const isKnownPath = 
      knownStaticPaths.has(canonicalPath) ||
      Boolean(pageMeta.title) ||
      Boolean(sheet4MetaData[canonicalPath]) ||
      Boolean(sheet4MetaData[pathname]) ||
      Boolean(newFlangePagesData[canonicalPath]) ||
      Boolean(newFlangePagesData[pathname]) ||
      canonicalPath.startsWith('/tech-info/') ||
      canonicalPath.startsWith('/export/') ||
      canonicalPath.startsWith('/market-area/') ||
      canonicalPath.startsWith('/materials/') ||
      canonicalPath.startsWith('/standards/') ||
      canonicalPath.startsWith('/industries/') ||
      canonicalPath.startsWith('/blogs/') ||
      Boolean(marketAreaMeta[parts[parts.length - 1]?.toLowerCase()]);

    if (!isKnownPath) {
      title = '404 - Page Not Found | Remax Forge & Fittings';
      description = 'The page you requested could not be found. Please check the URL or return to our homepage.';
      noindex = true;
    }

    // Update document title
    document.title = title;

    // Helper functions for meta tags
    const setMetaTag = (name, content) => {
      if (!content) return;
      let tag = document.querySelector(`meta[name="${name}"]`);
      if (tag) {
        tag.setAttribute('content', content);
      } else {
        tag = document.createElement('meta');
        tag.setAttribute('name', name);
        tag.setAttribute('content', content);
        document.head.appendChild(tag);
      }
    };

    const setPropertyTag = (property, content) => {
      if (!content) return;
      let tag = document.querySelector(`meta[property="${property}"]`);
      if (tag) {
        tag.setAttribute('content', content);
      } else {
        tag = document.createElement('meta');
        tag.setAttribute('property', property);
        tag.setAttribute('content', content);
        document.head.appendChild(tag);
      }
    };

    const setLinkTag = (rel, href, attributes = {}) => {
      if (!href) return;
      const selector = attributes.hreflang ? `link[rel="${rel}"][hreflang="${attributes.hreflang}"]` : `link[rel="${rel}"]`;
      let tag = document.querySelector(selector);
      if (tag) {
        tag.setAttribute('href', href);
      } else {
        tag = document.createElement('link');
        tag.setAttribute('rel', rel);
        tag.setAttribute('href', href);
        Object.keys(attributes).forEach(key => {
          tag.setAttribute(key, attributes[key]);
        });
        document.head.appendChild(tag);
      }
    };

    // Remove legacy meta keywords tag per Sheet 3 #7
    const oldKeywordsTag = document.querySelector('meta[name="keywords"]');
    if (oldKeywordsTag) {
      oldKeywordsTag.remove();
    }

    // Indexing
    setMetaTag('robots', noindex ? 'noindex, nofollow' : 'index, follow');

    // Basic Meta
    setMetaTag('description', description);

    // Canonical Tag (Self-referencing with trailing slash)
    setLinkTag('canonical', canonicalUrl);

    // Hreflang Tags
    setLinkTag('alternate', canonicalUrl, { hreflang: 'en' });
    setLinkTag('alternate', canonicalUrl, { hreflang: 'x-default' });

    // Open Graph
    setPropertyTag('og:title', title);
    setPropertyTag('og:description', description);
    setPropertyTag('og:url', canonicalUrl);
    setPropertyTag('og:image', image);
    setPropertyTag('og:type', type);
    setPropertyTag('og:site_name', 'Remax Forge & Fittings');
    setPropertyTag('og:locale', 'en_IN');

    setMetaTag('twitter:card', 'summary_large_image');
    setMetaTag('twitter:title', title);
    setMetaTag('twitter:description', description);
    setMetaTag('twitter:image', image);

    // Inject JSON-LD Schemas
    document.querySelectorAll('script[type="application/ld+json"]:not([data-page-schema])').forEach(script => script.remove());

    schemas.forEach(schema => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.text = JSON.stringify(schema);
      document.head.appendChild(script);
    });

  }, [pathname]);

  return null;
};

export default SEOManager;

