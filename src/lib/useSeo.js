import { useEffect } from "react";

const SITE = "ConsCode";

const setMeta = (selector, attr, value) => {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute(attr, value);
};

/** Per-page <title>, description, canonical and social tags for the SPA routes. */
export default function useSeo({ title, description, path }) {
  useEffect(() => {
    const fullTitle = title ? `${title} | ${SITE}` : `${SITE} | Jasa Pembuatan Website & Sistem Berbasis AI`;
    document.title = fullTitle;

    if (description) {
      setMeta('meta[name="description"]', "content", description);
      setMeta('meta[property="og:description"]', "content", description);
      setMeta('meta[name="twitter:description"]', "content", description);
    }
    setMeta('meta[property="og:title"]', "content", fullTitle);
    setMeta('meta[name="twitter:title"]', "content", fullTitle);

    const canonical = document.head.querySelector('link[rel="canonical"]');
    if (canonical) canonical.href = `${window.location.origin}${path ?? window.location.pathname}`;
  }, [title, description, path]);
}
