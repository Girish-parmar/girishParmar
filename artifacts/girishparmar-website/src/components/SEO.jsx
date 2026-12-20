import { useEffect } from 'react';
import content from '../data/content.json';

export default function SEO({ title, description }) {
  const { siteMeta, about, contact, promotionalLinks } = content;

  const pageTitle = title
    ? `${title} | ${siteMeta.title.split('|')[0].trim()}`
    : siteMeta.title;

  const pageDescription = description || siteMeta.description;

  useEffect(() => {
    // Title
    document.title = pageTitle;

    // Meta description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', pageDescription);

    // Open Graph
    const setOg = (property, content) => {
      let tag = document.querySelector(`meta[property="${property}"]`);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute('property', property);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
    };

    setOg('og:title', pageTitle);
    setOg('og:description', pageDescription);
    setOg('og:type', 'website');
    setOg('og:url', window.location.href);
    setOg('og:site_name', 'Girish Parmar');

    // Canonical
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', window.location.href);

    // Favicon
    let favicon = document.querySelector('link[rel="icon"]');
    if (!favicon) {
      favicon = document.createElement('link');
      favicon.setAttribute('rel', 'icon');
      document.head.appendChild(favicon);
    }
    favicon.setAttribute('href', siteMeta.favicon);

    // JSON-LD Schema
    const schema = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebSite',
          '@id': 'https://girishparmar.in/#website',
          url: 'https://girishparmar.in',
          name: 'Girish Parmar',
          description: siteMeta.description,
          publisher: { '@id': 'https://girishparmar.in/#person' }
        },
        {
          '@type': 'Person',
          '@id': 'https://girishparmar.in/#person',
          name: 'Girish Parmar',
          jobTitle: 'Excel & AI Productivity Coach',
          description: about.summary,
          url: 'https://girishparmar.in',
          email: contact.email,
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Ahmedabad',
            addressCountry: 'IN'
          },
          sameAs: promotionalLinks.map((link) => link.url).filter(Boolean),
          knowsAbout: [
            'Microsoft Excel',
            'AI Productivity',
            'Power BI',
            'Professional Communication',
            'Data Analysis'
          ]
        }
      ]
    };

    let script = document.querySelector('script[type="application/ld+json"]');
    if (!script) {
      script = document.createElement('script');
      script.setAttribute('type', 'application/ld+json');
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(schema);
  }, [pageTitle, pageDescription, siteMeta, about.summary, contact.email, promotionalLinks]);

  return null;
}
