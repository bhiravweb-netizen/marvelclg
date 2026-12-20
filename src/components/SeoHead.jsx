import { useEffect } from 'react';

export default function SeoHead({
  title,
  description,
  path = '/',
  image = '/images/crest.png',
  type = 'website',
  schema = null,
}) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | Marvel College of Commerce & Finance, Visakhapatnam`
      : 'Marvel College | Exclusive Commerce & Finance College, Visakhapatnam';
    document.title = fullTitle;

    const setMeta = (attr, key, val) => {
      if (!val) return;
      let el = document.querySelector(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', val);
    };

    const canonicalUrl = `${window.location.origin}${path}`;
    let linkCanonical = document.querySelector('link[rel="canonical"]');
    if (!linkCanonical) {
      linkCanonical = document.createElement('link');
      linkCanonical.setAttribute('rel', 'canonical');
      document.head.appendChild(linkCanonical);
    }
    linkCanonical.setAttribute('href', canonicalUrl);

    const descText =
      description ||
      'Marvel College of Commerce & Finance, Visakhapatnam — Intermediate MEC & CEC (Regular & Integrated CA/CMA/IPMAT/CLAT), CA, CMA, B.Com, BBA, M.Com & MBA.';

    setMeta('name', 'description', descText);
    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:description', descText);
    setMeta('property', 'og:type', type);
    setMeta('property', 'og:url', canonicalUrl);
    setMeta('property', 'og:image', image.startsWith('http') ? image : `${window.location.origin}${image}`);
    setMeta('name', 'twitter:title', fullTitle);
    setMeta('name', 'twitter:description', descText);

    const scriptId = 'dynamic-seo-jsonld';
    let scriptEl = document.getElementById(scriptId);
    if (schema) {
      if (!scriptEl) {
        scriptEl = document.createElement('script');
        scriptEl.id = scriptId;
        scriptEl.type = 'application/ld+json';
        document.head.appendChild(scriptEl);
      }
      scriptEl.textContent = JSON.stringify(schema);
    } else if (scriptEl) {
      scriptEl.remove();
    }
  }, [title, description, path, image, type, schema]);

  return null;
}
