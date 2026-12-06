import {
  BRAGA_FAQS,
  BRAGA_SERVICES,
  BUSINESS_DOMAIN,
  BUSINESS_NAME,
  CITY_NAME,
  EMAIL_ADDRESS,
  GBP_URL,
  PHONE_NUMBER_DISPLAY,
  PHONE_NUMBER_INTL,
  POSTAL_CODE,
  STREET_ADDRESS,
} from '../data/bragaContent.ts';
import {
  RouteConfig,
  SITE_CANONICAL_DOMAIN,
  getCanonicalUrl,
  getRouteConfig,
} from '../data/routes.ts';
import { SERVICE_PAGES } from '../data/servicePagesContent.ts';

export function buildRouteJsonLd(route: RouteConfig): object {
  const canonicalUrl = getCanonicalUrl(route.path);
  const orgId = `${SITE_CANONICAL_DOMAIN}/#organization`;
  const websiteId = `${SITE_CANONICAL_DOMAIN}/#website`;

  const servicePageData =
    route.id in SERVICE_PAGES
      ? SERVICE_PAGES[route.id as keyof typeof SERVICE_PAGES]
      : null;

  const faqsForSchema = servicePageData
    ? servicePageData.faqs
    : route.id === 'home'
      ? BRAGA_FAQS
      : [];

  const graph: object[] = [
    {
      '@type': 'WebSite',
      '@id': websiteId,
      url: `${SITE_CANONICAL_DOMAIN}/`,
      name: BUSINESS_NAME,
      inLanguage: 'pt-PT',
    },
    {
      '@type': 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: route.seoTitle,
      description: route.seoDescription,
      isPartOf: { '@id': websiteId },
      about: { '@id': orgId },
      mainEntity: { '@id': orgId },
      inLanguage: 'pt-PT',
    },
    {
      '@type': ['ProfessionalService', 'LocalBusiness'],
      '@id': orgId,
      name: BUSINESS_NAME,
      alternateName: ['TOPOGRAFO BRAGA', BUSINESS_DOMAIN],
      description:
        'Gabinete técnico de topografia em Braga especializado em levantamentos topográficos ETRS89, implantação de obra, retificação de áreas, BUPi, partilhas e levantamentos arquitetónicos.',
      url: `${SITE_CANONICAL_DOMAIN}/`,
      image: `${SITE_CANONICAL_DOMAIN}/og-image.svg`,
      telephone: `+${PHONE_NUMBER_INTL}`,
      email: EMAIL_ADDRESS,
      priceRange: '€€',
      currenciesAccepted: 'EUR',
      paymentAccepted: 'Transferência Bancária, MB WAY, Multibanco, Numerário',
      inLanguage: 'pt-PT',
      address: {
        '@type': 'PostalAddress',
        streetAddress: STREET_ADDRESS,
        postalCode: POSTAL_CODE,
        addressLocality: CITY_NAME,
        addressRegion: CITY_NAME,
        addressCountry: 'PT',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 41.5454,
        longitude: -8.4265,
      },
      hasMap: GBP_URL,
      areaServed: {
        '@type': 'City',
        name: CITY_NAME,
        addressCountry: 'PT',
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: [
            'Monday',
            'Tuesday',
            'Wednesday',
            'Thursday',
            'Friday',
            'Saturday',
            'Sunday',
          ],
          opens: '00:00',
          closes: '23:59',
        },
      ],
      sameAs: [`https://wa.me/${PHONE_NUMBER_INTL}`, GBP_URL],
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: `+${PHONE_NUMBER_INTL}`,
        contactType: 'customer service',
        availableLanguage: ['Portuguese'],
        areaServed: 'PT',
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Serviços de Topografia em Braga',
        itemListElement: BRAGA_SERVICES.slice(0, 6).map((srv, idx) => ({
          '@type': 'Offer',
          position: idx + 1,
          itemOffered: {
            '@type': 'Service',
            name: srv.title,
            url: `${SITE_CANONICAL_DOMAIN}${srv.href}`,
            areaServed: { '@type': 'City', name: CITY_NAME },
            provider: { '@id': orgId },
          },
        })),
      },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${canonicalUrl}#breadcrumb`,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Início',
          item: `${SITE_CANONICAL_DOMAIN}/`,
        },
        ...(route.path !== '/'
          ? [
              {
                '@type': 'ListItem',
                position: 2,
                name: route.breadcrumbLabel,
                item: canonicalUrl,
              },
            ]
          : []),
      ],
    },
  ];

  if (faqsForSchema.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${canonicalUrl}#faq`,
      mainEntity: faqsForSchema.map((qa) => ({
        '@type': 'Question',
        name: qa.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: qa.answer,
        },
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

export function applySeoToDocument(rawPath: string): void {
  if (typeof document === 'undefined') return;
  const route = getRouteConfig(rawPath);
  if (!route) {
    document.title = `Página Não Encontrada — ${BUSINESS_NAME} (${PHONE_NUMBER_DISPLAY})`;
    return;
  }

  const canonicalUrl = getCanonicalUrl(route.path);
  document.title = route.seoTitle;

  const setMeta = (attr: 'name' | 'property', key: string, value: string) => {
    const el = document.querySelector(`meta[${attr}="${key}"]`);
    if (el) el.setAttribute('content', value);
  };

  setMeta('name', 'description', route.seoDescription);
  setMeta('property', 'og:title', route.seoTitle);
  setMeta('property', 'og:description', route.seoDescription);
  setMeta('property', 'og:url', canonicalUrl);
  setMeta('name', 'twitter:title', route.seoTitle);
  setMeta('name', 'twitter:description', route.seoDescription);

  const canLink = document.querySelector('link[rel="canonical"]');
  if (canLink) canLink.setAttribute('href', canonicalUrl);

  const schemaEl = document.getElementById('gbp-schema-jsonld');
  if (schemaEl) {
    schemaEl.textContent = JSON.stringify(buildRouteJsonLd(route));
  }
}

export function transformHtmlForRoute(baseHtml: string, route: RouteConfig, renderedBodyHtml: string): string {
  const canonicalUrl = getCanonicalUrl(route.path);
  const schemaJson = JSON.stringify(buildRouteJsonLd(route), null, 2);

  let html = baseHtml;
  html = html.replace(/<title>[^<]*<\/title>/i, `<title>${route.seoTitle}</title>`);
  html = html.replace(
    /<meta\s+name="description"[\s\S]*?\/>/i,
    `<meta name="description" content="${route.seoDescription}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"[^>]*\/?>/i,
    `<meta property="og:title" content="${route.seoTitle}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"[\s\S]*?\/>/i,
    `<meta property="og:description" content="${route.seoDescription}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"[^>]*\/?>/i,
    `<meta property="og:url" content="${canonicalUrl}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"[^>]*\/?>/i,
    `<link rel="canonical" href="${canonicalUrl}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"[^>]*\/?>/i,
    `<meta name="twitter:title" content="${route.seoTitle}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"[\s\S]*?\/>/i,
    `<meta name="twitter:description" content="${route.seoDescription}" />`
  );
  html = html.replace(
    /<script\s+id="gbp-schema-jsonld"\s+type="application\/ld\+json">[\s\S]*?<\/script>/i,
    `<script id="gbp-schema-jsonld" type="application/ld+json">\n${schemaJson}\n    </script>`
  );
  html = html.replace(
    /<div\s+id="root"><\/div>/i,
    `<div id="root">${renderedBodyHtml}</div>`
  );

  return html;
}
