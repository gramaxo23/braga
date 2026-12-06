import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  BUSINESS_NAME,
  BUSINESS_DOMAIN,
  FULL_ADDRESS,
  GBP_URL,
  PHONE_NUMBER_RAW,
  PHONE_NUMBER_INTL,
  PHONE_NUMBER_DISPLAY,
  EMAIL_ADDRESS,
  buildTelLink,
  buildWhatsAppLink,
  isValidPortuguesePhone,
  BRAGA_SERVICES,
  BRAGA_FAQS,
} from './bragaContent.ts';
import { ROUTES, SITE_CANONICAL_DOMAIN, getCanonicalUrl, getRouteConfig } from './routes.ts';
import { SERVICE_PAGES } from './servicePagesContent.ts';
import { buildRouteJsonLd, transformHtmlForRoute } from '../utils/seoDocument.ts';
import { validateContactFields } from '../utils/contactForm.ts';

test('Braga contact constants align with Google Business Profile', () => {
  assert.equal(BUSINESS_NAME, 'Topógrafo Braga');
  assert.equal(BUSINESS_DOMAIN, 'topografobraga.pt');
  assert.equal(SITE_CANONICAL_DOMAIN, 'https://topografobraga.pt');
  assert.equal(FULL_ADDRESS, 'R. do Raio, 4700-920 Braga');
  assert.equal(GBP_URL, 'https://share.google/VBClb7DUn8koaDrFo');
  assert.equal(PHONE_NUMBER_RAW, '927154155');
  assert.equal(PHONE_NUMBER_INTL, '351927154155');
  assert.equal(PHONE_NUMBER_DISPLAY, '927 154 155');
  assert.equal(EMAIL_ADDRESS, 'gramaxo23@gmail.com');
  assert.equal(buildTelLink(), 'tel:+351927154155');
  assert.equal(buildWhatsAppLink(), 'https://wa.me/351927154155');
});

test('isValidPortuguesePhone validates 9-digit PT numbers', () => {
  assert.equal(isValidPortuguesePhone('927 154 155'), true);
  assert.equal(isValidPortuguesePhone('+351 927 154 155'), true);
  assert.equal(isValidPortuguesePhone('253 123 456'), true);
  assert.equal(isValidPortuguesePhone('12345'), false);
});

test('validateContactFields enforces name, valid email, and optional valid PT phone', () => {
  assert.ok(
    validateContactFields({
      name: '',
      email: 'teste@exemplo.pt',
      phone: '',
      location: 'Braga',
      service: 'Levantamento Topográfico de Terreno / Lote',
      notes: '',
      botField: '',
    })
  );
  assert.ok(
    validateContactFields({
      name: 'João',
      email: 'invalido@.',
      phone: '',
      location: 'Braga',
      service: 'Levantamento Topográfico de Terreno / Lote',
      notes: '',
      botField: '',
    })
  );
  assert.equal(
    validateContactFields({
      name: 'João',
      email: 'joao@exemplo.pt',
      phone: '927 154 155',
      location: 'Nogueira',
      service: 'Levantamento Topográfico de Terreno / Lote',
      notes: '',
      botField: '',
    }),
    null
  );
});

test('all 9 routes have unique topografobraga.pt canonicals, titles, descriptions, and valid JSON-LD', () => {
  const titles = new Set<string>();
  const descriptions = new Set<string>();
  const canonicals = new Set<string>();

  for (const route of ROUTES) {
    assert.ok(route.seoTitle.length <= 65, `Title too long: ${route.seoTitle}`);
    assert.ok(route.seoDescription.length <= 170, `Description too long: ${route.seoDescription}`);
    assert.ok(!titles.has(route.seoTitle), `Duplicate title: ${route.seoTitle}`);
    assert.ok(!descriptions.has(route.seoDescription), `Duplicate description: ${route.seoDescription}`);

    const canonical = getCanonicalUrl(route.path);
    assert.ok(canonical.startsWith('https://topografobraga.pt/'));
    assert.ok(!canonicals.has(canonical), `Duplicate canonical: ${canonical}`);

    titles.add(route.seoTitle);
    descriptions.add(route.seoDescription);
    canonicals.add(canonical);

    const jsonLd = buildRouteJsonLd(route) as { '@graph': Array<Record<string, unknown>> };
    assert.ok(Array.isArray(jsonLd['@graph']) && jsonLd['@graph'].length >= 4);
    assert.equal(getRouteConfig(`${route.path}/`)?.id, route.id);
  }
});

test('transformHtmlForRoute injects topografobraga.pt canonical, metadata, and SSR body HTML', () => {
  const rootDir = path.resolve(import.meta.dirname || '.', '../..');
  const indexHtml = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
  const bupiRoute = getRouteConfig('/bupi-retificacao-areas-braga')!;

  const transformed = transformHtmlForRoute(indexHtml, bupiRoute, '<h1>BUPi Braga</h1>');
  assert.ok(transformed.includes('<link rel="canonical" href="https://topografobraga.pt/bupi-retificacao-areas-braga" />'));
  assert.ok(transformed.includes(`<title>${bupiRoute.seoTitle}</title>`));
  assert.ok(transformed.includes('<div id="root"><h1>BUPi Braga</h1></div>'));
});

test('sitemap.xml, index.html, netlify.toml, and _redirects match topografobraga.pt and GBP NAP', () => {
  const rootDir = path.resolve(import.meta.dirname || '.', '../..');
  const indexHtml = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
  const sitemapXml = fs.readFileSync(path.join(rootDir, 'public/sitemap.xml'), 'utf8');
  const netlifyToml = fs.readFileSync(path.join(rootDir, 'netlify.toml'), 'utf8');
  const redirects = fs.readFileSync(path.join(rootDir, 'public/_redirects'), 'utf8');
  const ogSvg = fs.readFileSync(path.join(rootDir, 'public/og-image.svg'), 'utf8');

  assert.ok(indexHtml.includes('R. do Raio'));
  assert.ok(indexHtml.includes('4700-920'));
  assert.ok(indexHtml.includes('https://share.google/VBClb7DUn8koaDrFo'));
  assert.ok(!indexHtml.includes('topografo.net'));

  for (const route of ROUTES) {
    assert.ok(sitemapXml.includes(`<loc>${getCanonicalUrl(route.path)}</loc>`));
  }
  const locMatches = sitemapXml.match(/<loc>/g) || [];
  assert.equal(locMatches.length, ROUTES.length);

  assert.ok(netlifyToml.includes('from = "/braga"'));
  assert.ok(netlifyToml.includes('to = "/404.html"'));
  assert.ok(redirects.includes('/braga'));
  assert.ok(redirects.includes('/404.html'));
  assert.ok(ogSvg.includes('927 154 155'));
  assert.ok(ogSvg.includes('R. DO RAIO, 4700-920 BRAGA'));
  assert.ok(ogSvg.includes('topografobraga.pt'));
});

test('Braga copy covers core services, service pages, and FAQs without "engenheiro" or "engenharia"', () => {
  assert.equal(BRAGA_SERVICES.length, 8);
  assert.equal(BRAGA_FAQS.length, 8);
  assert.equal(Object.keys(SERVICE_PAGES).length, 5);
  const serialized = JSON.stringify({ BRAGA_SERVICES, BRAGA_FAQS, SERVICE_PAGES }).toLowerCase();
  assert.ok(!serialized.includes('engenheiro'));
  assert.ok(!serialized.includes('engenharia'));
});
