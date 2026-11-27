export const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "";
export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || "";

/** Sends a GA4 / dataLayer event if configured. Safe to call anywhere. */
export function trackEvent(name, params = {}) {
  if (typeof window === "undefined") return;
  // One channel only, so events are never counted twice when GTM and GA4 are both configured.
  if (GTM_ID && Array.isArray(window.dataLayer)) {
    window.dataLayer.push({ event: name, ...params });
  } else if (typeof window.gtag === "function") {
    window.gtag("event", name, params);
  }
}

export function trackPageview(url) {
  if (typeof window === "undefined") return;
  if (GTM_ID && Array.isArray(window.dataLayer)) {
    window.dataLayer.push({ event: "pageview", page_path: url });
  } else if (GA_ID && typeof window.gtag === "function") {
    window.gtag("config", GA_ID, { page_path: url });
  }
}
