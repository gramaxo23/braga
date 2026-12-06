import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.tsx';
import { ROUTES, RouteConfig, SITE_CANONICAL_DOMAIN, getCanonicalUrl } from './data/routes.ts';
import { transformHtmlForRoute } from './utils/seoDocument.ts';

export { ROUTES, SITE_CANONICAL_DOMAIN, getCanonicalUrl };

export function renderRouteHtml(baseHtml: string, route: RouteConfig): string {
  const renderedBody = renderToString(
    <StrictMode>
      <App initialPath={route.path} />
    </StrictMode>
  );
  return transformHtmlForRoute(baseHtml, route, renderedBody);
}

export function renderNotFoundHtml(baseHtml: string): string {
  const renderedBody = renderToString(
    <StrictMode>
      <App initialPath="/404" />
    </StrictMode>
  );

  let html = baseHtml;
  html = html.replace(
    /<title>[^<]*<\/title>/i,
    '<title>Página Não Encontrada — Topógrafo.net Braga</title>'
  );
  html = html.replace(
    /<meta\s+name="robots"[^>]*\/?>/i,
    '<meta name="robots" content="noindex, follow" />'
  );
  html = html.replace(
    /<div\s+id="root"><\/div>/i,
    `<div id="root">${renderedBody}</div>`
  );
  return html;
}
