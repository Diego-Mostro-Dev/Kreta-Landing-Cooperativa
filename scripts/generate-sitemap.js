const fs = require('fs');
const path = require('path');

const configuredUrl =
  process.env.REACT_APP_SITE_URL ||
  process.env.URL ||
  process.env.DEPLOY_PRIME_URL ||
  process.env.VERCEL_URL;

const siteUrl = configuredUrl
  ? (configuredUrl.startsWith('http') ? configuredUrl : `https://${configuredUrl}`).replace(
      /\/$/,
      '',
    )
  : '';

const today = new Date().toISOString().split('T')[0];

const routes = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  { path: '/fotografia', changefreq: 'monthly', priority: '0.8' },
  { path: '/audiovisual', changefreq: 'monthly', priority: '0.8' },
  { path: '/formulario', changefreq: 'yearly', priority: '0.5' },
];

const urls = routes
  .map(
    ({ path: routePath, changefreq, priority }) => `  <url>
    <loc>${siteUrl}${routePath}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`,
  )
  .join('\n');

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

const robots = `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`;

const buildDir = path.join(__dirname, '..', 'build');

if (!fs.existsSync(buildDir)) {
  console.warn('No se encontró la carpeta build. Ejecutá "npm run build" antes de generar el sitemap.');
  process.exit(0);
}

if (!siteUrl) {
  console.warn(
    'Sitemap omitido: definí REACT_APP_SITE_URL (o desplegá en un host que exponga URL/VERCEL_URL) para generar URLs absolutas.',
  );
  process.exit(0);
}

fs.writeFileSync(path.join(buildDir, 'sitemap.xml'), sitemap);
fs.writeFileSync(path.join(buildDir, 'robots.txt'), robots);
console.log(`Sitemap generado para ${siteUrl}`);
