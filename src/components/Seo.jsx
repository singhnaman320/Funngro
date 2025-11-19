import { useEffect } from 'react';

const upsertMeta = (attr, attrValue, content) => {
  if (!content) return;
  let tag = document.head.querySelector(`meta[${attr}="${attrValue}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
};

const upsertLink = (rel, href) => {
  if (!href) return;
  let linkTag = document.head.querySelector(`link[rel="${rel}"]`);
  if (!linkTag) {
    linkTag = document.createElement('link');
    linkTag.setAttribute('rel', rel);
    document.head.appendChild(linkTag);
  }
  linkTag.setAttribute('href', href);
};

const Seo = ({
  title,
  description,
  keywords,
  canonical,
  ogImage,
  twitterHandle,
  structuredData
}) => {
  useEffect(() => {
    if (title) {
      document.title = title;
      upsertMeta('property', 'og:title', title);
      upsertMeta('name', 'twitter:title', title);
    }

    if (description) {
      upsertMeta('name', 'description', description);
      upsertMeta('property', 'og:description', description);
      upsertMeta('name', 'twitter:description', description);
    }

    if (Array.isArray(keywords) && keywords.length) {
      upsertMeta('name', 'keywords', keywords.join(', '));
    }

    if (canonical) {
      upsertLink('canonical', canonical);
    }

    if (ogImage) {
      upsertMeta('property', 'og:image', ogImage);
      upsertMeta('name', 'twitter:image', ogImage);
    }

    if (twitterHandle) {
      upsertMeta('name', 'twitter:site', twitterHandle);
    }

    const scriptId = 'seo-structured-data';
    if (structuredData) {
      let scriptTag = document.getElementById(scriptId);
      if (!scriptTag) {
        scriptTag = document.createElement('script');
        scriptTag.type = 'application/ld+json';
        scriptTag.id = scriptId;
        document.head.appendChild(scriptTag);
      }
      scriptTag.textContent = JSON.stringify(structuredData, null, 0);
    }
  }, [title, description, keywords, canonical, ogImage, twitterHandle, structuredData]);

  return null;
};

export default Seo;
