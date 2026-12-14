// Pushes a custom event to the GTM dataLayer so it can be picked up by a
// trigger inside the GTM container. Safe to call unconditionally — it's a
// no-op before GTM has initialized dataLayer (e.g. on the server).
export function trackEvent(eventName: string, params?: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  const dataLayer = (window as unknown as { dataLayer?: unknown[] }).dataLayer;
  if (Array.isArray(dataLayer)) {
    dataLayer.push({ event: eventName, ...params });
  }
}
