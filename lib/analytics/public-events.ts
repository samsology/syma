type PublicEvent = 'view_programme_catalogue' | 'view_programme' | 'view_course' | 'begin_registration' | 'generate_lead';

export function trackPublicEvent(event: PublicEvent, slug?: string) {
  if (typeof window === 'undefined' || !process.env.NEXT_PUBLIC_GA_ID) return;
  const analytics = window as Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };
  analytics.dataLayer ||= [];
  const gtag = analytics.gtag || function () {
    // gtag queues an arguments object until the Google tag loads.
    // eslint-disable-next-line prefer-rest-params
    analytics.dataLayer!.push(arguments);
  };
  gtag('event', event, slug ? { programme_slug: slug } : {});
}
