declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/** GA4 이벤트를 보낸다. NEXT_PUBLIC_GA_ID가 없으면 아무 일도 하지 않는다. */
export function track(event: string, params: Record<string, string | number> = {}) {
  window.gtag?.("event", event, params);
}
