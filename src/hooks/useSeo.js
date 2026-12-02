import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SITE_NAME = 'Kreta';
const DEFAULT_IMAGE = '/og-kreta.webp';
const DEFAULT_TITLE = 'Kreta | Producción audiovisual y fotografía';
const DEFAULT_DESCRIPTION =
  'Kreta es una cooperativa dedicada a la producción, gestión y coordinación de contenidos digitales. Spots, fotografía y campañas audiovisuales en Rosario, Santa Fe.';

function getSiteUrl() {
  const configured = process.env.REACT_APP_SITE_URL;
  if (configured) return configured.replace(/\/$/, '');
  return typeof window === 'undefined' ? '' : window.location.origin;
}

export function absoluteUrl(path = '/') {
  const base = getSiteUrl();
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return base ? `${base}${cleanPath}` : cleanPath;
}

function upsertMeta(attribute, key, content) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function upsertLink(rel, href) {
  let element = document.head.querySelector(`link[rel="${rel}"]`);
  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', rel);
    document.head.appendChild(element);
  }
  element.setAttribute('href', href);
}

function upsertJsonLd(id, data) {
  let element = document.getElementById(id);
  if (!element) {
    element = document.createElement('script');
    element.type = 'application/ld+json';
    element.id = id;
    document.head.appendChild(element);
  }
  element.textContent = JSON.stringify(data);
}

export function useSeo({
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  image = DEFAULT_IMAGE,
} = {}) {
  const { pathname } = useLocation();

  useEffect(() => {
    const fullTitle = title === DEFAULT_TITLE ? title : `${title} | ${SITE_NAME}`;
    const url = absoluteUrl(pathname || '/');
    const imageUrl = absoluteUrl(image);
    const siteUrl = getSiteUrl();

    document.title = fullTitle;
    document.documentElement.lang = 'es';

    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', 'index, follow');
    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:site_name', SITE_NAME);
    upsertMeta('property', 'og:locale', 'es_AR');
    upsertMeta('property', 'og:title', fullTitle);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', url);
    upsertMeta('property', 'og:image', imageUrl);
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', fullTitle);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', imageUrl);
    upsertLink('canonical', url);

    upsertJsonLd('kreta-schema', {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: SITE_NAME,
      description: DEFAULT_DESCRIPTION,
      url: siteUrl || undefined,
      image: imageUrl,
      telephone: '+54 341 559 8928',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Cochabamba 1054',
        addressLocality: 'Rosario',
        addressRegion: 'Santa Fe',
        postalCode: 'S2000',
        addressCountry: 'AR',
      },
      sameAs: [
        'https://www.linkedin.com/company/kreta-dm/',
        'https://www.instagram.com/kreta_dm/',
        'https://www.youtube.com/@kretamedia7930',
      ],
    });
  }, [title, description, image, pathname]);
}

export default useSeo;
