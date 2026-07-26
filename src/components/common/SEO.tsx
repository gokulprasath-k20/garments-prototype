import React, { useEffect } from 'react';

interface SEOProps {
  title: string;
  description?: string;
  canonical?: string;
  jsonLd?: Record<string, unknown>;
}

export const SEO: React.FC<SEOProps> = ({
  title,
  description = 'Aadhira Loom & Lifestyle - Premium handloom sarees, bespoke tailoring, and heritage fabrics showroom in Coimbatore.',
  canonical,
  jsonLd,
}) => {
  useEffect(() => {
    // 1. Title
    document.title = title;

    // 2. Robots tag (MANDATORY: noindex, nofollow)
    let robotsMeta = document.querySelector('meta[name="robots"]');
    if (!robotsMeta) {
      robotsMeta = document.createElement('meta');
      robotsMeta.setAttribute('name', 'robots');
      document.head.appendChild(robotsMeta);
    }
    robotsMeta.setAttribute('content', 'noindex, nofollow');

    // 3. Description
    let descMeta = document.querySelector('meta[name="description"]');
    if (!descMeta) {
      descMeta = document.createElement('meta');
      descMeta.setAttribute('name', 'description');
      document.head.appendChild(descMeta);
    }
    descMeta.setAttribute('content', description);

    // 4. OpenGraph Tags
    const setOgTag = (property: string, content: string) => {
      let tag = document.querySelector(`meta[property="${property}"]`);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute('property', property);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
    };

    setOgTag('og:title', title);
    setOgTag('og:description', description);
    setOgTag('og:type', 'website');
    setOgTag('og:image', `${window.location.origin}/og-image.svg`);

    // 5. Canonical Link
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      if (!canonicalLink) {
        canonicalLink = document.createElement('link');
        canonicalLink.setAttribute('rel', 'canonical');
        document.head.appendChild(canonicalLink);
      }
      canonicalLink.setAttribute('href', canonical);
    }

    // 6. JSON-LD Structured Data
    let scriptTag = document.getElementById('json-ld-data') as HTMLScriptElement | null;
    if (!scriptTag) {
      scriptTag = document.createElement('script');
      scriptTag.id = 'json-ld-data';
      scriptTag.type = 'application/ld+json';
      document.head.appendChild(scriptTag);
    }

    const defaultJsonLd = {
      '@context': 'https://schema.org',
      '@type': 'ClothingStore',
      'name': 'Aadhira Loom & Lifestyle',
      'description': 'Private concept prototype by Zentrix Technology. Fictional brand and demo content.',
      'url': window.location.origin,
      'telephone': '+91-94421-87650',
      'address': {
        '@type': 'PostalAddress',
        'streetAddress': '124 Heritage Handloom Avenue, Cross Cut Road, Gandhipuram',
        'addressLocality': 'Coimbatore',
        'addressRegion': 'Tamil Nadu',
        'postalCode': '641012',
        'addressCountry': 'IN',
      },
    };

    scriptTag.textContent = JSON.stringify(jsonLd || defaultJsonLd);
  }, [title, description, canonical, jsonLd]);

  return null;
};
