/**
 * Utility to append gclid parameter from current URL to affiliate links
 * This is a client-side implementation that reads the gclid from the browser URL
 */
export const appendGclid = (baseUrl: string): string => {
  if (typeof window === 'undefined') return baseUrl;
  
  const urlParams = new URLSearchParams(window.location.search);
  const gclid = urlParams.get('gclid');
  
  if (!gclid) return baseUrl;
  
  const url = new URL(baseUrl);
  url.searchParams.set('gclid', gclid);
  
  return url.toString();
};
